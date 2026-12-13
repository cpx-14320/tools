// Run via node --import tsx --require tsx/cjs. Pure component/handler checks: no network or database.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{mock}=require('node:test');
const root=process.cwd(),ts=require(root+'/node_modules/typescript'),React=require(root+'/node_modules/react');
let states=[],cursor=0,checks=0;
mock.method(React,'useState',init=>{const i=cursor++;if(!(i in states))states[i]=typeof init==='function'?init():init;return[states[i],v=>states[i]=typeof v==='function'?v(states[i]):v];});
mock.method(React,'useId',()=> 'qa-modal-title');
const {TransferModal}=require(root+'/components/expenses/transfer-modal.tsx');
const {AccountPickerModal}=require(root+'/components/expenses/account-picker-modal.tsx');
const {Modal}=require(root+'/components/expenses/modal.tsx');
const {Button}=require(root+'/components/expenses/button.tsx');
const {amountRangeError}=require(root+'/lib/expenses/amount-filter.ts');
const {formatCurrency}=require(root+'/lib/format.ts');
const {dateFilterRange,inDateRange}=require(root+'/lib/expenses/date-filter.ts');
function nodes(t){if(Array.isArray(t))return t.flatMap(nodes);return t&&typeof t==='object'?[t,...nodes(t.props?.children)]:[];}
function text(t){if(typeof t==='string'||typeof t==='number')return String(t);if(Array.isArray(t))return t.map(text).join('');return t&&typeof t==='object'?text(t.props?.children):'';}
function check(fn){fn();checks++;}
const types=[{id:'asset',kind:'asset',name:'資產'},{id:'debt',kind:'liability',name:'信用卡'}];
const accounts=[{id:'cash',name:'現金錢包',accountTypeId:'asset',openingBalance:10000},{id:'bank',name:'銀行帳戶',accountTypeId:'asset',openingBalance:0},{id:'card',name:'測試信用卡',accountTypeId:'debt',openingBalance:0}];
const props={open:true,accounts,accountTypes:types,transactions:[],categories:[],transfers:[],onClose(){},onSave(){}};
const render=()=>{cursor=0;return TransferModal(props);};
const picker=(tree,title)=>nodes(tree).find(n=>n.type?.name==='AccountPickerModal'&&n.props.title===title);
try{
 check(()=>assert.equal(formatCurrency(1096.153846),'NT$ 1,096'));
 check(()=>assert.equal(formatCurrency(-1234.8),'NT$ -1,235'));
 check(()=>assert.equal(amountRangeError('1000','100'),'最低金額不能大於最高金額'));
 for(const pair of [['',''],['100','100'],['','100'],['100',''],['0','0']])check(()=>assert.equal(amountRangeError(...pair),null));
 check(()=>assert.ok(amountRangeError('-1','')));
 check(()=>assert.ok(amountRangeError('NaN','100')));
 picker(render(),'選擇轉出帳戶').props.onSelect('cash');
 let to=picker(render(),'選擇轉入帳戶');
 check(()=>assert.equal(to.props.excludeAccountId,'cash'));
 to.props.onSelect('cash');
 check(()=>assert.equal(picker(render(),'選擇轉入帳戶').props.value,undefined));
 to.props.onSelect('bank');
 check(()=>assert.equal(picker(render(),'選擇轉出帳戶').props.value,'cash'));
 check(()=>assert.equal(picker(render(),'選擇轉入帳戶').props.value,'bank'));
 check(()=>assert.equal(picker(render(),'選擇轉出帳戶').props.excludeAccountId,'bank'));
 const pickTree=AccountPickerModal({...props,excludeAccountId:'cash',allowUnset:false,onSelect(){}});
 check(()=>assert.ok(text(pickTree).includes('負債')));
 check(()=>assert.ok(!nodes(pickTree).some(n=>n.props?.account?.id==='cash')));
 check(()=>assert.ok(nodes(pickTree).some(n=>n.props?.account?.id==='card')));
 // Execute the actual TransactionsView event handlers, including valid-condition rollback.
 const source=fs.readFileSync(root+'/app/tools/expenses/(workspace)/transactions/transactions-view.tsx','utf8'),sf=ts.createSourceFile('v.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),handlers=[];
 function visit(n){if(ts.isFunctionDeclaration(n)&&['changeAmountRange','closeFilters','clearFilters'].includes(n.name?.text))handlers.push(n.getText(sf));ts.forEachChild(n,visit);}visit(sf);
 const state={minAmount:'',maxAmount:'',validAmounts:{min:'',max:''},amountError:null};
 const context={...state,amountRangeError,setMinAmount:v=>context.minAmount=v,setMaxAmount:v=>context.maxAmount=v,setValidAmounts:v=>context.validAmounts=v,setFilterOpen:v=>context.open=v,setCategoryFilters(){},setUnassignedOnly(){}};
 vm.createContext(context);vm.runInContext(ts.transpileModule(handlers.join('\n'),{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText,context);
 context.changeAmountRange('100','1000');context.changeAmountRange('1000','100');
 check(()=>assert.equal(context.validAmounts.min,'100'));
 check(()=>assert.equal(context.validAmounts.max,'1000'));
 context.amountError=amountRangeError(context.minAmount,context.maxAmount);context.closeFilters();
 check(()=>assert.equal(context.minAmount,'100'));
 check(()=>assert.equal(context.maxAmount,'1000'));
 context.changeAmountRange('1000','2000');
 check(()=>assert.equal(context.validAmounts.max,'2000'));
 context.clearFilters();check(()=>assert.equal(context.validAmounts.min,''));
 const range=dateFilterRange({mode:'month',year:2026,month:12,day:13,customStart:'',customEnd:''});
 check(()=>assert.deepEqual(['2026-10-15','2026-12-01','2026-12-31','2027-01-01'].filter(date=>inDateRange(date,range)),['2026-12-01','2026-12-31']));
 check(()=>assert.ok(inDateRange('2026-10-15',null)));
 const danger=Button({children:'刪除',variant:'danger'}).props;
 check(()=>assert.ok(danger.className.includes('font-medium')&&danger.className.includes('px-4 py-2')&&!danger.className.includes('active:scale')));
 const modal=Modal({open:true,title:'測試',onClose(){},children:'說明'}),dialog=nodes(modal).find(n=>n.props?.role==='dialog');
 check(()=>assert.equal(modal.type.name,'AppOverlayPortal'));
 check(()=>assert.equal(dialog.props['aria-labelledby'],'qa-modal-title'));
 check(()=>assert.ok(dialog.props.className.includes('max-w-[430px]')));
 console.log(`PASS: ${checks} consistency cases (currency, amount drafts, period bounds, transfer exclusion, liabilities, modal and danger button); no network/database`);
}finally{mock.restoreAll();}
