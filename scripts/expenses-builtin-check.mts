import assert from "node:assert/strict";
import { PRESET_EXPENSE_CATEGORIES, PRESET_INCOME_CATEGORIES } from "../lib/expenses/presets";
import { mockParse } from "../lib/expenses/ai-mock";
import type { CategoryDTO } from "../lib/expenses/categories";
const categories: CategoryDTO[] = [];
for (const [kind, seeds] of [["支出", PRESET_EXPENSE_CATEGORIES], ["收入", PRESET_INCOME_CATEGORIES]] as const) {
  for (const seed of seeds) {
    const id = `${kind}-${seed.name}`;
    categories.push({ id, name: seed.name, icon: seed.icon, color: seed.color, kind });
    for (const name of seed.children ?? []) categories.push({id:`${id}-${name}`,name,icon:seed.icon,color:seed.color,kind,parentId:id});
  }
}
let count=0;
function check(text:string, name:string|null, amount:number, kind="支出") {
  const result=mockParse(text,categories,"2026-12-09");assert.equal(result.length,1,text);assert.equal(result[0].amount,amount,text);
  const category=categories.find(c=>c.id===result[0].categoryId);assert.equal(category?.name??null,name,text);if(category)assert.equal(category.kind,kind,text);count++;
}
check("一沐日 65","手搖飲",65);
check("鶴茶樓70","手搖飲",70);
check("７－１１ 午餐便當 １２０","午餐",120);
check("50嵐 奶茶65","手搖飲",65);
check("星巴克拿鐵 135.50","咖啡",135.5);
check("全聯買衛生紙199","日用品",199);
check("家樂福食材500","食材",500);
check("全聯300",null,300);
check("LINE Pay 買洗面乳299","美妝保養",299);
check("LINE Pay300",null,300);
check("Uber Eats 午餐250","午餐",250);
check("Uber 250","計程車",250);
check("北捷35","捷運",35);
check("俥亭80","停車費",80);
check("Disney+ 270","數位服務",270);
check("Apple Music165","音樂",165);
check("ChatGPT訂閱690","服務訂閱",690);
check("PlayStation Plus 1980","遊戲",1980);
check("退款午餐120",null,120);
check("轉帳薪水1000",null,1000);
check("信用卡還款5000",null,5000);
check("薪資55688","月薪",55688,"收入");
check("薪水711","月薪",711,"收入");
check("薪資 42,000","月薪",42000,"收入");
check("退稅入帳3000","其他",3000,"收入");
check("端午禮金2000","端午禮金",2000,"收入");
check("禮金3600",null,3600);
check("自來水帳單300","水費",300);
check("生日禮金2000","生日禮金",2000,"收入");
check("支付員工薪資5000",null,5000);
check("咖啡2杯150","咖啡",150);
check("iPhone 15 手機30000","3C電器",30000);
for(const text of ["7-11","50嵐","iPhone 15","咖啡2杯","幫我分成3筆支出"]) {assert.equal(mockParse(text,categories,"2026-12-09").length,0,text);count++;}
const dated=mockParse("2026/12/01 早餐50",categories,"2026-12-09");assert.equal(dated[0].date,"2026-12-01");assert.equal(dated[0].amount,50);count++;
const multi=mockParse("早餐50，午餐120，咖啡75",categories,"2026-12-09");assert.deepEqual(multi.map(i=>i.amount),[50,120,75]);count++;
const custom=categories.filter(c=>c.name!=="咖啡");assert.equal(mockParse("咖啡80",custom,"2026-12-09")[0].categoryId,null);count++;
console.log(`內建解析檢查通過：${count} 組；不連網、不使用API Key`);
