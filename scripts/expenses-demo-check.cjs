const assert=require('node:assert/strict');
const {mock}=require('node:test');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const {ObjectId}=require(root+'/node_modules/mongodb');
let records=new Map(), expectedHeader=null;
const copy=v=>v instanceof ObjectId?new ObjectId(v):v instanceof Date?new Date(v):Array.isArray(v)?v.map(copy):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,copy(x)])):v;
const values=(d,p)=>{const [k,...rest]=p.split('.');const v=d?.[k];return rest.length?(Array.isArray(v)?v.flatMap(x=>values(x,rest.join('.'))):values(v,rest.join('.'))):[v];};
const eq=(a,b)=>a instanceof ObjectId||b instanceof ObjectId?String(a)===String(b):a instanceof Date||b instanceof Date?+a===+b:a===b;
function match(d,q){return Object.entries(q).every(([k,v])=>{
 if(k==='$or')return v.some(x=>match(d,x));
 const all=values(d,k);
 if(v&&typeof v==='object'&&!(v instanceof ObjectId)&&!(v instanceof Date)&&!Array.isArray(v))return Object.entries(v).every(([op,x])=>op==='$exists'?all.some(a=>a!==undefined)===x:op==='$ne'?!all.some(a=>Array.isArray(a)?a.some(y=>eq(y,x)):eq(a,x)):op==='$in'?all.some(a=>x.some(b=>eq(a,b))):op==='$nin'?!all.some(a=>x.some(b=>eq(a,b))):op==='$gte'?all.some(a=>a>=x):op==='$gt'?all.some(a=>a>x):op==='$lt'?all.some(a=>a<x):op==='$lte'?all.some(a=>a<=x):false);
 return all.some(a=>eq(a,v));
});}
function set(d,k,v){const parts=k.split('.');let o=d;for(const x of parts.slice(0,-1))o=o[x]??=( {} );o[parts.at(-1)]=copy(v);}
function apply(d,u,insert=false){if(insert)Object.assign(d,copy(u.$setOnInsert));for(const[k,v]of Object.entries(u.$set||{}))set(d,k,v);for(const[k,v]of Object.entries(u.$inc||{}))set(d,k,(values(d,k)[0]??0)+v);for(const k of Object.keys(u.$unset||{}))delete d[k];for(const[k,v]of Object.entries(u.$push||{})){d[k]??=[];d[k].push(copy(v));}for(const[k,v]of Object.entries(u.$addToSet||{})){d[k]??=[];for(const a of v.$each??[v])if(!d[k].some(x=>eq(x,a)))d[k].push(copy(a));}}
const list=name=>{if(!records.has(name))records.set(name,[]);return records.get(name);};
const db={collection(name){return{
 async findOne(q){return copy(list(name).find(x=>match(x,q))??null);},
 find(q={}){let rows=list(name).filter(x=>match(x,q));return{sort(order){rows.sort((a,b)=>{for(const[k,v]of Object.entries(order)){const x=values(a,k)[0],y=values(b,k)[0];if(x<y)return-v;if(x>y)return v;}return 0;});return this;},limit(n){rows=rows.slice(0,n);return this;},async toArray(){return copy(rows);}};},
 async insertOne(d){if(list(name).some(x=>eq(x._id,d._id))){const e=new Error('duplicate');e.code=11000;throw e;}list(name).push(copy(d));return{insertedId:d._id};},
 async bulkWrite(ops){for(const op of ops){if(op.updateOne)await this.updateOne(op.updateOne.filter,op.updateOne.update,op.updateOne);else if(op.updateMany)await this.updateMany(op.updateMany.filter,op.updateMany.update);else if(op.replaceOne)await this.replaceOne(op.replaceOne.filter,op.replaceOne.replacement,op.replaceOne);}return{};}, async insertMany(ds){for(const d of ds)await this.insertOne(d);return{};},
 async updateOne(q,u,opt){let d=list(name).find(x=>match(x,q));if(d){apply(d,u);return{matchedCount:1,modifiedCount:1,upsertedId:null};}if(opt?.upsert){d=Object.fromEntries(Object.entries(q).filter(([,v])=>!(v&&typeof v==='object'&&!(v instanceof ObjectId))));apply(d,u,true);d._id??=new ObjectId();await this.insertOne(d);return{matchedCount:0,modifiedCount:0,upsertedId:d._id};}return{matchedCount:0,modifiedCount:0,upsertedId:null};},
 async updateMany(q,u){let n=0;for(const d of list(name).filter(x=>match(x,q))){apply(d,u);n++;}return{matchedCount:n,modifiedCount:n};},
 async replaceOne(q,d,opt){const i=list(name).findIndex(x=>match(x,q));if(i>=0)list(name)[i]=copy(d);else if(opt?.upsert)await this.insertOne(d);return{};},
 async findOneAndUpdate(q,u,opt){const before=await this.findOne(q);const result=await this.updateOne(q,u,opt);return result.matchedCount||result.upsertedId ? this.findOne({_id:before?._id??result.upsertedId}) : null;},
 async deleteMany(q){const old=list(name),keep=old.filter(x=>!match(x,q));records.set(name,keep);return{deletedCount:old.length-keep.length};},
 async deleteOne(q){const i=list(name).findIndex(x=>match(x,q));if(i<0)return{deletedCount:0};list(name).splice(i,1);return{deletedCount:1};},
 async countDocuments(q){return list(name).filter(x=>match(x,q)).length;}
};}};
db.client={startSession(){return {async withTransaction(action){const before=new Map([...records].map(([k,v])=>[k,copy(v)]));try{return await action();}catch(cause){records=before;throw cause;}},async endSession(){}};}};
const mongoFile=require.resolve(root+'/lib/mongodb.ts');require.cache[mongoFile]={id:mongoFile,filename:mongoFile,loaded:true,exports:{getDb:async()=>db}};
const headersFile=require.resolve('next/headers',{paths:[root]});require.cache[headersFile]={id:headersFile,filename:headersFile,loaded:true,exports:{cookies:async()=>({get:()=>({value:'test-session'})}),headers:async()=>new Headers(expectedHeader?{'X-Expense-Book-Id':expectedHeader}:{})}};
const source=require(root+'/lib/expenses/book-source.server.ts');
const data=require(root+'/lib/expenses/demo-data.server.ts');
const presets=require(root+'/lib/expenses/presets.server.ts');
const pet=require(root+'/lib/expenses/pet.server.ts');
const auth=require(root+'/lib/auth.ts');
const petRoute=require(root+'/app/api/expenses/pet/route.ts');
const reset=require(root+'/app/api/expenses/reset/route.ts');
const tx=require(root+'/lib/expenses/transactions.server.ts');
const req=body=>new Request('http://localhost/api/expenses/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
(async()=>{
 assert.equal(data.shiftDemoDate('2024-01-31','2024-01','2024-02'),'2024-02-29');
 assert.equal(data.shiftDemoDate('2024-02-29','2024-02','2025-02'),'2025-02-28');
 assert.equal(data.shiftDemoDate('2026-12','2026-12','2027-01'),'2027-01');
 mock.timers.enable({apis:['Date'],now:new Date('2026-12-12T04:00:00Z')});
 const owner=new ObjectId(),other=new ObjectId();
 list('users').push({_id:owner,username:'qa',tools:['expenses']});list('sessions').push({_id:'test-session',userId:owner});
 await presets.seedExpensesPresets(owner);
 const book=await source.resolveExpenseBookId(owner);
 assert.notEqual(String(book),String(owner));
 assert.equal(new Set(list('expenses.transactions').filter(r=>eq(r.userId,book)).map(r=>r.date.slice(0,7))).size,36);
 assert.equal(await db.collection('expenses.transactions').countDocuments({userId:owner}),0);
 const original=list('expenses.transactions').find(r=>eq(r.userId,book));
 const systemId=original._id,systemDate=original.date,category=original.categoryId;
 const manuallyPinned=list('expenses.transactions').find(r=>eq(r.userId,book)&&!eq(r._id,systemId));
 await tx.updateTransaction(book,String(manuallyPinned._id),{categoryId:String(category),amount:77,date:'2020-02-29',note:'manual date'});
 const added=(await tx.createTransaction(book,{categoryId:String(category),amount:17,date:'2026-12-12',note:'demo user'})).transaction;
 const personalCategory=list('expenses.categories').find(r=>eq(r.userId,owner));
 await tx.createTransaction(owner,{categoryId:String(personalCategory._id),amount:29,date:'2026-12-12',note:'personal'});
 const firstPet=await pet.settlePetRewards(owner,'2026-12-12');assert.equal(firstPet.coins,0);assert.equal(firstPet.xp,0);
 const sign=await petRoute.POST(req({action:'signin',today:'2000-01-01'}));assert.equal(sign.status,200);
 assert.equal((await pet.settlePetRewards(owner,'2026-12-12')).coins,100);
 assert.equal((await petRoute.POST(req({action:'signin',today:'2026-12-13'}))).status,409,'不可偽造明天重複簽到');
 await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'personal'}});
 assert.equal((await petRoute.GET(new Request('http://localhost/api/expenses/pet?today=2026-12-12'))).status,200);
 assert.equal((await pet.settlePetRewards(owner,'2026-12-12')).coins,100);
 await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'demo'}});
 mock.timers.setTime(Date.parse('2027-01-01T04:00:00Z'));
 assert.equal(String(await source.resolveExpenseBookId(owner)),String(book),'跨月範例ID固定');
 assert.equal(list('expenses.transactions').find(r=>eq(r._id,systemId)).date,data.shiftDemoDate(systemDate,'2026-12','2027-01'));
 assert.equal(list('expenses.transactions').find(r=>eq(r._id,manuallyPinned._id)).date,'2020-02-29');
 assert.equal(list('expenses.transactions').find(r=>String(r._id)===added.id).date,'2026-12-12');
 assert.equal(list('expenses.pet').length,1,'切換與範例初始化不得另建養成');
 assert.equal((await pet.settlePetRewards(owner,'2027-01-01')).coins,100,'平移與新增不發星星');
 const noClear=await reset.POST(req({scope:'all',expectedBook:'demo',includePet:true}));assert.equal(noClear.status,403);
 const stale=await reset.POST(req({scope:'demo-added',expectedBook:'personal'}));assert.equal(stale.status,409);
 expectedHeader=String(owner);assert.equal((await auth.requireTool('expenses')).status,409);expectedHeader=null;
 const protectedTransfer=list('expenses.transfers').find(r=>eq(r.userId,book));
 const feeId=new ObjectId();list('expenses.transactions').push({_id:feeId,userId:book,date:protectedTransfer.date,amount:8,categoryId:category,sourceTransferId:protectedTransfer._id});
 const clear=await reset.POST(req({scope:'demo-added',expectedBook:'demo'}));assert.equal(clear.status,200);
 assert.ok(list('expenses.transactions').some(r=>eq(r._id,systemId)));
 assert.ok(list('expenses.transactions').some(r=>eq(r._id,feeId)),"系統轉帳附屬手續費不可被清掉");
 assert.ok(!list('expenses.transactions').some(r=>String(r._id)===added.id));
 assert.equal(list('expenses.transactions').filter(r=>eq(r.userId,owner)).length,1);
 assert.equal(list('expenses.pet')[0].coins,100);
 await db.collection('expenses.transactions').deleteOne({_id:systemId,userId:book});
 await source.resolveExpenseBookId(owner);assert.ok(!list('expenses.transactions').some(r=>eq(r._id,systemId)),'重開不補回手動刪除');
 const restore=await reset.POST(req({scope:'demo-restore',expectedBook:'demo'}));assert.equal(restore.status,200);
 assert.ok(list('expenses.transactions').some(r=>eq(r._id,systemId)),'恢復沿用原ID');
 assert.notEqual(list('expenses.transactions').find(r=>eq(r._id,manuallyPinned._id)).date,'2020-02-29','恢復解除手動日期釘選');
 assert.equal(list('expenses.transactions').filter(r=>eq(r.userId,owner)).length,1);
 assert.ok(!list('expenses.transactions').some(r=>eq(r._id,feeId)),"恢復零手續費範例後移除其附屬費用");
 assert.equal((await pet.settlePetRewards(owner,'2027-01-01')).coins,100);
 // 衝突需回409且整批不修改，避免還原一半。
 const presetCategory=list('expenses.categories').find(r=>eq(r.userId,book));
 const conflictId=new ObjectId();list('expenses.categories').push({...copy(presetCategory),_id:conflictId,demoSource:undefined});
 const beforeConflict=copy(list('expenses.transactions'));
 const conflicted=await reset.POST(req({scope:'demo-restore',expectedBook:'demo'}));assert.equal(conflicted.status,409);
 assert.deepEqual(list('expenses.transactions'),beforeConflict);
 await db.collection('expenses.categories').deleteOne({_id:conflictId});
 // 模擬恢復中途寫入失敗，結構與紀錄都要回滾。
 const beforeFailure=new Map([...records].map(([k,v])=>[k,copy(v)]));
 const collectionBefore=db.collection;
 db.collection=function(name){const col=collectionBefore.call(db,name);return name==='expenses.transactions'?{...col,async bulkWrite(){throw Error('forced transaction failure');}}:col;};
 await assert.rejects(()=>data.restoreDemoSystemData(book),/forced transaction failure/);
 db.collection=collectionBefore;assert.deepEqual(records,beforeFailure);
 // 程序中斷留下過期初始化租期時可重試，不留空白帳本。
 const interrupted=new ObjectId();list('expenses.meta').push({_id:new ObjectId(),userId:interrupted,bookMode:'demo',seedInitialization:'pending',seedLeaseUntil:new Date('2020-01-01'),presetsSeededAt:new Date('2020-01-01')});
 await presets.seedExpensesPresets(interrupted);
 assert.ok(list('expenses.categories').some(r=>eq(r.userId,interrupted)));
 assert.equal((await db.collection('expenses.meta').findOne({userId:interrupted})).seedInitialization,'complete');
 // 未知舊來源不可當作自行新增資料清除。
 const legacyId=new ObjectId();list('expenses.transactions').push({_id:legacyId,userId:book,demoSource:'legacy-unclassified',date:'2021-01-01',amount:3,categoryId:category});
 await data.clearDemoAddedData(book);assert.ok(list('expenses.transactions').some(r=>eq(r._id,legacyId)));
 await presets.seedExpensesPresets(other);assert.notEqual(String(await source.resolveExpenseBookId(other)),String(book));
 const wallet=list('expenses.pet').find(r=>eq(r.userId,owner));wallet.coins=10000;
 const bought=await pet.buyWearable(owner,'outfit-plushroom');assert.ok(!('error' in bought));
 assert.ok((await pet.settlePetRewards(owner,'2027-01-01')).ownedOutfitIds.includes('outfit-plushroom'));
 const food=await pet.buyFood(owner,'food-cookies');assert.ok(!('error' in food));
 const fed=await pet.feedPet(owner,'food-cookies');assert.equal(fed.xp,50);
 await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'personal'}});
 const personalState=await (await petRoute.GET(new Request('http://localhost/api/expenses/pet?today=2027-01-01'))).json();
 assert.equal(personalState.pet.xp,50);assert.ok(personalState.pet.ownedOutfitIds.includes('outfit-plushroom'));
 await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'demo'}});
 const demoState=await (await petRoute.GET(new Request('http://localhost/api/expenses/pet?today=2027-01-01'))).json();
 assert.equal(demoState.pet.coins,personalState.pet.coins);assert.deepEqual(demoState.pet.foodCounts,personalState.pet.foodCounts);
 const coinBase=(await pet.settlePetRewards(owner,'2027-01-01')).coins;
 const invalid=await petRoute.POST(req({action:'redeem',code:'not-a-real-code'}));assert.equal(invalid.status,409);
 assert.equal((await pet.settlePetRewards(owner,'2027-01-01')).coins,coinBase);
 await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'demo'}});
 const redeemed=await petRoute.POST(req({action:'redeem',code:' CPX1104 '}));assert.equal(redeemed.status,200);assert.equal((await redeemed.json()).pet.coins,coinBase+pet.REDEEM_COINS);
 await db.collection('expenses.meta').updateOne({userId:owner},{$set:{bookMode:'personal'}});
 const again=await petRoute.POST(req({action:'redeem',code:'cpx1104'}));assert.equal(again.status,200);assert.equal((await again.json()).pet.coins,coinBase+2*pet.REDEEM_COINS);
 assert.equal(list('expenses.pet').filter(r=>eq(r.userId,owner)).length,1,'兩份帳本兌換使用同一份養成');
 assert.equal(list('expenses.pet').some(r=>eq(r.userId,book)),false,'不建立範例帳本養成');
 console.log('PASS: 固定ID、36月平移、月底閏年、手動日期保留、清除/還原隔離、未知舊資料保護、帳號共用零初始養成、簽到/活動序號加幣、跨帳本共用與跨分頁檢查');
 mock.timers.reset();
})().catch(e=>{mock.timers.reset();console.error(e);process.exitCode=1;});
