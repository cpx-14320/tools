const assert=require('node:assert/strict'),{mock}=require('node:test');
const root=require('node:path').resolve(__dirname,'..'),React=require(root+'/node_modules/react');
let filter={mode:'year',year:2026,month:12,day:12,customStart:'2026-12-01',customEnd:'2026-12-31'},active;
mock.method(React,'useState',initial=>{const h=active,i=h.cursor++;if(!(i in h.states))h.states[i]=typeof initial==='function'?initial():initial;return[h.states[i],value=>{h.states[i]=typeof value==='function'?value(h.states[i]):value;}];});
const context=require.resolve(root+'/components/expenses/date-filter-context.tsx');require.cache[context]={id:context,filename:context,loaded:true,exports:{useDateFilter:()=>({filter,setFilter:value=>{filter=value;},earliestRecordDate:'2020-03-01'})}};
const {DateFilterPicker}=require(root+'/components/expenses/date-filter-picker.tsx');
const {DatePickerModal}=require(root+'/components/expenses/date-picker-modal.tsx');
const {DateRangePickerModal}=require(root+'/components/expenses/date-range-picker-modal.tsx');
const {dateFilterRange}=require(root+'/lib/expenses/date-filter.ts');
function harness(fn){const h={states:[],cursor:0};return props=>{h.cursor=0;active=h;try{return fn(props);}finally{active=null;}};}
function find(tree,predicate){if(Array.isArray(tree)){for(const item of tree){const result=find(item,predicate);if(result)return result;}}else if(tree&&typeof tree==='object'){if(predicate(tree))return tree;return find(tree.props?.children,predicate);}return null;}
const byName=(tree,name)=>find(tree,e=>e.type?.name===name);
const render=harness(DateFilterPicker),nav=()=>byName(render({}),'PeriodNav');
nav().props.onLabelClick();let picker=find(render({}),e=>e.type===DatePickerModal);assert.equal(picker.props.granularity,'year');picker.props.onClose();assert.equal(filter.year,2026);
nav().props.onLabelClick();picker=find(render({}),e=>e.type===DatePickerModal);picker.props.onSave('2026');assert.equal(filter.mode,'year');
nav().props.onLabelClick();assert.ok(find(render({}),e=>e.type===DatePickerModal),'同一年確認後仍能再次重開');find(render({}),e=>e.type===DatePickerModal).props.onSave('2025');assert.equal(filter.year,2025);
for(const [mode,months]of [['recent3',3],['recent6',6]]){
 filter={...filter,mode,year:2026,month:12,day:31};const previousMonth=12-months;
 nav().props.onPrev();assert.equal(filter.month,previousMonth);assert.ok(filter.day<=new Date(2026,previousMonth,0).getDate());
 nav().props.onNext();assert.equal(filter.month,12);
 const before={...filter},range=dateFilterRange(filter);nav().props.onLabelClick();let modal=find(render({}),e=>e.type===DateRangePickerModal);
 assert.ok(modal);assert.equal(modal.props.initialStart,range.start);assert.equal(modal.props.initialEnd,range.end);
 modal.props.onClose();assert.deepEqual(filter,before);
 nav().props.onLabelClick();modal=find(render({}),e=>e.type===DateRangePickerModal);modal.props.onSave('2025-01-01','2025-02-28');assert.equal(filter.mode,'custom');assert.equal(filter.customEnd,'2025-02-28');
}
filter={...filter,mode:'all',year:2026,month:12};nav().props.onLabelClick();picker=find(render({}),e=>e.type===DatePickerModal);assert.equal(picker.props.granularity,'month');picker.props.onClose();assert.equal(filter.mode,'all');
nav().props.onLabelClick();picker=find(render({}),e=>e.type===DatePickerModal);picker.props.onSave('2025-03');assert.equal(filter.mode,'month');assert.equal(filter.year,2025);assert.equal(filter.month,3);
nav().props.onLabelClick();picker=find(render({}),e=>e.type===DatePickerModal);assert.equal(picker.props.initial,'2025-03');picker.props.onClose();
let value;const yearRender=harness(DatePickerModal),props={open:true,granularity:'year',initial:'2026-01-01',onClose(){},onSave:v=>value=v};
let tree=yearRender(props);assert.equal(tree.props.title,'選擇年份');byName(tree,'YearGrid').props.onSelect(2025);tree=yearRender(props);assert.ok(byName(tree,'YearGrid'),'選年份後保持年份畫面');tree.props.footer.props.onConfirm();assert.equal(value,'2025');
mock.restoreAll();console.log('PASS: 同年度重開、年度儲存/取消、近3/6月前後切換/月底/起訖編輯、全部改年月/取消、月份重開及共用年份選擇器');
