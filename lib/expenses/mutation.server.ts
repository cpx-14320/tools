import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { ObjectId, type Db } from "mongodb";
import { getSessionUser, requireTool } from "../auth";
import { getDb } from "../mongodb";

interface MutationReceipt {
  _id: string;
  userId: ObjectId;
  fingerprint: string;
  state: "pending" | "done" | "unknown";
  response?: { status: number; body: unknown };
  expiresAt?: Date;
}

/** 先保留操作編號再執行。無法確認寫入結果時不重跑，避免新增出兩筆資料。 */
export async function executeMutationOnce(db: Db, userId: ObjectId, key: string, fingerprint: string, action: () => Promise<Response>): Promise<Response> {
  const collection = db.collection<MutationReceipt>("expenses.mutationRequests");
  const id = `${userId.toHexString()}:${key}`;
  try {
    await collection.insertOne({ _id: id, userId, fingerprint, state: "pending" });
  } catch (cause) {
    if (!(cause instanceof Error) || !("code" in cause) || cause.code !== 11000) throw cause;
    const previous = await collection.findOne({ _id: id, userId });
    if (!previous || previous.fingerprint !== fingerprint) return NextResponse.json({ error: "這個操作編號已用於其他內容，請重新整理確認" }, { status: 409 });
    if (previous.state === "done" && previous.response) return NextResponse.json(previous.response.body, { status: previous.response.status, headers: { "Idempotency-Replayed": "true" } });
    return NextResponse.json({ error: previous.state === "pending" ? "上一筆操作仍在處理，請稍後重試同一筆操作" : "上一筆操作結果尚未確認，請重新整理查看資料，避免重複新增" }, { status: 409 });
  }
  try {
    const response = await action();
    const body: unknown = await response.clone().json().catch(() => null);
    if (response.ok && body !== null) {
      await collection.updateOne({ _id: id }, { $set: { state: "done", response: { status: response.status, body }, expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) } });
    } else if ((response.status >= 400 && response.status < 500) || response.headers.get("Idempotency-Safe-Retry") === "true") {
      // 驗證失敗沒有寫入，可以沿用同一編號重新送出。
      await collection.deleteOne({ _id: id });
    } else {
      await collection.updateOne({ _id: id }, { $set: { state: "unknown" } });
    }
    return response;
  } catch {
    await collection.updateOne({ _id: id }, { $set: { state: "unknown" } });
    return NextResponse.json({ error: "操作結果尚未確認，請重新整理查看資料；系統不會自動重複新增" }, { status: 500 });
  }
}

export async function withExpenseMutation(request: Request, action: () => Promise<Response>): Promise<Response> {
  const user = await requireTool("expenses");
  if (user instanceof NextResponse) return user;
  const key = request.headers.get("Idempotency-Key");
  if (!key) return action(); // 保留舊呼叫端相容；新版前端每筆POST都帶操作編號。
  if (!/^[a-f\d-]{36}$/i.test(key)) return NextResponse.json({ error: "操作編號格式不正確，請重新整理後再試" }, { status: 400 });
  const fingerprint = createHash("sha256").update(`${request.method}\n${new URL(request.url).pathname}\n${new URL(request.url).search}\n${await request.clone().text()}`).digest("hex");
  const owner = new URL(request.url).pathname === "/api/expenses/pet" ? await getSessionUser() : null;
  return executeMutationOnce(await getDb(), new ObjectId(owner?.id ?? user.id), key, fingerprint, action);
}
