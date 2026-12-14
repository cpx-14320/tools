import fs from "node:fs";
import path from "node:path";
import { scanTransitSpecification } from "./transit-spec-inventory.mjs";
import { renderTransitSpecification, type TransitSpecification } from "../lib/transit/specification-html";
const root = process.cwd();
const editorial = JSON.parse(fs.readFileSync(path.join(root,"scripts/transit-spec-content.json"),"utf8"));
const raw = scanTransitSpecification(root);
const notes: Record<string,string>={"transit.frequentTrips":"不可重建的個人常用行程，依userId／mode／groupId隔離","transit.tripGroups":"個人車種分類；groupId由_id轉字串使用","transit.memos":"個人備忘與提醒時間","transit.heroBanners":"個人首頁主視覺圖文","transit.weekendTrips":"個人首頁橫幅圖文","transit.tdxCache":"TDX來源回應快取，expiresAt有TTL宣告","transit.busRoutes":"公車壓縮路線快取，可從來源重建",users:"工具包共用登入帳號，未輸出真實資料",sessions:"共用session，只列型別不輸出token"};
for (const schema of raw.schemas) {
 schema.label=schema.name;schema.note=notes[schema.name]??"靜態發現的集合，請依來源核對";
 const known=new Set(schema.fields.map((f:{name:string})=>f.name));
 for(const field of schema.fields){field.description=field.description?.replace(/\s+/g," ").trim()||"依型別與來源使用，未自行推定預設值";if(field.resolvedType?.length>200)delete field.resolvedType;}
 for(const write of schema.observedWrites){if(write.operation==="$unset"||write.name.includes(".")||known.has(write.name))continue;schema.fields.push({...write,optional:true,description:"已找到實際寫入；存在條件依來源，不等同MongoDB schema保證",origin:"write"});known.add(write.name);}
}
const summaries:Record<string,string>={"frequent-trips":"常用行程列出及依分類整批同步","trip-groups":"車種分類新增、改名、排序及連帶刪除行程","memos":"個人備忘整批同步","hero-banners":"個人首頁主視覺整批同步","weekend-trips":"個人橫幅整批同步","tra/stations":"台鐵站點目錄","tra/od-timetable":"台鐵起訖時刻表","thsr/timetable":"高鐵時刻表","metro/trip":"捷運起訖路徑／轉乘","weather/forecast":"天氣預報","ubike/stations":"YouBike站點與可用資料","ubike/nearby":"附近YouBike","bus/routes":"公車路線查詢","bus/named-routes":"公車路線名稱查詢","bus/route-stops":"公車路線站序","bus/stops":"站牌查詢","bus/stop-routes":"站牌所屬路線與到站","bus/nearby-stops":"附近站牌"};
const apis=raw.apis.map(api=>({...api,auth:api.auth==="需人工核對"?"未直接找到requireTool／getSessionUser守衛；不可由頁面權限推定API權限":api.auth,summary:summaries[api.route.replace("/api/transit/","")]??"查詢用途依來源route核對"}));
const selected=new Set(["FrequentTripDTO","FrequentTripInput","TripGroupDTO","MemoDTO","MemoInput","WeekendTripDTO","HeroBannerDTO","BusEtaStatus","BusEtaInfo","NearbyBusStop"]);
const data:TransitSpecification={...raw,...editorial,apis,date:new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Taipei"}).format(new Date()),sourceBase:`https://github.com/cpx-14320/tools/blob/${raw.sourceCommit}/`,types:raw.types.filter((t:{name:string})=>selected.has(t.name))};
for(const chapter of data.chapters)for(const block of chapter.blocks)for(const source of block.sources??[])if(!fs.existsSync(path.join(root,source)))throw new Error("找不到來源："+source);
for(const flow of data.flows){const ids=new Set(flow.nodes.map(n=>n.id));for(const edge of flow.edges)if(!ids.has(edge.from)||!ids.has(edge.to))throw new Error("流程節點錯誤："+flow.id);}
const directory=path.join(root,"docs/transit");fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(path.join(directory,"specification-data.json"),JSON.stringify(data,null,2)+"\n");
fs.writeFileSync(path.join(directory,"搭乘車開發規格書.html"),renderTransitSpecification(data));
console.log(JSON.stringify({collections:data.schemas.length,fields:data.schemas.reduce((n,s)=>n+s.fields.length,0),flows:data.flows.length,apis:data.apis.length,pages:data.pages.length}));
