const assert=require('node:assert/strict');
const {mock}=require('node:test');
const root=require('node:path').resolve(__dirname,'..');
const {ObjectId}=require(root+'/node_modules/mongodb');
const mongoFile=require.resolve(root+'/lib/mongodb.ts');
let records=new Map();
const equal=(a,b)=>a instanceof ObjectId||b instanceof ObjectId?String(a)===String(b):a===b;
const match=(doc,query)=>Object.entries(query).every(([key,value])=>value&&typeof value==="object"&&!(value instanceof ObjectId)?("$ne" in value?!equal(doc[key],value.$ne):"$in" in value?value.$in.some(v=>equal(doc[key],v)):"$nin" in value?!value.$nin.some(v=>equal(doc[key],v)):equal(doc[key],value)):equal(doc[key],value));
const db={collection(name){if(!records.has(name))records.set(name,[]);const list=records.get(name);return {
 async findOne(q){return list.find(d=>match(d,q))||null;},
 async updateOne(q,u,options){let d=list.find(d=>match(d,q));if(d){Object.assign(d,u.$set);return {matchedCount:1,upsertedId:null};}if(options?.upsert){d={...q,...u.$setOnInsert,...u.$set};d._id??=new ObjectId();list.push(d);return {matchedCount:0,upsertedId:d._id};}return {matchedCount:0,upsertedId:null};},
 find(q){return {toArray:async()=>list.filter(d=>match(d,q))};},
 async updateMany(q,u){let count=0;for(const d of list.filter(d=>match(d,q))){Object.assign(d,u.$set);for(const key of Object.keys(u.$unset||{}))delete d[key];count++;}return {modifiedCount:count};},
 async insertMany(docs){list.push(...docs);return {};},
 async deleteMany(q){const kept=list.filter(d=>!match(d,q));records.set(name,kept);return {deletedCount:list.length-kept.length};},
 async countDocuments(q){return list.filter(d=>match(d,q)).length;}
};}};
require.cache[mongoFile]={id:mongoFile,filename:mongoFile,loaded:true,exports:{getDb:async()=>db}};
const {seedExpensesPresets}=require(root+'/lib/expenses/presets.server.ts');
const {resolveExpenseBookId,hasStartedPersonalBook}=require(root+'/lib/expenses/book-source.server.ts');
const headersFile=require.resolve("next/headers",{paths:[root]});
require.cache[headersFile]={id:headersFile,filename:headersFile,loaded:true,exports:{cookies:async()=>({get:()=>({value:"fixture-session"})})}};
const auth=require(root+'/lib/auth.ts');
const resetRoute=require(root+'/app/api/expenses/reset/route.ts');
const sourceRoute=require(root+'/app/api/expenses/book-source/route.ts');
(async()=>{
 for(const today of ['2026-12-12','2027-01-01','2028-02-29']){
  mock.timers.enable({apis:['Date'],now:new Date(today+'T04:00:00Z')});records=new Map();
  const owner=new ObjectId(),other=new ObjectId();
  records.set('users',[{_id:owner,username:'fixture',name:'fixture',tools:['expenses','transit'],isAdmin:false}]);
  records.set('sessions',[{_id:'fixture-session',userId:owner}]);
  await seedExpensesPresets(owner);
  assert.equal(records.get('expenses.transactions'),undefined,'新個人帳本不應鋪設假交易');
  assert.equal(await hasStartedPersonalBook(owner),false);
  const legacyOwner=new ObjectId();
  await db.collection('expenses.meta').updateOne({userId:legacyOwner},{$set:{bookMode:'demo',presetsSeededAt:new Date()}},{upsert:true});
  await db.collection('expenses.transactions').insertMany([{_id:new ObjectId(),userId:legacyOwner,date:today,amount:777}]);
  assert.equal(await hasStartedPersonalBook(legacyOwner),true,'既有紀錄缺少開始旗標時仍不可當作全新空白帳本');
  records.set('expenses.transactions',[]);

  const book=await resolveExpenseBookId(owner);assert.notEqual(String(book),String(owner));
  assert.equal(String(await resolveExpenseBookId(owner)),String(book),'同月不得產生重複帳本');
  const rows=records.get('expenses.transactions');assert.ok(rows.length>0);
  const months=new Set(rows.map(r=>r.date.slice(0,7)));assert.equal(months.size,36);
  assert.equal([...months].sort().at(-1),today.slice(0,7));
  for(const row of rows){assert.equal(String(row.userId),String(book));assert.ok(row.date<=today);assert.equal(new Date(row.date+'T00:00:00Z').toISOString().slice(0,10),row.date);}
  await seedExpensesPresets(other,{includeDemoData:false});assert.notEqual(String(await resolveExpenseBookId(other)),String(book));
  const beginResponse=await sourceRoute.POST(new Request('http://localhost/api/expenses/book-source',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'personal'})}));
  assert.equal(beginResponse.status,200);assert.equal(await hasStartedPersonalBook(owner),true);
  assert.equal(records.get('expenses.transactions').filter(r=>equal(r.userId,owner)).length,0,'首次開始不應複製範例或刪除範例');
  const startedAt=(await db.collection('expenses.meta').findOne({userId:owner})).personalBookStartedAt;
  const personal={_id:new ObjectId(),userId:owner,date:today,amount:123};records.get('expenses.transactions').push(personal);
  await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'personal'}});
  assert.equal(String(await resolveExpenseBookId(owner)),String(owner));assert.equal(records.get('expenses.transactions').find(r=>r===personal).amount,123);

  await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'demo'}});
  assert.equal((await auth.requireTool('expenses')).id,String(book),'實際API授權必須使用範例範圍');
  assert.equal((await auth.requireTool('transit')).id,String(owner),'其他工具不得被改成範例ID');
  const response=await resetRoute.POST(new Request('http://localhost/api/expenses/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope:'all',includePet:true})}));
  assert.equal(response.status,403,'範例帳本必須禁止清除');
  const recordsOnly=await resetRoute.POST(new Request('http://localhost/api/expenses/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope:'records'})}));
  assert.equal(recordsOnly.status,403);
  assert.ok(records.get('expenses.transactions').some(r=>r===personal),'禁止清範例也不得刪個人交易');
  const sampleCount=records.get('expenses.transactions').filter(r=>equal(r.userId,book)).length;
  assert.ok(sampleCount>0,'禁止清除後範例仍須完整');
  assert.equal((await db.collection('expenses.meta').findOne({userId:owner})).bookMode,'demo');
  const switchResponse=await sourceRoute.POST(new Request('http://localhost/api/expenses/book-source',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'personal'})}));
  assert.equal(switchResponse.status,200);assert.equal((await db.collection('expenses.meta').findOne({userId:owner})).personalBookStartedAt,startedAt);
  assert.ok(records.get('expenses.transactions').some(r=>r===personal),'切回個人不得清除既有交易');
  const clearPersonal=await resetRoute.POST(new Request('http://localhost/api/expenses/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope:'records'})}));
  assert.equal(clearPersonal.status,200);assert.ok(!records.get('expenses.transactions').some(r=>r===personal));
  assert.equal(records.get('expenses.transactions').filter(r=>equal(r.userId,book)).length,sampleCount);
  assert.equal(await hasStartedPersonalBook(owner),true,'清空之後仍屬已開始，不得再次顯示首次開始');
  assert.equal((await db.collection('expenses.meta').findOne({userId:owner})).hasClearedData,true);
  const presetAccount=records.get('expenses.accounts').find(r=>equal(r.userId,owner));
  const presetCategory=records.get('expenses.categories').find(r=>equal(r.userId,owner));
  const customType=new ObjectId();
  presetAccount.openingBalance=9000;presetAccount.openingBalanceDate=today;presetAccount.accountTypeId=customType;
  presetCategory.defaultAccountId=new ObjectId();presetCategory.budgetAmount=500;
  records.get('expenses.accountTypes').push({_id:customType,userId:owner,kind:'asset'});
  records.set('expenses.aiDrafts',[{userId:owner,status:'pending'},{userId:book,status:'pending'}]);
  records.set('expenses.trash',[{userId:owner},{userId:book}]);
  records.set('expenses.pet',[{userId:owner,coins:33},{userId:book,coins:99}]);
  const allResponse=await resetRoute.POST(new Request('http://localhost/api/expenses/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope:'all',includePet:false})}));
  assert.equal(allResponse.status,200);
  assert.equal(presetAccount.openingBalance,0,'清除全部須歸零保留帳戶的期初金額');
  assert.equal(presetAccount.openingBalanceDate,undefined);
  assert.equal(presetCategory.defaultAccountId,undefined);assert.equal(presetCategory.budgetAmount,undefined);
  assert.ok(records.get('expenses.accountTypes').some(r=>equal(r._id,presetAccount.accountTypeId)),'保留帳戶不得指向已刪除類型');
  for(const name of ['expenses.aiDrafts','expenses.trash']){
   assert.equal(records.get(name).filter(r=>equal(r.userId,owner)).length,0);
   assert.equal(records.get(name).filter(r=>equal(r.userId,book)).length,1);
  }
  assert.equal(records.get('expenses.pet').find(r=>equal(r.userId,owner)).coins,33,'未勾選時保留個人養成');
  const petResponse=await resetRoute.POST(new Request('http://localhost/api/expenses/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope:'all',includePet:true})}));
  assert.equal(petResponse.status,200);
  assert.equal(records.get('expenses.pet').filter(r=>equal(r.userId,owner)).length,0);
  assert.equal(records.get('expenses.pet').filter(r=>equal(r.userId,book)).length,1);
  assert.equal(records.get('expenses.transactions').filter(r=>equal(r.userId,book)).length,sampleCount);
  console.log(today+': 36月、首次空白開始、切換保留資料、禁止清範例、只清個人與開始旗標通過');mock.timers.reset();
 }
})().catch(e=>{mock.timers.reset();console.error(e);process.exitCode=1});
