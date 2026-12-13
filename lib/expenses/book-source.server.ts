import { createHash } from "node:crypto";
import { ObjectId } from "mongodb";
import { getDb } from "../mongodb";
import { seedExpensesPresets } from "./presets.server";
import { protectLegacyDemo, syncDemoDates } from "./demo-data.server";
import { syncFeeBankDefault } from "./fee-defaults.server";
import { todayInTaipei } from "./date-filter";
export type ExpenseBookMode="personal"|"demo";
export async function expenseBookMode(ownerId:ObjectId):Promise<ExpenseBookMode>{const meta=await(await getDb()).collection("expenses.meta").findOne({userId:ownerId});return meta?.bookMode==="demo"?"demo":"personal";}
/** 固定範例ID；優先接回舊範例，後續不依月份重建。 */
export async function resolveExpenseBookId(ownerId:ObjectId):Promise<ObjectId>{
 if(await expenseBookMode(ownerId)!=="demo"){await syncFeeBankDefault(ownerId);return ownerId;}
 const db=await getDb(), meta=db.collection("expenses.meta"), month=todayInTaipei().slice(0,7);
 let owner=await meta.findOne({userId:ownerId});
 if(!owner?.demoBookId){
   const current=await db.collection("expenses.demoBooks").findOne({ownerId,month});
   const old=current??(await db.collection("expenses.demoBooks").find({ownerId}).sort({createdAt:-1}).limit(1).toArray())[0];
   const candidate=old?._id??new ObjectId(createHash("sha256").update("expense-demo-v2:"+ownerId.toHexString()).digest("hex").slice(0,24));
   await meta.updateOne({userId:ownerId,demoBookId:{$exists:false}},{$set:{demoBookId:candidate}});
   owner=await meta.findOne({userId:ownerId});
 }
 const bookId=owner!.demoBookId as ObjectId;
 await db.collection("expenses.demoBooks").updateOne({_id:bookId},{$setOnInsert:{ownerId,userId:bookId,month,createdAt:new Date()}},{upsert:true});
 const existed=await db.collection("expenses.meta").findOne({userId:bookId});
 await seedExpensesPresets(bookId,{includeDemoData:true,rollingMonths:true});
 if(existed&&!existed.demoSourceVersion){
   await protectLegacyDemo(bookId);
 }
 await syncDemoDates(bookId);
 await syncFeeBankDefault(bookId);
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
