import { type Db, type Document, type ObjectId } from "mongodb";

/** 刪除已入帳資料不等於撤銷該期確認；僅保留日期，不保留金額或重新入帳。 */
export async function retainRecurringConfirmations(db: Db, userId: ObjectId, entries: { collection: string; doc: Document }[]) {
  for (const { collection, doc } of entries) {
    if (!["expenses.transactions", "expenses.transfers"].includes(collection) || !doc.sourceRuleId || typeof doc.date !== "string") continue;
    await db.collection("expenses.recurringRules").updateOne(
      { _id: doc.sourceRuleId, userId },
      { $addToSet: { confirmedDates: doc.date } },
    );
  }
}
