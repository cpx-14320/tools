import fs from "node:fs";
import path from "node:path";
import { scanFreshwiseSpecification } from "./freshwise-spec-inventory.mjs";
import { renderFreshwiseSpecification, type FreshwiseSpecification } from "../lib/freshwise/specification-html";
const root = process.cwd();
const editorial = JSON.parse(fs.readFileSync(path.join(root,"scripts/freshwise-spec-content.json"),"utf8"));
const raw = scanFreshwiseSpecification(root);
const notes: Record<string,string> = {
 "freshwise.userData":"不可重建的帳號偏好與菜籃；_id為帳號ID字串",
 "freshwise.companions":"不可重建的夥伴進度；revision條件更新",
 "freshwise.snapshots":"可重建的每日場所／市場代表價快照",
 "freshwise.series":"可重建但可能耗時的品項歷史與統計",
 "freshwise.traced":"有標章與一般的行情比較快照",
 "freshwise.sourceCache":"原始來源回應快取；TTL以索引宣告為準",
 "freshwise.syncMarkers":"歷史已同步範圍標記",
 users:"工具包共用帳號，不輸出真實帳號或密碼值",
 sessions:"工具包共用登入session，只列欄位，不輸出token值",
};
for (const schema of raw.schemas) {
 schema.label=schema.name;schema.note=notes[schema.name]??"靜態發現的集合，請依來源核對";
 const known=new Set(schema.fields.map((f:{name:string})=>f.name));
 for(const field of schema.fields){field.description=field.description?.replace(/\s+/g," ").trim()||"依型別與來源使用，未自行推定預設值";if(field.resolvedType?.length>200)delete field.resolvedType;}
 for(const write of schema.observedWrites){if(write.operation==="$unset"||write.name.includes(".")||known.has(write.name))continue;schema.fields.push({...write,optional:true,description:"已找到實際寫入；存在條件依來源，不等同MongoDB schema保證",origin:"write"});known.add(write.name);}
}
const apis=raw.apis.map(api=>({...api,summary:api.route.endsWith("user-data")?"帳號偏好與菜籃讀取、正規化儲存與清除":"夥伴讀取、事件、照顧、領獎、外觀、搬家、序號與重設"}));
const selected = new Set(["FreshwisePrefs","BasketState","BasketGroup","BasketEntry","CompanionState","CompanionEvent","CompanionAction","PriceQuote","PriceSource","SnapshotEntry","SeriesStats"]);
const data:FreshwiseSpecification={...raw,...editorial,apis,date:new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Taipei"}).format(new Date()),sourceBase:`https://github.com/cpx-14320/tools/blob/${raw.sourceCommit}/`,types:raw.types.filter((t:{name:string})=>selected.has(t.name))};
for(const chapter of data.chapters)for(const block of chapter.blocks)for(const source of block.sources??[])if(!fs.existsSync(path.join(root,source)))throw new Error("找不到來源："+source);
for(const flow of data.flows){const ids=new Set(flow.nodes.map(n=>n.id));for(const edge of flow.edges)if(!ids.has(edge.from)||!ids.has(edge.to))throw new Error("流程節點錯誤："+flow.id);}
const directory=path.join(root,"docs/freshwise");fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(path.join(directory,"specification-data.json"),JSON.stringify(data,null,2)+"\n");
fs.writeFileSync(path.join(directory,"菜鳥買菜記開發規格書.html"),renderFreshwiseSpecification(data));
console.log(JSON.stringify({collections:data.schemas.length,fields:data.schemas.reduce((n,s)=>n+s.fields.length,0),flows:data.flows.length,apis:data.apis.length,pages:data.pages.length}));
