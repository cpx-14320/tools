import { ObjectId, type Document, type ClientSession, type AnyBulkWriteOperation } from "mongodb";
import { getDb } from "../mongodb";
import { todayInTaipei } from "./date-filter";

export class DemoDataConflict extends Error {}

export const DEMO_COLLECTIONS = ["expenses.categories", "expenses.accountTypes", "expenses.accounts", "expenses.transactions", "expenses.transfers", "expenses.budgets", "expenses.goals"] as const;
const DATE_FIELDS = ["date", "effectiveFrom", "startDate", "targetDate", "openingBalanceDate"] as const;
interface Template extends Document {
  _id: ObjectId;
  userId: ObjectId;
  collection: string;
  original: Document;
  anchorMonth: string;
  appliedDates: Record<string, string>;
  pinnedDates?: string[];
}

export function shiftDemoDate(value: string, anchor: string, month: string): string {
  const [ay, am] = anchor.split("-").map(Number);
  const [ty, tm] = month.split("-").map(Number);
  const [year, m, day] = value.split("-").map(Number);
  const target = new Date(Date.UTC(year, m - 1 + (ty - ay) * 12 + tm - am, 1));
  const y = target.getUTCFullYear(), mm = target.getUTCMonth() + 1;
  const prefix = `${y}-${String(mm).padStart(2, "0")}`;
  if (day === undefined) return prefix;
  const last = new Date(Date.UTC(y, mm, 0)).getUTCDate();
  return `${prefix}-${String(Math.min(day, last)).padStart(2, "0")}`;
}

export async function insertDemoDocuments(collection: string, userId: ObjectId, docs: Document[], now: Date, session?: ClientSession): Promise<void> {
  if (!docs.length) return;
  const db = await getDb();
  const month = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit" }).format(now).slice(0, 7);
  const system: Document[] = docs.map(doc => ({ ...doc, demoSource: "system" }));
  await db.collection<Template>("expenses.demoTemplates").insertMany(system.map(doc => ({
    _id: doc._id as ObjectId, userId, collection, original: doc, anchorMonth: month,
    appliedDates: Object.fromEntries(DATE_FIELDS.filter(key => typeof doc[key] === "string").map(key => [key, doc[key]])),
  })), { session });
  await db.collection(collection).insertMany(system, { session });
}

/** 舊版未標記的文件不可僅靠建立時間當作範例刪除；保留為未知來源。 */
export async function protectLegacyDemo(userId: ObjectId): Promise<void> {
  const db = await getDb();
  const meta = await db.collection("expenses.meta").findOne({userId});
  const categories = await db.collection("expenses.categories").find({userId}).toArray();
  const accounts = await db.collection("expenses.accounts").find({userId}).toArray();
  const seededAt = categories.find(row => row.isPreset)?.createdAt;
  const originals: Record<string, Document[]> = {};
  if (seededAt instanceof Date && meta?.seedKind === "rolling-demo-v1") {
    const { buildDemoRecords } = await import("./presets.server");
    Object.assign(originals, buildDemoRecords(userId, categories, accounts, seededAt, true));
  }
  const fingerprint = (doc: Document) => JSON.stringify(Object.fromEntries(Object.entries(doc).filter(([key,value]) => !["_id","userId","createdAt","demoSource"].includes(key) && value != null).sort(([a],[b])=>a.localeCompare(b))));
  const templateOps:AnyBulkWriteOperation<Template>[]=[];
  for (const name of DEMO_COLLECTIONS) {
    const rowOps:AnyBulkWriteOperation<Document>[]=[];
    const expected = new Set((originals[name]??[]).map(fingerprint));
    for (const row of await db.collection(name).find({ userId, demoSource: { $exists: false } }).toArray()) {
      const known = row.isPreset === true || expected.has(fingerprint(row));
      if (known && seededAt instanceof Date) {
        const original = {...row, demoSource:"system"};
        const month = new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Taipei",year:"numeric",month:"2-digit"}).format(seededAt).slice(0,7);
        templateOps.push({updateOne:{filter:{_id:row._id},update:{$setOnInsert:{userId,collection:name,original,anchorMonth:month,appliedDates:Object.fromEntries(DATE_FIELDS.filter(key=>typeof row[key]==="string").map(key=>[key,row[key]]))}},upsert:true}});
      }
      rowOps.push({updateOne:{filter:{_id:row._id,userId,demoSource:{$exists:false}},update:{$set:{demoSource:known?"system":"legacy-unclassified"}}}});
    }
    if(templateOps.length){await db.collection<Template>("expenses.demoTemplates").bulkWrite(templateOps);templateOps.length=0;}
    if(rowOps.length)await db.collection(name).bulkWrite(rowOps);
  }
  await db.collection("expenses.meta").updateOne({userId},{$set:{demoSourceVersion:2}});
}

const moving = new Map<string, Promise<void>>();
export async function syncDemoDates(userId: ObjectId): Promise<void> {
  const key = userId.toHexString();
  const previous = moving.get(key);
  if (previous) return previous;
  const task = syncDates(userId);
  moving.set(key, task);
  try { await task; } finally { moving.delete(key); }
}

async function syncDates(userId: ObjectId): Promise<void> {
  const db = await getDb(), month = todayInTaipei().slice(0, 7);
  const meta = await db.collection("expenses.meta").findOne({ userId });
  if (meta?.demoAppliedMonth === month) return;
  const templates = db.collection<Template>("expenses.demoTemplates");
  const all = await templates.find({ userId }).toArray();
  // 初次建立已是當月日期，不逐筆重寫；一般開頁只讀月份標記。
  if (all.every(item=>item.anchorMonth===month) && !meta?.demoAppliedMonth) {
    await db.collection("expenses.meta").updateOne({userId},{$set:{demoAppliedMonth:month}});
    return;
  }
  const templateOps: AnyBulkWriteOperation<Template>[] = [];
  for (const name of DEMO_COLLECTIONS) {
    const dated = all.filter(item=>item.collection===name&&DATE_FIELDS.some(key=>typeof item.original[key]==="string"));
    if(!dated.length)continue;
    const rows=await db.collection(name).find({userId}).toArray();
    const byId=new Map(rows.map(row=>[row._id.toHexString(),row]));
    const ops: AnyBulkWriteOperation<Document>[] = [];
    for(const template of dated){
      const row=byId.get(template._id.toHexString());
      if(!row||row.demoSource!=="system")continue;
      const applied={...template.appliedDates},pinned=new Set(template.pinnedDates??[]);
      for(const field of DATE_FIELDS){
        const original=template.original[field];
        if(typeof original!=="string"||pinned.has(field))continue;
        const previous=row.demoAppliedDates?.[field]??applied[field];
        if(row[field]!==previous){pinned.add(field);continue;}
        let value=shiftDemoDate(original,template.anchorMonth,month);
        if(field==="date"&&value>todayInTaipei())value=todayInTaipei();
        if(field==="effectiveFrom"&&rows.some(other=>String(other._id)!==String(row._id)&&String(other.categoryId)===String(row.categoryId)&&other.effectiveFrom===value)){pinned.add(field);continue;}
        if(value!==previous)ops.push({updateOne:{filter:{_id:row._id,userId,[field]:previous},update:{$set:{[field]:value,["demoAppliedDates."+field]:value}}}});
        applied[field]=value;
      }
      templateOps.push({updateOne:{filter:{_id:template._id,userId},update:{$set:{appliedDates:applied},$addToSet:{pinnedDates:{$each:[...pinned]}}}}});
    }
    if(ops.length)await db.collection(name).bulkWrite(ops);
  }
  if(templateOps.length)await templates.bulkWrite(templateOps);
  const transfers=await db.collection("expenses.transfers").find({userId,demoSource:"system"}).toArray();
  if(transfers.length)await db.collection("expenses.transactions").bulkWrite(transfers.map(transfer=>({updateMany:{filter:{userId,sourceTransferId:transfer._id},update:{$set:{date:transfer.date}}}})));
  await db.collection("expenses.meta").updateOne({userId},{$set:{demoAppliedMonth:month}});
}

async function clearDemoAddedDataInTransaction(userId: ObjectId, session: ClientSession): Promise<number> {
  const db = await getDb();
  let count = 0;
  const protectedTransfers=await db.collection("expenses.transfers").find({userId,demoSource:{$in:["system","legacy-unclassified"]}},{session}).toArray();
  for (const name of ["expenses.transactions", "expenses.transfers", "expenses.budgets", "expenses.goals", "expenses.recurringRules"]) {
    const result = await db.collection(name).deleteMany({ userId, demoSource: { $nin: ["system", "legacy-unclassified"] }, ...(name==="expenses.transactions"?{sourceTransferId:{$nin:protectedTransfers.map(item=>item._id)}}:{}) }, { session });
    count += result.deletedCount;
  }
  await db.collection("expenses.recurringRules").updateMany({userId},{$unset:{linkedGoalId:""}},{session});
  // 分類、帳戶與類型保留，系統範例可能已改用這些項目，避免失效參照。
  for (const name of ["expenses.aiDrafts", "expenses.trash"]) {
    count += (await db.collection(name).deleteMany({ userId }, { session })).deletedCount;
  }
  return count;
}

async function restoreDemoSystemDataInTransaction(userId: ObjectId, session: ClientSession): Promise<number> {
  const db = await getDb(), month = todayInTaipei().slice(0, 7);
  const templates = db.collection<Template>("expenses.demoTemplates");
  const all = await templates.find({ userId }, { session }).toArray();
  for (const template of all.filter(item=>item.collection==="expenses.budgets")) {
    const period=shiftDemoDate(template.original.effectiveFrom,template.anchorMonth,month);
    const conflict=await db.collection("expenses.budgets").findOne({userId,categoryId:template.original.categoryId,effectiveFrom:period,_id:{$ne:template._id}}, { session });
    if(conflict) throw new DemoDataConflict("有自行新增的預算與範例生效月份相同，請先調整該筆預算再恢復");
  }
  for(const name of ["expenses.categories","expenses.accounts","expenses.accountTypes"]){
    const rows=await db.collection(name).find({userId},{session}).toArray();
    for(const template of all.filter(item=>item.collection===name)){
      const base=template.original;
      if(rows.some(row=>String(row._id)!==String(template._id)&&row.name===base.name&&(name==="expenses.accounts"||(row.kind===base.kind&&(name!=="expenses.categories"||String(row.parentId??"")===String(base.parentId??"")))))){
        throw new DemoDataConflict("有自行新增或改名的分類／帳戶與原始範例同名，請先調整名稱再恢復");
      }
    }
  }
  // 批次寫入，同一 transaction 內依結構／紀錄順序恢復，避免數百趟資料庫來回。
  const templateOps: AnyBulkWriteOperation<Template>[]=[];
  for(const name of DEMO_COLLECTIONS){
    const ops: AnyBulkWriteOperation<Document>[]=[];
    for(const template of all.filter(item=>item.collection===name)){
      const original={...template.original},applied:Record<string,string>={};
      for(const field of DATE_FIELDS)if(typeof original[field]==="string"){
        let value=shiftDemoDate(original[field],template.anchorMonth,month);
        if(field==="date"&&value>todayInTaipei())value=todayInTaipei();
        original[field]=value;applied[field]=value;
      }
      ops.push({replaceOne:{filter:{_id:template._id,userId},replacement:original,upsert:true}});
      templateOps.push({updateOne:{filter:{_id:template._id,userId},update:{$set:{appliedDates:applied,pinnedDates:[]}}}});
    }
    if(ops.length)await db.collection(name).bulkWrite(ops,{session});
  }
  if(templateOps.length)await templates.bulkWrite(templateOps,{session});
  const noFeeTransfers=all.filter(item=>item.collection==="expenses.transfers"&&!(item.original.fee>0)).map(item=>item._id);
  await db.collection("expenses.transactions").deleteMany({userId,sourceTransferId:{$in:noFeeTransfers}},{session});
  await db.collection("expenses.trash").deleteMany({ userId, "entries.doc._id": { $in: all.map(item => item._id) } }, { session });
  return all.length;
}

/** 使用者明確改過日期後，永久保留該欄位，恢復原始範例才解除。 */
export async function pinDemoDateChanges(userId:ObjectId,name:string,id:ObjectId,changes:Document):Promise<void>{
 const db=await getDb(),row=await db.collection(name).findOne({_id:id,userId,demoSource:"system"});
 if(!row)return;
 const fields=DATE_FIELDS.filter(key=>Object.hasOwn(changes,key)&&row[key]!==changes[key]);
 if(fields.length)await db.collection<Template>("expenses.demoTemplates").updateOne({_id:id,userId},{$addToSet:{pinnedDates:{$each:fields}}});
}

async function demoTransaction(action:(session:ClientSession)=>Promise<number>):Promise<number>{
 const session=(await getDb()).client.startSession();
 try{return await session.withTransaction(()=>action(session));}finally{await session.endSession();}
}
export function clearDemoAddedData(userId:ObjectId):Promise<number>{return demoTransaction(session=>clearDemoAddedDataInTransaction(userId,session));}
export function restoreDemoSystemData(userId:ObjectId):Promise<number>{return demoTransaction(session=>restoreDemoSystemDataInTransaction(userId,session));}
