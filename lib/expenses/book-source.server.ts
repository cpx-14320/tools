import { createHash } from "node:crypto";
import { ObjectId } from "mongodb";
import { getDb } from "../mongodb";
import { seedExpensesPresets } from "./presets.server";
import { todayInTaipei } from "./date-filter";
export type ExpenseBookMode="personal"|"demo";
export async function expenseBookMode(ownerId:ObjectId):Promise<ExpenseBookMode>{const meta=await(await getDb()).collection("expenses.meta").findOne({userId:ownerId});return meta?.bookMode==="demo"?"demo":"personal";}
/** 帳本範圍只能由已驗證的owner及伺服器當月推導，不能由請求傳入任意userId。 */
export async function resolveExpenseBookId(ownerId:ObjectId):Promise<ObjectId>{
 if(await expenseBookMode(ownerId)!=="demo")return ownerId;
 const month=todayInTaipei().slice(0,7),bookId=new ObjectId(createHash("sha256").update("expense-demo-v1:"+ownerId.toHexString()+":"+month).digest("hex").slice(0,24));
 await(await getDb()).collection("expenses.demoBooks").updateOne({_id:bookId},{$setOnInsert:{ownerId,userId:bookId,month,createdAt:new Date()}},{upsert:true});
 await seedExpensesPresets(bookId,{includeDemoData:true,rollingMonths:true});
 return bookId;
}

/** 不以交易筆數判斷首次使用：清空自己的帳本之後仍屬於已開始使用。 */
export async function hasStartedPersonalBook(ownerId:ObjectId):Promise<boolean>{
 const meta=await(await getDb()).collection("expenses.meta").findOne({userId:ownerId});
 if (meta?.personalBookStartedAt||meta?.hasOwnData||meta?.hasClearedData||(meta?.presetsSeededAt&&meta.bookMode===undefined)) return true;
 const db=await getDb();
 const counts=await Promise.all(["expenses.transactions","expenses.transfers","expenses.budgets","expenses.goals","expenses.recurringRules"].map(name=>db.collection(name).countDocuments({userId:ownerId},{limit:1})));
 return counts.some(count=>count>0);
}
