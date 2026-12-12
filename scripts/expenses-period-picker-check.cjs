const assert=require('node:assert/strict'),{mock}=require('node:test');
const root=require('node:path').resolve(__dirname,'..'),React=require(root+'/node_modules/react');
let earliestRecordDate='2020-03-01',hasDateContext=true;
let filter={mode:'year',year:2026,month:12,day:12,customStart:'2026-12-01',customEnd:'2026-12-31'},active;
mock.method(React,'useState',initial=>{const h=active,i=h.cursor++;if(!(i in h.states))h.states[i]=typeof initial==='function'?initial():initial;return[h.states[i],value=>{h.states[i]=typeof value==='function'?value(h.states[i]):value;}];});
const context=require.resolve(root+'/components/expenses/date-filter-context.tsx');require.cache[context]={id:context,filename:context,loaded:true,exports:{useOptionalDateFilter:()=>hasDateContext?{earliestRecordDate}:null,useDateFilter:()=>({filter,setFilter:value=>{filter=value;},earliestRecordDate})}};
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

const {CalendarHeader,MonthGrid,YearGrid}=require(root+'/components/expenses/calendar.tsx');
const {DateField}=require(root+'/components/expenses/date-field.tsx');
const {DATE_FILTER_PRESETS}=require(root+'/lib/expenses/date-filter.ts');
const {recordYearBounds,datePickerYearBounds}=require(root+'/lib/expenses/month-records.ts');
mock.timers.enable({apis:['Date'],now:Date.parse('2026-12-13T04:00:00Z')});
const fixtures=[
 ['2026-12-13',{today:['2026-12-13','2026-12-13'],yesterday:['2026-12-12','2026-12-12'],thisWeek:['2026-12-13','2026-12-19'],lastWeek:['2026-12-06','2026-12-12'],thisMonth:['2026-12-01','2026-12-31'],lastMonth:['2026-11-01','2026-11-30'],recent3:['2026-09-13','2026-12-13'],recent6:['2026-06-13','2026-12-13'],thisYear:['2026-01-01','2026-12-31'],lastYear:['2025-01-01','2025-12-31']}],
 ['2027-01-01',{today:['2027-01-01','2027-01-01'],yesterday:['2026-12-31','2026-12-31'],thisWeek:['2026-12-27','2027-01-02'],lastWeek:['2026-12-20','2026-12-26'],thisMonth:['2027-01-01','2027-01-31'],lastMonth:['2026-12-01','2026-12-31'],recent3:['2026-10-01','2027-01-01'],recent6:['2026-07-01','2027-01-01'],thisYear:['2027-01-01','2027-12-31'],lastYear:['2026-01-01','2026-12-31']}],
 ['2024-03-01',{today:['2024-03-01','2024-03-01'],yesterday:['2024-02-29','2024-02-29'],thisWeek:['2024-02-25','2024-03-02'],lastWeek:['2024-02-18','2024-02-24'],thisMonth:['2024-03-01','2024-03-31'],lastMonth:['2024-02-01','2024-02-29'],recent3:['2023-12-01','2024-03-01'],recent6:['2023-09-01','2024-03-01'],thisYear:['2024-01-01','2024-12-31'],lastYear:['2023-01-01','2023-12-31']}],
];
function allNodes(tree,predicate,out=[]){if(Array.isArray(tree)){for(const item of tree)allNodes(item,predicate,out);}else if(tree&&typeof tree==='object'){if(predicate(tree))out.push(tree);allNodes(tree.props?.children,predicate,out);}return out;}
let matrixCount=0;
for(const [today,expected] of fixtures){
 mock.timers.setTime(Date.parse(today+'T04:00:00Z'));
 const thisYear=Number(today.slice(0,4));
 for(const source of [
  {earliest:'2020-03-01',props:{},min:2020},
  {earliest:null,props:{},min:thisYear-2},
  {earliest:'2020-03-01',props:{records:[]},min:thisYear-2},
  {earliest:'2020-03-01',props:{records:[{date:'2014-04-01'},{date:'2026-01-01'}]},min:2014},
 ])for(const preset of DATE_FILTER_PRESETS){
  earliestRecordDate=source.earliest;
  filter={mode:'month',year:thisYear,month:12,day:13,customStart:'2020-01-02',customEnd:'2020-02-03'};
  const run=harness(DateFilterPicker);
  let tree=run(source.props);
  find(tree,e=>e.type?.name==='LineIconButton'&&e.props.icon==='calendar').props.onClick();
  tree=run(source.props);assert.equal(find(tree,e=>e.props?.title==='選擇日期範圍').props.open,true);
  const option=find(tree,e=>e.type==='button'&&e.key===preset.key);assert.ok(option,preset.label);option.props.onClick();
  const actual=dateFilterRange(filter),dates=expected[preset.key]??(preset.key==='custom'?['2020-01-02','2020-02-03']:null);
  assert.deepEqual(actual,dates?{start:dates[0],end:dates[1]}:null,preset.label+'日期範圍 '+today);
  const before={...filter};
  tree=run(source.props);byName(tree,'PeriodNav').props.onLabelClick();tree=run(source.props);
  const modal=find(tree,e=>e.type===DatePickerModal||e.type===DateRangePickerModal);assert.ok(modal,preset.label+'可重開');
  if(modal.type===DatePickerModal)assert.equal(modal.props.purpose,'filter');
  const renderModal=harness(modal.type);let content=renderModal(modal.props);
  if(!byName(content,'YearGrid')){const header=byName(content,'CalendarHeader')||byName(content,'MonthGrid');assert.ok(header);header.props.onSelectYear();content=renderModal(modal.props);}
  let years=byName(content,'YearGrid');assert.equal(years.props.minYear,source.min,preset.label+'最早年份');assert.equal(years.props.maxYear,thisYear+2,preset.label+'最晚年份');
  const renderedYears=YearGrid(years.props),numbers=allNodes(renderedYears,e=>e.type==='button').map(e=>e.props.children);
  assert.equal(numbers[0],source.min);assert.equal(numbers.at(-1),thisYear+2);assert.equal(numbers.length,thisYear+3-source.min);
  assert.equal(allNodes(renderedYears,e=>e.type==='input').length,0,'維持年份選擇，不出現輸入');
  years.props.onSelect(thisYear);content=renderModal(modal.props);
  const back=byName(content,'CalendarHeader')||byName(content,'MonthGrid');if(back){back.props.onSelectYear();content=renderModal(modal.props);years=byName(content,'YearGrid');assert.equal(years.props.minYear,source.min);assert.equal(years.props.maxYear,thisYear+2);}
  modal.props.onClose();assert.deepEqual(filter,before,'取消不改期間');
  byName(run(source.props),'PeriodNav').props.onLabelClick();const reopened=find(run(source.props),e=>e.type===DatePickerModal||e.type===DateRangePickerModal);assert.ok(reopened);
  if(reopened.type===DateRangePickerModal){reopened.props.onSave('2025-04-01','2025-04-20');assert.equal(filter.mode,'custom');assert.deepEqual(dateFilterRange(filter),{start:'2025-04-01',end:'2025-04-20'});}
  else if(reopened.props.granularity==='year'){reopened.props.onSave('2025');assert.equal(filter.year,2025);assert.equal(filter.mode,'year');}
  else if(reopened.props.granularity==='month'){reopened.props.onSave('2025-04');assert.equal(filter.year,2025);assert.equal(filter.month,4);assert.equal(filter.mode,'month');}
  else{reopened.props.onSave('2025-04-20');assert.equal(filter.year,2025);assert.equal(filter.day,20);assert.equal(filter.mode,before.mode);}
  matrixCount++;
 }
}
mock.timers.setTime(Date.parse('2026-12-13T04:00:00Z'));
let entryCount=0;
for(const first of ['2020-03-01',null])for(const granularity of ['day','month','year']){
 earliestRecordDate=first;
 const run=harness(DateField),props={value:granularity==='day'?'2024-02-29':granularity==='month'?'2026-12':'2026',granularity,onChange:v=>value=v};
 byName(run(props),'SelectField').props.onClick();const modal=byName(run(props),'DatePickerModal');assert.equal(modal.props.purpose,'entry');
 const runModal=harness(DatePickerModal);let tree=runModal(modal.props);
 if(!byName(tree,'YearGrid'))(byName(tree,'CalendarHeader')||byName(tree,'MonthGrid')).props.onSelectYear();
 const years=byName(runModal(modal.props),'YearGrid');assert.equal(years.props.minYear,2000);assert.equal(years.props.maxYear,2028);
 const yearTree=YearGrid(years.props);assert.equal(allNodes(yearTree,e=>e.type==='input').length,0);assert.ok(allNodes(yearTree,e=>e.type==='button').some(e=>e.props.children===2014));
 years.props.onSelect(2014);tree=runModal(modal.props);tree.props.footer.props.onConfirm();
 assert.equal(value,granularity==='day'?'2014-02-28':granularity==='month'?'2014-12':'2014');entryCount++;
}
hasDateContext=false;
const standalone=harness(DatePickerModal),standProps={open:true,purpose:'filter',initial:'2026-12-13',onClose(){},onSave(){}};
byName(standalone(standProps),'CalendarHeader').props.onSelectYear();assert.equal(byName(standalone(standProps),'YearGrid').props.minYear,2024);
hasDateContext=true;earliestRecordDate=null;
for(const [purpose,min] of [['entry',2000],['filter',2024]]){
 const run=harness(DatePickerModal),props={open:true,purpose,initial:`${min}-01-01`,onClose(){},onSave(){}};
 let header=byName(run(props),'CalendarHeader');assert.equal(header.props.prevDisabled,true);header.props.onPrev();assert.equal(byName(run(props),'CalendarHeader').props.year,min);
 const upper=harness(DatePickerModal),upperProps={...props,initial:'2028-12-01'};header=byName(upper(upperProps),'CalendarHeader');assert.equal(header.props.nextDisabled,true);header.props.onNext();assert.equal(byName(upper(upperProps),'CalendarHeader').props.year,2028);
}
const rangeEdge=harness(DateRangePickerModal),edgeProps={open:true,initialStart:'2024-01-01',initialEnd:'2024-01-10',onClose(){},onSave(){}};
assert.equal(byName(rangeEdge(edgeProps),'CalendarHeader').props.prevDisabled,true);
assert.deepEqual(recordYearBounds(null,'2026-12-13'),{minYear:2024,maxYear:2028});assert.deepEqual(recordYearBounds('2014-01-01','2026-12-13'),{minYear:2014,maxYear:2028});
assert.deepEqual(datePickerYearBounds('entry',null,'2026-12-13'),{minYear:2000,maxYear:2028});
mock.timers.reset();
console.log(`PASS: 全部12項（${DATE_FILTER_PRESETS.map(p=>p.label).join('、')}），${matrixCount}組期間/年份/取消/重開/儲存矩陣；${entryCount}組新增編輯2000起與2014補登；單日/範圍前後邊界、跨年、閏年與無Provider回退`);



// 新增／編輯的年份首次掛載捲至底部；查詢清單維持原本位置。
const entryYearTree=YearGrid({year:2026,onSelect(){},minYear:2000,maxYear:2028,scrollToBottom:true});
const scrollContainer=find(entryYearTree,e=>e.props?.className==='max-h-[320px] overflow-y-auto');
const scrollNode={scrollTop:0,scrollHeight:700,clientHeight:320};
scrollContainer.props.ref(scrollNode);
assert.equal(scrollNode.scrollTop,700);
scrollContainer.props.ref(null);
const queryYearTree=YearGrid({year:2026,onSelect(){},minYear:2020,maxYear:2028});
assert.equal(find(queryYearTree,e=>e.props?.className==='max-h-[320px] overflow-y-auto').props.ref,undefined);
for(const purpose of ['entry','filter']) {
 const renderYear=harness(DatePickerModal);
 const tree=renderYear({open:true,granularity:'year',purpose,initial:'2026',onClose(){},onSave(){}});
 assert.equal(byName(tree,'YearGrid').props.scrollToBottom,purpose==='entry');
}
console.log('PASS 新增／編輯年份清單開啟捲至底部，查詢年份不自動捲動');

mock.restoreAll();console.log('PASS: 同年度重開、年度儲存/取消、近3/6月前後切換/月底/起訖編輯、全部改年月/取消、月份重開及共用年份選擇器');
