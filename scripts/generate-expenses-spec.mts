import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { scanExpensesSpecification } from "./expenses-spec-inventory.mjs";
import { renderExpenseSpecification, type ExpenseSpecification } from "../lib/expenses/specification-html";

const root = process.cwd();
const require = createRequire(import.meta.url);
interface Evidence { name: string; operation: string; type: string; file: string; line: number }
type RawInventory = Omit<ExpenseSpecification, "schemas"> & { schemas: (ExpenseSpecification["schemas"][number] & { observedWrites: Evidence[]; sources: { file: string; line: number }[] })[] };
const editorial = require("./expenses-spec-content.cjs") as Pick<ExpenseSpecification, "chapters" | "glossary" | "relations"> & { flows: { id: string; title: string; caption: string; sources: string[]; nodes: (string | number)[][]; edges: string[][] }[] };
const raw = scanExpensesSpecification(root) as RawInventory;
const directory = path.join(root, "docs/expenses");
const descriptions: Record<string, string> = {
  _id: "MongoDB文件主鍵；對外DTO通常轉為字串id，不當成帳戶名稱",
  userId: "帳務集合為目前帳本作用域ID；養成為真實登入ownerId，詳見集合備註",
  name: "使用者可見名稱；同名判斷依對應業務函式，不以所有集合共用規則推定",
  createdAt: "文件建立時間（BSON Date）",
  date: "發生日期字串YYYY-MM-DD；不是BSON Date",
  note: "使用者輸入的備註，非必填",
  icon: "分類／帳戶類型／目標的圖示識別或素材路徑",
  categoryId: "所屬分類的ObjectId；固定轉帳規則可不存此欄",
  accountId: "關聯帳戶；收支可不指定，目標有值代表綁定餘額模式",
  openingBalance: "帳戶期初餘額／欠款，以帳戶類型決定後續收支方向",
  openingBalanceDate: "期初金額開始計算日期；未指定的舊帳戶沿用原算法",
  accountTypeId: "帳戶類型ObjectId，決定asset／liability；不是父帳戶ID",
  parentId: "主分類為null，子項目指向主分類ObjectId",
  budgetAmount: "舊預算欄位；沒有新budgets規則時由withLegacyCategoryBudgets作相容，不代表現行每月直接覆寫分類",
  defaultAccountId: "主分類預設帳戶；新增收支時帶入，仍可自行更改或不指定",
  isPreset: "系統預設主檔標記；個人清除全部時保留，並修復期初金額與連結",
  isFee: "系統手續費分類標記，與目前預設銀行帳戶同步",
  isUncategorized: "被刪分類紀錄重新歸類時使用的系統未分類標記",
  effectiveFrom: "生效月份YYYY-MM；查詢時取不晚於指定月的最新規則",
  targetAmount: "存錢目標總金額",
  currentAmount: "手動目標儲存累積金額；綁帳戶時DTO由帳戶餘額替換，舊手動值仍保留",
  startDate: "起始日期；固定規則決定期程，目標則僅供顯示",
  targetDate: "目標期限，可不填；用於估算所需存款",
  sourceRuleId: "由固定規則確認入帳的來源ID；與日期形成部分唯一索引",
  sourceTransferId: "轉帳手續費的母轉帳ID，供同步更新／刪除費用交易",
  fromAccountId: "轉出帳戶ObjectId，不得與轉入相同",
  toAccountId: "轉入帳戶ObjectId，不得與轉出相同",
  fee: "轉帳手續費；另形成一筆扣轉出帳戶的支出，不混進轉帳金額",
  breakdown: "交易內嵌加項／扣項陣列，結構見BreakdownItem；伺服器以其計算amount",
  demoSource: "system／user／legacy-unclassified：系統範例、自行新增或未知舊來源；部分user為讀取時推導",
  demoAppliedDates: "系統範例上次套用的日期欄位值，由日期同步動態寫入，不在所有Doc介面宣告",
  order: "同層排序值；新增取目前最大值＋1，刪除不重編，排序才整層重寫",
  aiEnabled: "是否顯示快速記帳入口；未設或undefined視為開啟，不是API Key",
  inputText: "解析原始全文／發票識別文字，保留供重跑與去重；本規格不包含實際內容",
  inputSummary: "解析批次摘要，供列表呈現",
  model: "此次解析的模型／內建解析識別字串；不是對外模型可用性保證",
  parser: "builtin／openai；近期草稿依模式隔離，舊資料可沒有此欄",
  items: "批次內嵌AiDraftItemDTO陣列；pending／committed／skipped逐筆狀態",
  confirmedDates: "固定收支已確認後刪除的期別日期；永久刪除仍保留，避免重新列入待確認",
  claimedKeys: "已領簽到、孵化等鍵值，避免重複領取；帳務／預算操作不新增獎勵",
  coins: "帳號共用星星幣餘額；原子條件更新避免重複扣款",
  xp: "累積經驗，等級由levelFromXp推算，不另存level欄位",
  foodCounts: "食物ID→庫存數量；購買增加，餵食消耗並增加經驗",
  outfitId: "目前裝備的服裝ID，與已擁有及解鎖等級分開判斷",
  ownedOutfitIds: "已購買／擁有的服裝ID；免費等級服裝可能由ownedList讀取時衍生",
  backgroundId: "目前背景ID；舊資料沒有時補預設",
  ownedBackgroundIds: "已擁有背景ID；與目前背景分開",
  ownedStateIds: "歷史或保留的狀態物品資料；不代表商店目前開放狀態商品",
  activeStateIds: "背包中啟用的角色狀態，可複選",
  entries: "一次刪除動作所含原集合及BSON文件快照陣列，不是單純ID清單",
  reassigned: "刪分類時被改掛未分類的收支／規則參照，用於還原分類連動",
  deletedAt: "移入最近刪除的時間；沒有宣告自動到期TTL",
  original: "系統範例原稿，保存原BSON欄位及同一_id，不放真實使用者內容到本規格",
  collection: "原稿／刪除快照所對應的集合名稱",
  anchorMonth: "範例原稿基準月份YYYY-MM；日期平移以此計算月差",
  appliedDates: "原稿側保存的日期欄位值，與文件demoAppliedDates配合判斷同步",
  pinnedDates: "被手動更改／清空的系統日期欄位名稱，恢復原稿才解除釘選",
  fingerprint: "操作方法、路徑、query與body的SHA-256；同操作編號需同內容",
  response: "成功請求的HTTP狀態與JSON回應，用於相同操作重播",
  expiresAt: "到期時間；TTL是否存在請對照索引表，不對所有集合一概而論",
  passwordHash: "bcrypt密碼雜湊，不儲存明碼；本文件只列欄位，不包含雜湊值",
  username: "登入帳號，users有unique索引宣告",
  tools: "可使用的工具ID清單，須包含expenses才可進記帳本",
  isAdmin: "後台管理權限；不自動取得全部工具使用權",
  lastLoginAt: "每次建立登入session時更新的最後登入時間",
};
const collectionNotes: Record<string, [string, string]> = {
  "expenses.accounts": ["帳戶", "每筆隸屬一種accountType；沒有帳戶parentId。餘額為計算值，不是持續覆寫的balance欄位。"],
  "expenses.accountTypes": ["帳戶類型", "asset／liability與圖示、排序；不是持倉或幣別模型。"],
  "expenses.categories": ["收支分類", "kind決定收支方向；主分類parentId=null；系統手續費／未分類有保護與連動。"],
  "expenses.transactions": ["正式收支", "amount一般為正數、方向由分類kind決定；拆項以實際淨額驗證。accountId選填，不等於收支可省略分類。"],
  "expenses.transfers": ["帳戶轉帳", "兩帳戶間搬錢，不直接列入收入／支出；fee另記transactions。"],
  "expenses.budgets": ["預算生效規則", "以categoryId＋effectiveFrom upsert；amount=0為不編預算，非刪除。未找到對應unique索引宣告，不把業務upsert稱為DB唯一約束。"],
  "expenses.goals": ["存錢目標", "手動或綁帳戶計算；綁定帳戶時DTO的currentAmount為衍生值。"],
  "expenses.recurringRules": ["固定收支規則", "到期期數由純函式算出；確認／略過前不另建每一期collection。transfer與categoryId依規則種類擇用。"],
  "expenses.aiDrafts": ["解析草稿批次", "一批一文件，items內嵌；確認才寫正式收支。原文是帳務資料，規格不列真實值。"],
  "expenses.trash": ["最近刪除快照", "一次刪除動作可含多份文件；新目標、預算、固定規則刪除不走此集合，TrashKind中的相關字面值屬舊版相容。"],
  "expenses.meta": ["初始化與帳本模式", "userId唯一索引宣告。Doc介面尚未列齊動態欄位；owner與範例book各可有meta，不以_id推定owner。"],
  "expenses.settings": ["入口偏好", "只保存aiEnabled等已找到的設定；沒有API Key或已實作osLines欄位。作用域依目前呼叫傳入的bookId。"],
  "expenses.demoBooks": ["範例帳本對照", "現行固定bookId接入舊當月／最新範例；沒有獨立Doc介面，欄位以已查到upsert為證。month是建立／接入月份，不是每月重建指令。"],
  "expenses.demoTemplates": ["系統範例原稿", "_id沿用原文件ID；保存原稿與日期釘選，恢復時維持同ID。"],
  "expenses.pet": ["帳號共用養成", "userId與首次_id均為真實owner；Lv.1由0xp推算。切換帳本不改這份進度，角色實際裝備／擁有狀態有讀取衍生值。"],
  "expenses.mutationRequests": ["POST防重複收據", "_id為owner／book作用域加操作編號。成功收據24小時TTL；pending／unknown未自動重做。"],
  users: ["共用登入帳號", "此集合供工具包共用，不是記帳本專屬；只列UserDoc欄位，不輸出憑證與管理者推薦碼。"],
  sessions: ["共用登入session", "隨機token作_id，userId指真實帳號；cookie為httpOnly，expiresAt有TTL宣告。"],
};
const apiSummary: Record<string, string> = {
  "account-types":"列出／建立／編輯／刪除帳戶類型；仍有帳戶使用時阻止刪除。",
  "account-types/order":"儲存同類型群組的排序。",
  accounts:"帳戶CRUD；開始計算日期、期初金額及刪除前使用情形。",
  "ai/drafts":"列出、編輯、確認／捨棄／刪除草稿批次；入帳需合法分類與帳戶。",
  "ai/parse":"文字、BYOK或發票結構化解析；先產生／重用草稿，不直接入帳。",
  "ai/settings":"更新目前帳本的快速記帳入口偏好，不是儲存API Key。",
  "book-source":"以真實owner驗證後切換personal／demo，不複製帳務資料。",
  budgets:"依分類及生效月份upsert預算；刪除為永久移除該次設定。",
  categories:"分類CRUD、子項目與預設帳戶；系統分類保護及刪除連動。",
  "categories/order":"儲存同層分類排序；不改其他層級排序。",
  "demo-notice":"記錄不再提醒，與清除範例／個人帳本資料分開。",
  goals:"存錢目標CRUD與手動累積操作；刪除不新增垃圾桶還原性。",
  pet:"養成讀取、簽到、兌換、購買、餵食與裝備；作用域改用真實owner。",
  "recurring-rules":"固定收支／轉帳規則CRUD；刪除不動已入帳的獨立快照。",
  "recurring-rules/pending":"列到期待確認；確認或略過選定期數，回傳更新清單。",
  reset:"個人records／all、範例demo-added／demo-restore；檢查expectedBook及可選養成範圍。",
  transactions:"收支CRUD；明細淨額與必要欄位以API及業務函式驗證。",
  "transactions/bulk":"批次修改既有收支的帳戶／分類；不是批次新增路由。",
  "transactions/import":"匯入CSV整理好的收支陣列，驗證、去重後寫入。",
  transfers:"轉帳CRUD與手續費同步；來源、目標帳戶必須不同。",
  trash:"最近刪除查詢、還原預覽、還原、永久刪除與清空。",
};
function ref(file: string, term: string) { const lines=fs.readFileSync(path.join(root,file),'utf8').split('\n');return {file,line:Math.max(1,lines.findIndex(line=>line.includes(term))+1)}; }
for (const schema of raw.schemas) {
  [schema.label,schema.note]=collectionNotes[schema.name] ?? [schema.name,"靜態擷取，需依來源核對作用域與驗證"];
  schema.fields.forEach(field=>{if(field.resolvedType && (field.resolvedType.length>200 || field.resolvedType.includes('import(')))delete field.resolvedType;field.description=descriptions[field.name] ?? (field.description.replace(/\s+/g,' ').trim() || '依欄位型別及對應業務函式使用；未另推定預設值');});
  const declared = new Set(schema.fields.map(field=>field.name));
  for (const write of schema.observedWrites) {
    if(write.operation==='$unset'||write.name.includes('.')||declared.has(write.name))continue;
    schema.fields.push({...write,description:descriptions[write.name]||'實際寫入已找到；未在該集合的Doc介面宣告，存在條件以來源分支為準',origin:'write',optional:true});declared.add(write.name);
  }
  if (['expenses.categories','expenses.accountTypes','expenses.accounts','expenses.transactions','expenses.transfers','expenses.budgets','expenses.goals'].includes(schema.name) && !declared.has('demoSource')) schema.fields.push({name:'demoSource',type:'"system" | "user" | "legacy-unclassified"',optional:true,description:descriptions.demoSource,origin:'demo',...ref('lib/expenses/demo-data.server.ts','const system: Document[]')});
  if (['expenses.accounts','expenses.transactions','expenses.transfers','expenses.budgets','expenses.goals'].includes(schema.name))schema.fields.push({name:'demoAppliedDates',type:'Record<string, string>',optional:true,description:descriptions.demoAppliedDates,origin:'demo',...ref('lib/expenses/demo-data.server.ts','demoAppliedDates.')});
  if(schema.name==='expenses.meta')schema.fields.push({name:'personalBookStartedAt',type:'Date',optional:true,description:'首次切換個人帳本時記錄，之後清空資料仍視為已開始使用',origin:'write',...ref('app/api/expenses/book-source/route.ts','personalBookStartedAt')});
  if(schema.name==='expenses.demoBooks')schema.fields.unshift({name:'_id',type:'ObjectId',optional:false,description:'upsert查詢中的固定bookId，對應meta.demoBookId',origin:'write',...ref('lib/expenses/book-source.server.ts','collection("expenses.demoBooks").updateOne')});
}
raw.apis.forEach(api=>{api.summary=apiSummary[api.route.replace('/api/expenses/','')]||'未補人工解說，請核對來源';api.methods.sort((a,b)=>['GET','POST','PUT','PATCH','DELETE'].indexOf(a.method)-['GET','POST','PUT','PATCH','DELETE'].indexOf(b.method));});
const selectedTypes = new Set(['CategoryKind','CategoryColor','AccountKind','BreakdownKind','BreakdownItem','AiDraftSource','AiDraftStatus','AiDraftItemState','AiDraftItemDTO','RecurringTransferDoc','TrashKind','DatePickerPurpose']);
const specification: ExpenseSpecification = {
  ...raw,...editorial,
  date: process.argv.includes('--date') ? process.argv[process.argv.indexOf('--date')+1] : new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date()),
  sourceBase:`https://github.com/cpx-14320/tools/blob/${raw.sourceCommit}/`,
  types:raw.types.filter(type=>selectedTypes.has(type.name)),
  flows:editorial.flows.map(flow=>({...flow,nodes:flow.nodes.map(([id,col,row,title,body,kind])=>({id:String(id),col:Number(col),row:Number(row),title:String(title),body:String(body),kind:String(kind||'action')})),edges:flow.edges.map(([from,to,label])=>({from,to,label:label||''}))})),
};
for(const chapter of specification.chapters)for(const block of chapter.blocks)for(const source of block.sources??[])if(!fs.existsSync(path.join(root,source)))throw new Error(`找不到規格引用來源：${source}`);
for(const flow of specification.flows){const ids=new Set(flow.nodes.map(node=>node.id));for(const edge of flow.edges)if(!ids.has(edge.from)||!ids.has(edge.to))throw new Error('流程圖節點不存在：'+flow.id);}
fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(path.join(directory,'specification-data.json'),JSON.stringify(specification,null,2)+'\n');
fs.writeFileSync(path.join(directory,'記帳本開發規格書.html'),renderExpenseSpecification(specification));
console.log(JSON.stringify({collections:specification.schemas.length,fields:specification.schemas.reduce((sum,schema)=>sum+schema.fields.length,0),apiPaths:specification.apis.length,flows:specification.flows.length,sourceCommit:specification.sourceCommit,html:'docs/expenses/記帳本開發規格書.html'}));
