import { ObjectId } from "mongodb";
import { getDb } from "../mongodb";
import { FEE_CATEGORY_NAME } from "./presets";

/** 優先使用系統預設銀行帳戶；沒有同名帳戶時不建立替代帳戶。 */
export async function feeBankAccountId(userId: ObjectId): Promise<ObjectId | undefined> {
  const db = await getDb();
  const bank = await db.collection("expenses.accounts").findOne({ userId, name: "銀行帳戶" }, { sort: { isPreset: -1, createdAt: 1 } });
  return bank?._id;
}

const checked = new Set<string>();

/** 每份帳本只同步一次，之後不覆寫使用者自行調整的預設帳戶；範例還原底稿一併更新。 */
export async function syncFeeBankDefault(userId: ObjectId): Promise<void> {
  const key = userId.toHexString();
  if (checked.has(key)) return;
  const db = await getDb();
  const meta = db.collection("expenses.meta");
  const state = await meta.findOne({ userId }, { projection: { feeDefaultAccountVersion: 1 } });
  if (state?.feeDefaultAccountVersion === 1) { checked.add(key); return; }
  if (!state) return;
  const bankId = await feeBankAccountId(userId);
  if (!bankId) return;
  const session = db.client.startSession();
  try {
    await session.withTransaction(async () => {
      const gate = await meta.updateOne({ userId, feeDefaultAccountVersion: { $ne: 1 } }, { $set: { feeDefaultAccountVersion: 1 } }, { session });
      if (!gate.modifiedCount) return;
      const categories = db.collection("expenses.categories");
      const fee = await categories.findOne({ userId, $or: [{ isFee: true }, { kind: "支出", parentId: null, name: FEE_CATEGORY_NAME }] }, { session });
      if (!fee) return;
      await categories.updateOne({ _id: fee._id, userId }, { $set: { defaultAccountId: bankId, isFee: true, isPreset: true } }, { session });
      await db.collection("expenses.demoTemplates").updateOne({ _id: fee._id, userId, collection: "expenses.categories" }, { $set: { "original.defaultAccountId": bankId, "original.isFee": true, "original.isPreset": true } }, { session });
    });
    checked.add(key);
  } finally { await session.endSession(); }
}
