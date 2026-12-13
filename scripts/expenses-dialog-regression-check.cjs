const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=process.cwd(),ts=require(root+'/node_modules/typescript'),{ObjectId}=require(root+'/node_modules/mongodb');
const {retainRecurringConfirmations}=require(root+'/lib/expenses/recurring-confirmation.server.ts');
function functions(file,names){const sf=ts.createSourceFile('x.tsx',fs.readFileSync(root+'/'+file,'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),found=[];function visit(n){if(ts.isFunctionDeclaration(n)&&names.includes(n.name?.text))found.push(n.getText(sf).replace(/^export\s+/, ""));ts.forEachChild(n,visit);}visit(sf);return ts.transpileModule(found.join('\n'),{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;}
(async()=>{
 const owner=new ObjectId(),rule=new ObjectId(),dates=new Set(),calls=[];
 const db={collection:()=>({updateOne:async(filter,change)=>{calls.push(filter);dates.add(change.$addToSet.confirmedDates);}})};
 const entries=[{collection:'expenses.transactions',doc:{sourceRuleId:rule,date:'2026-12-01'}},{collection:'expenses.transfers',doc:{sourceRuleId:rule,date:'2026-12-02'}},{collection:'expenses.transactions',doc:{sourceTransferId:new ObjectId(),date:'2026-12-02'}},{collection:'expenses.accounts',doc:{sourceRuleId:rule,date:'2026-12-03'}}];
 await retainRecurringConfirmations(db,owner,entries);await retainRecurringConfirmations(db,owner,entries);
 assert.deepEqual([...dates],['2026-12-01','2026-12-02']);assert.ok(calls.every(c=>c.userId===owner&&c._id===rule));
 // 執行正式的查詢判斷：交易、轉帳與垃圾桶都已清空，確認日期仍阻止重新待確認。
 const context={ObjectId,Map,getDb:async()=>({collection:()=>({find:()=>({toArray:async()=>[]})})}),collection:async()=>({findOne:async()=>({confirmedDates:[...dates]})})};
 vm.createContext(context);vm.runInContext(functions('lib/expenses/recurring-rules.server.ts',['listConfirmedOccurrences']),context);
 const confirmed=await context.listConfirmedOccurrences(owner,rule.toHexString());assert.ok(confirmed.has('2026-12-01'));assert.ok(confirmed.has('2026-12-02'));assert.ok(!confirmed.has('2026-12-03'));
 let writes=0;
 context.confirmOneOccurrence=async()=>{writes++;};
 vm.runInContext(functions('lib/expenses/recurring-rules.server.ts',['confirmOccurrences']),context);
 await context.confirmOccurrences(owner,[{ruleId:rule.toHexString(),date:'2026-12-01'}]);assert.equal(writes,0);
 await context.confirmOccurrences(owner,[{ruleId:rule.toHexString(),date:'2026-12-03'}]);assert.equal(writes,1);
 // 執行兩個正式篩選頁的開啟與取消，含金額草稿／清除預覽還原。
 for(const name of ['transactions','categories']){
  const initial=name==='transactions'?{categoryFilters:['food'],unassignedOnly:false,minAmount:'100',maxAmount:'1000',validAmounts:{min:'100',max:'1000'}}:{accountFilter:'bank',unassignedOnly:false};
  const c={...initial,filterOpen:false,filterSnapshot:{}};
  for(const key of [...Object.keys(initial),'filterOpen','filterSnapshot'])c['set'+key[0].toUpperCase()+key.slice(1)]=v=>c[key]=v;
  vm.createContext(c);vm.runInContext(functions(`app/tools/expenses/(workspace)/${name}/${name}-view.tsx`,['openFilters','cancelFilters']),c);
  c.openFilters();for(const key of Object.keys(initial))c[key]=key==='unassignedOnly'?true:'';
  c.cancelFilters();for(const key of Object.keys(initial))assert.deepEqual(c[key],initial[key]);assert.equal(c.filterOpen,false);
 }
 console.log('PASS: retained confirmation after delete/purge, owner isolation, ignored fee and non-record entries, idempotent dates, both filter cancellations; no network/database');
})().catch(e=>{console.error(e);process.exitCode=1;});
