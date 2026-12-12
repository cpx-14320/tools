/** 付費服務一律模擬；僅寫入本腳本新建的QA帳號並保留測試資料。 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
const env = readFileSync(".env.local", "utf8");
process.env.MONGODB_URI = (/^MONGODB_URI=(.*)$/m.exec(env)?.[1] ?? "").trim().replace(/^["']|["']$/g, "");
const { getDb } = await import("../lib/mongodb");
const { seedExpensesPresets } = await import("../lib/expenses/presets.server");
const { listCategories } = await import("../lib/expenses/categories.server");
const { leafCategories } = await import("../lib/expenses/ai-mock");
const { parseWithOpenAI } = await import("../lib/expenses/ai-openai.server");
const { createAiDraft, closeAiDraft, getAiDraft } = await import("../lib/expenses/ai-drafts.server");
const { commitImportedTransactions, listTransactions } = await import("../lib/expenses/transactions.server");
const { todayInTaipei } = await import("../lib/expenses/date-filter");
const db = await getDb();
const username = `qa-expenses-ai-flow-${Date.now()}`;
const { insertedId: userId } = await db.collection("users").insertOne({ username, passwordHash: await bcrypt.hash(randomBytes(24).toString("base64url"), 10), name: "AI模擬拆筆測試（可安全刪除）", tools: ["expenses"], isAdmin: false });
try {
  await seedExpensesPresets(userId, { includeDemoData: true });
  const categories = await listCategories(userId);
  const leaves = leafCategories(categories).filter(c => c.kind === "支出");
  assert.ok(leaves.length);
  const text = "今天早餐買飯糰50元，中午吃便當120元，下班買了杯咖啡75元，幫我分成三筆支出";
  const rows = [50, 120, 75].map((amount, i) => ({ amount, categoryId: leaves[i % leaves.length].id, accountId: null, date: todayInTaipei(), note: ["QA 模擬早餐飯糰", "QA 模擬午餐便當", "QA 模擬下班咖啡"][i] }));
  let calls = 0;
  const parsed = await parseWithOpenAI({ text, apiKey: "simulation-only-not-a-real-key", categories, accounts: [], today: todayInTaipei(), fetcher: async (_url, options) => {
    calls++;
    assert.equal(JSON.parse(JSON.parse(String(options?.body)).input).text, text);
    return Response.json({ status: "completed", output: [{ content: [{ type: "output_text", text: JSON.stringify({ items: rows }) }] }] });
  } });
  assert.equal(calls, 1); assert.equal(parsed.items.length, 3);
  assert.equal(parsed.items.reduce((sum, item) => sum + item.amount, 0), 245);
  const draft = await createAiDraft(userId, { parser: "openai", source: "text", model: "mocked-response-no-paid-request", inputText: text, inputSummary: text, items: parsed.items });
  const before = await listTransactions(userId);
  assert.equal(draft.status, "pending");
  assert.equal(draft.items.every(item => item.state === "pending"), true);
  const input = parsed.items.map(item => ({ categoryId: item.categoryId!, amount: item.amount, date: item.date, note: item.note, accountId: item.accountId }));
  assert.equal(await commitImportedTransactions(userId, input), 3);
  await closeAiDraft(userId, draft.id, "committed");
  assert.equal((await listTransactions(userId)).length, before.length + 3);
  assert.equal((await getAiDraft(userId, draft.id))?.status, "committed");
  const closed = await getAiDraft(userId, draft.id);
  const stillPending = closed!.items.filter(item => item.state === "pending");
  assert.equal(stillPending.length, 0);
  assert.equal(await commitImportedTransactions(userId, stillPending.map(item => ({ categoryId: item.categoryId!, amount: item.amount, date: item.date }))), 0);
  console.log(`通過：生活敘述模擬拆成3筆、合計245元，先待確認再寫入，重送不重複；保留QA帳號 ${username}`);
  console.log("模型回應為模擬，未使用真實Key或呼叫付費服務；不代表已驗證實際模型的分類準確度");
} finally { if (globalThis._mongoClientPromise) await (await globalThis._mongoClientPromise).close(); }
