"use client";

import { FieldLabel } from "@/components/expenses/field-label";
import { FilterSummary } from "@/components/expenses/filter-summary";

import { ColorUsage } from "./color-usage";
import { Suspense, useState, type ReactNode } from "react";
import Link from "next/link";
import { DashedActionButton } from "@/components/expenses/dashed-action-button";
import { Button, ButtonLink, ChoiceChip, OptionChip, SegmentedControl, Switch } from "@/components/expenses/button";
import { Card, CardBody } from "@/components/expenses/card";
import { NotebookHeader, NotebookHeading, NotebookSection, NotebookSheet } from "@/components/expenses/notebook";
import { PageHeader } from "@/components/expenses/page-header";
import { EmptyListCard, ListCard, ListItem, ListRow, ListExpandIcon } from "@/components/expenses/list-row";
import { ListProgressRow } from "@/components/expenses/list-progress-row";
import { KpiCard } from "@/components/expenses/kpi-card";
import { IconAvatar } from "@/components/expenses/icon-avatar";
import { LineIconButton } from "@/components/expenses/line-icon-button";
import { SelectionBar, SelectionDot, SelectionToggle } from "@/components/expenses/selection-bar";
import { SelectField } from "@/components/expenses/select-field";
import { ConfirmModal } from "@/components/expenses/confirm-modal";
import { ComparePicker } from "@/components/expenses/compare-picker";
import { DateField } from "@/components/expenses/date-field";
import { DateFilterPicker, MonthFilterPicker } from "@/components/expenses/date-filter-picker";
import { DateFilterProvider } from "@/components/expenses/date-filter-context";
import type { DateFilter } from "@/lib/expenses/date-filter";
import { Field, Modal, fieldInputClass } from "@/components/expenses/modal";
import { DeltaBadge } from "@/components/expenses/delta-badge";
import { DonutChart, REPORT_DONUT_SIZE, REPORT_DONUT_THICKNESS } from "@/components/expenses/donut-chart";
import { TrendBarChart } from "@/components/expenses/trend-bar-chart";
import { PetSprite } from "@/components/expenses/pet-sprite";
import { ExpensesMobileNav } from "@/components/expenses/expenses-mobile-nav";
import { BusyProvider } from "@/components/expenses/busy";
import { ToastProvider } from "@/components/expenses/toast";
import { text } from "@/components/expenses/theme";
import { auditInfo, pageAudit, componentAudit, spacingAudit, fontAudit, typographyAudit, spacingMigrationAudit, gapAudit, gapScale, cssOverrideAudit } from "./audit-data";

const food = "/expenses/expenses-category-food.png";
const income = "/expenses/side-income.png";
const expense = "/expenses/side-expense.png";
const tabs = [{ value: "pages", label: "各頁對照" }, { value: "library", label: "共用元件" }, { value: "styles", label: "字級、間距與色票" }, { value: "advice", label: "分析建議" }];
const pageNotes: Record<string, { structure: string; note: string }> = {
  home: { structure: "NotebookHeader → NotebookSheet → 分組標題 + Card／ListCard → ListItem → ListProgressRow", note: "與設定共用插畫頁首；摘要、進度列與交易列沿用共用元件。首頁兩欄收支仍由頁面自行排列。" },
  reports: { structure: "PageHeader → SegmentedControl → NotebookSheet → CardBody／ListCard → 圖表／ListProgressRow", note: "切換共用 tabActiveSolid（#8A7CEE）；趨勢標題與日週月年列使用mb-3（12px）；三種長條圖共用可左右滑動且隱藏捲軸的容器。圖表維持p-4，點選明細卡p-4 pb-0。圖表與分類列表應保留不同的內容結構。" },
  assets: { structure: "PageHeader → NotebookSheet → NotebookHeading + ListCard--stacked → ListProgressRow／ListRow", note: "資產名稱與金額分兩列靠右是長文字的刻意差異；負債及其他頁面不應一起被強制改成此排列。" },
  detail: { structure: "PageHeader → SelectField／SegmentedControl → NotebookSheet → NotebookHeading + ListCard → ListItem", note: "與收支明細共用交易內容及操作列；帳戶切換與轉帳篩選屬於帳戶明細的額外能力。" },
  transactions: { structure: "PageHeader → StickyToolbar → SegmentedControl／搜尋／SelectionBar → NotebookSheet → ListCard → ListItem", note: "日期分組與列表外框可共用；篩選摘要目前仍由頁面自己組合，可列為下一步抽取對象。" },
  settings: { structure: "NotebookHeader → NotebookSheet → NotebookSection → ex-notebook-list → ex-notebook-row p-3  + IconAvatar", note: "列表外框和圖示已共用，但功能入口的文字、狀態、箭頭仍是手寫資料列；與 ListRow 的語意相近。" },
  categories: { structure: "PageHeader／StickyToolbar → NotebookSheet → ListCard → ListRow + ex-paper-sublist--detail → compact ListRow", note: "主列 66px、子列 44px；子項目 12px／400 與報表細項共用。預設收合、箭頭獨立展開；排序／選取時全部展開，新增後展開並定位。新增子項目維持卡片外。" },
  budgets: { structure: "PageHeader／StickyToolbar → NotebookSheet → ListCard → ListRow + ex-paper-sublist → compact ListRow（trailing 刪除）", note: "與分類主列骨架相同；月份列的日期、金額與不編預算文字均為text-xs，保留刪除操作。文字按鈕為主按鈕的兄弟，避免巢狀 button。" },
  accountTypes: { structure: "PageHeader（actions）／StickyToolbar → NotebookSheet → NotebookSection → ex-notebook-list → ListRow", note: "排序與選取跟標題同列；主分類與帳戶類型可以沿用同一列的圖示、名稱、附註槽位。" },
  goals: { structure: "PageHeader／StickyToolbar → NotebookSheet → ex-notebook-section → NotebookHeading + ListCard → ListItem → 目標進度內容", note: "分組容器已與固定收支規則一致；卡片內容是目標進度與綁定帳戶，適合保留專屬內容。" },
  recurring: { structure: "PageHeader／StickyToolbar → NotebookSheet → ex-notebook-section → NotebookHeading + Card → 嵌入 ListCard", note: "待確認清單使用 embedded + flush，列內容延伸滿版、無 hover 背景。規則卡與待確認共用標籤到內容的結構。" },
  data: { structure: "PageHeader → SegmentedControl（default）→ NotebookSheet → 資料種類切換 → NotebookSection → CardBody／DateField／原生選單／Button", note: "模式切換使用與報表相同的共用膠囊，位於紙張上方；主要按鈕與彈窗共用 Button；表單欄位共用 fieldInputClass；匯出與匯入是不同操作，不需要強行改成交易資料列。" },
  trash: { structure: "StickyToolbar → PageHeader／SelectionBar → NotebookSheet → 日期分組 → ListCard／ListRow + 還原／永久刪除", note: "清單外觀可共用；危險動作和還原確認保留語意與流程差異。" },
  drafts: { structure: "StickyToolbar → PageHeader／SelectionBar → NotebookSheet → 解析日期分組 → ListCard／ListItem + IconAvatar", note: "與最近刪除共用紙張、日期分組及固定工具列；批次勾選與進入詳情為獨立操作。" },
  draftDetail: { structure: "StickyToolbar → PageHeader／BackLink → NotebookSheet → AiDraftList（記帳日期分組）→ TransactionModal", note: "AiDraftList與快速記帳共用紙張交易列，完整頁面依日期分組；略過與編輯是兄弟按鈕。" },
  pet: { structure: "養成場景 → PetSprite／養成操作 → 專用彈窗", note: "場景與動畫有不同用途，應保留專屬結構；一般按鈕、彈窗底層仍可共用。" },
};

const recommendations = [
  { priority: "優先一", title: "同用途，先統一元件結構", finding: "分類與預算使用 ListCard／ListRow；帳戶類型使用 NotebookSection／ListRow；設定入口則仍手寫 ex-notebook-row p-3  CSS 並不代表共用 JSX。", suggestion: "以 ListCard → ListRow → 圖示／文字／附註／獨立操作為基本骨架，用 compact、description、trailing 表達差異。設定入口若要收斂，先補足狀態與開關槽位。", decision: "建議先選分類、預算、帳戶類型作為基準，再判斷設定入口是否一起收斂。" },
  { priority: "優先一", title: "分組標題與內容間距，統一由同一層控制", finding: "NotebookSection 固定包一層列表；目標、固定收支等頁面改用手寫 section + NotebookHeading，以容納卡片與標題右側操作。", suggestion: "可讓分組元件接收標題操作與任意內容，避免各頁重複 heading wrapper。紙張body使用gap-6（24px），卡片群組的gap-4維持16px；標籤到內容間距另外定義。", decision: "先決定標籤下方距離是否所有用途一致，再抽元件；不要把卡片間距和標籤間距混成一個值。" },
  { priority: "優先二", title: "字級要比較實際結果，也要比較行高與字重", finding: "14px 對應 text-sm，原 CSS 曾搭配 1.5 行高（21px），Tailwind 預設 text-sm 行高為 20px。本輪已移除分類頁覆蓋 .text-xs 為 13px 的CSS規則，字級改由元件class負責。", suggestion: "先整理標題、主列、子列、說明、輔助數字五種文字角色；以共用 class 字串表達固定樣式，移除跨層覆蓋需另行評估。", decision: "已確認13px採text-xs、15px採text-base；360px備用字級分支已移除。相同字級仍須確認其預設行高。" },
  { priority: "優先二", title: "顏色先區分完全相同與只是接近", finding: "--ex-line 是 #D5C7ED，全域 border-line 是 #ECE4FA；--ex-muted 是 #82729E，全域 text-muted 是 #9C94C4。品牌紫與選中紫也不同。", suggestion: "將主要文字、次要說明、淡字、紙底、邊線、hover、active、危險動作各自指定唯一來源。色碼相同可共用本工具 token；接近的顏色先由你判斷是否合併。", decision: "最值得先確認的是其餘邊線與灰紫文字是否合併；品牌紫已依指定改為#9A82C8，勾選 activeSolid維持#6F5ED4，頁籤 tabActiveSolid 為#8A7CEE。" },
  { priority: "優先三", title: "間距能用 Tailwind，但保留有用途的差異", finding: "16px = p-4／gap-4、12px = p-3、6px = p-1.5；本輪43筆間距宣告已搬移或去重；目前紙張內距px-6、列表p-3、緊湊列44px，各自負責不同層級。", suggestion: "一般排版優先 Tailwind；紙張裝飾、剪口、偽元素與響應式變數留在 notebook.css。先訂頁面、紙張、卡片、列內四層間距規則。", decision: "不要看到 12px 與 16px 接近就全改為 16px；先區分外層留白與資料列內距。" },
  { priority: "優先三", title: "減少固定 inline style，動態資料仍需要綁定", finding: "Card／ListCard 重複注入靜態 notebookTheme；圖表進度寬度、長條高度、自訂圖示 URL 則來自資料。", suggestion: "固定邊框、寬高、色碼與背景可轉完整 class 或作用域 CSS。靜態主題變數可評估集中到外殼；進度百分比與使用者圖片維持動態值。", decision: "建議以『固定視覺不寫 inline』作為目標，保留資料驅動樣式。不要用動態字串拼 bg-[色碼]，Tailwind 無法可靠掃描。" },
];

function Block({ title, children, note, components }: { title: string; children: ReactNode; note?: string; components?: string[] }) {
  return <section className="min-w-0 rounded-2xl border border-[#D5C7ED] bg-white p-4 sm:p-6"><h2 className="text-lg font-bold text-[#4A3B7C]">{title}</h2>{note && <p className="mt-2 text-sm leading-6 text-[#82729E]">{note}</p>}<div className="mt-4 min-w-0">{children}</div>{components && <ComponentUsage names={components} />}</section>;
}

function Group({ title, children, headingClassName = "" }: { title: string; children: ReactNode; headingClassName?: string }) {
  return <section className="ex-notebook-section"><div className={`flex items-center justify-between ${headingClassName}`.trim()}><NotebookHeading appearance="bookmark">{title}</NotebookHeading></div>{children}</section>;
}

function ProgressSample({ stacked = false }: { stacked?: boolean }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <ListCard appearance="paper">
      <div>
        <div className={stacked ? "ex-paper-list--stacked" : undefined}>
          <ListItem appearance="paper" onClick={stacked ? () => setExpanded(!expanded) : undefined} aria-expanded={stacked ? expanded : undefined}>
            <ListProgressRow appearance="paper" icon={stacked ? "/expenses/account-bank.webp" : food} name={stacked ? <span className="flex items-center justify-end gap-1"><ListExpandIcon expanded={expanded} />銀行帳戶合計</span> : "飲食"} titleClassName={stacked ? "text-sm font-normal text-[#4A3B7C]" : undefined} amount={stacked ? "NT$ 1,234,567" : "NT$ 1,350 / NT$ 2,000"} pct={68} barColorClass="bg-[#A9A5FF]" />
          </ListItem>
        </div>
        {stacked && expanded && <div className="ex-paper-sublist ex-paper-sublist--connected"><ListRow appearance="paper" nested name={<span className="min-w-0 truncate">台新銀行</span>} right="NT$ 12,000" /><ListRow appearance="paper" nested name={<span className="min-w-0 truncate">國泰銀行</span>} right="NT$ 1,222,567" /></div>}
      </div>
    </ListCard>
  );
}

function CategoriesSample({ budget = false }: { budget?: boolean }) {
  return <><ListCard appearance="paper"><ListRow appearance="paper" icon={food} name="飲食" right={budget ? "NT$ 2,000" : <span className={text.muted}>16 筆紀錄</span>} /><div className={`ex-paper-sublist${budget ? "" : " ex-paper-sublist--detail"}`}>{budget ? <ListRow appearance="paper" compact titleClassName="text-xs font-medium text-[#4A3B7C]" name="2020/02 起" right={<span className="text-xs">NT$ 2,000</span>} onClick={() => {}} trailing={<button type="button" className="shrink-0 self-stretch text-xs text-[#D1517E]">刪除</button>} /> : ["早餐", "午餐", "晚餐"].map((name, i) => <ListRow key={name} appearance="paper" compact name={name} right={<span className="tabular-nums">{[1, 10, 5][i]} 筆</span>} />)}</div></ListCard>{!budget && <div className="ex-notebook-category__add mt-3 ml-2"><button type="button" className="px-3 py-2 text-xs text-[#9C94C4]">＋ 新增子項目</button></div>}</>;
}

function TransactionSample() {
  return <ListCard appearance="paper"><ListRow appearance="paper" icon={food} name="午餐" description="飲食・2026/12/01" right="NT$ 150" /><ListRow appearance="paper" icon="/expenses/account-transfer.png" name="現金錢包 → 銀行" description="轉帳・2026/12/01" right={<span className="text-[#4A3B7C]">NT$ 1,000</span>} /></ListCard>;
}

function ChartsSample() {
  const [selected, setSelected] = useState<string | null>(null);
  const points = [1800, 2100, 1350].map((total, i) => ({ label: `2026/${10 + i}`, start: `2026-${10 + i}-01`, end: `2026-${10 + i}-28`, total, byCategory: [{ categoryId: "food", amount: total }] }));
  return <Card appearance="paper"><CardBody><TrendBarChart points={points} series={[{ id: "food", label: "飲食", colorHex: "#A9A5FF" }]} formatValue={n => `NT$ ${n.toLocaleString("zh-TW")}`} selected={selected} onSelect={start => setSelected(selected === start ? null : start)} />{selected && <Card appearance="paper" className="mt-4"><CardBody className="pb-0"><div className="flex items-center justify-between gap-2"><p className="text-sm text-[#4A3B7C]">{selected}（展示資料）</p><p className="text-sm font-bold tabular-nums">NT$ {points.find(p => p.start === selected)?.total.toLocaleString("zh-TW")}</p></div><ListCard appearance="paper" embedded className="mt-4"><ListRow appearance="paper" icon={food} name="飲食" right={"NT$ " + points.find(p => p.start === selected)?.total.toLocaleString("zh-TW")} /></ListCard></CardBody></Card>}</CardBody></Card>;
}

function DataTabsSample() {
  const [mode, setMode] = useState("export");
  return <div className="flex flex-col gap-4"><SegmentedControl className="self-start" value={mode} onChange={setMode} options={[{value: "export", label: "匯出"}, {value: "import", label: "匯入"}]} /><NotebookSheet><Group title={mode === "export" ? "匯出資料" : "匯入資料"}><Card appearance="paper"><CardBody><p className="mb-4 text-xs text-[#9C94C4]">模式切換與報表共用膠囊外觀，主要按鈕沿用彈窗確認按鈕。</p><Button onClick={() => {}}>{mode === "export" ? "匯出 CSV" : "匯入資料"}</Button></CardBody></Card></Group></NotebookSheet></div>;
}

function FormSample() {
  const [date, setDate] = useState("2026-12-01");
  const [account, setAccount] = useState(false);
  return <div className="flex flex-col gap-4"><Field label="名稱"><input aria-label="展示名稱" className={fieldInputClass} defaultValue="現金錢包" /></Field><Field label="帳戶"><SelectField placeholder="選擇帳戶" value={account ? "銀行存款" : "現金錢包"} chevron onClick={() => setAccount(!account)} /></Field><Field label="日期"><DateField value={date} onChange={setDate} /></Field></div>;
}

function PagePreview({ id }: { id: string }) {
  const [kind, setKind] = useState("支出");
  const [selecting, setSelecting] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const page = pageAudit.find(p => p.id === id)!;
  const hero = id === "home" || id === "settings";
  const paper = page.components.some(component => component.name === "NotebookSheet");
  const title = id === "detail" ? "現金錢包" : id === "home" ? "記帳本" : page.label;
  const options = (id === "reports" ? ["支出", "收入", "結餘", "資產"] : id === "recurring" ? ["支出", "收入", "轉帳"] : ["支出", "收入"]).map(value => ({ value, label: value }));
  let content: ReactNode;
  if (id === "home") content = <><div className="grid grid-cols-2 gap-3"><KpiCard appearance="paper" label="收入" icon={income} value="NT$ 7,447" valueColor="#4A3B7C" /><KpiCard appearance="paper" label="支出" icon={expense} value="NT$ 1,350" valueColor="#4A3B7C" /></div><Group title="預算支出"><ProgressSample /></Group><Group title="最近消費"><TransactionSample /></Group></>;
  else if (id === "settings") content = <><NotebookSection title="分類、預算與帳戶" appearance="bookmark">{[["收支分類", "/expenses/setting-category.png", "管理支出與收入的分類、子項目"], ["預算設定", "/expenses/setting-budget.png", "依月份設定各分類的預算"]].map(([name, icon, description]) => <button type="button" className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3" key={name}><IconAvatar icon={icon} className="bg-cat-a-bg text-cat-a-fg" /><span className="ex-notebook-row__copy"><span className={`ex-notebook-row__title ${text.rowTitle}`}>{name}</span><span className="ex-notebook-row__description mt-1 text-xs font-normal">{description}</span></span><span aria-hidden className="ex-notebook-row__chevron text-2xl font-normal">›</span></button>)}</NotebookSection><NotebookSection title="AI 記帳" appearance="bookmark"><label className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3"><IconAvatar icon="/expenses/setting-ai.png" /><span className="ex-notebook-row__copy"><span className={`ex-notebook-row__title ${text.rowTitle}`}>顯示 AI 記帳入口</span><span className="ex-notebook-row__description mt-1 text-xs font-normal">展示開關，不儲存設定</span></span><Switch checked={enabled} onChange={setEnabled} label="展示 AI 入口" /></label></NotebookSection></>;
  else if (id === "categories" || id === "budgets") content = <CategoriesSample budget={id === "budgets"} />;
  else if (id === "reports") content = <><div className="grid grid-cols-2 gap-3"><KpiCard appearance="paper" label={kind} icon={expense} value="NT$ 1,350" valueColor="#4A3B7C" /><KpiCard appearance="paper" label="結餘" icon="/expenses/side-balance.png" value="NT$ 6,097" valueColor="#4A3B7C" /></div><Group title="趨勢" headingClassName="mb-3"><ChartsSample /></Group><Group title="分類佔比"><Card appearance="paper"><CardBody><div className="flex justify-center"><DonutChart size={REPORT_DONUT_SIZE} thickness={REPORT_DONUT_THICKNESS} data={[{ id: "food", label: "飲食", amount: 1350, colorHex: "#A9A5FF" }, { id: "other", label: "其他", amount: 650, colorHex: "#F5B5D1" }]} /></div></CardBody><ListItem appearance="paper"><ListProgressRow appearance="paper" icon={food} name="飲食" amount="NT$ 1,350" pct={68} barColorClass="bg-[#A9A5FF]" /></ListItem><div className="ex-paper-sublist ex-paper-sublist--connected"><ListRow appearance="paper" compact nested name="晚餐" right="NT$ 910　67%" /><ListRow appearance="paper" compact nested name="午餐" right="NT$ 440　33%" /></div></Card></Group></>;
  else if (id === "assets") content = <><KpiCard appearance="paper" label="淨資產" icon="/expenses/side-net-assets.png" value="NT$ 1,222,567" valueColor="#4A3B7C" /><Group title="資產"><ProgressSample stacked /></Group></>;
  else if (id === "accountTypes") content = <NotebookSection title="資產" appearance="bookmark"><ListRow appearance="paper" icon="/expenses/setting-account.png" name="現金" /><ListRow appearance="paper" icon="/expenses/setting-account.png" name="銀行存款" /></NotebookSection>;
  else if (id === "detail" || id === "transactions") content = <>{id === "detail" && <SelectField value="現金錢包" placeholder="切換帳戶" chevron onClick={() => {}} />}<Group title="2026/12/01"><TransactionSample /></Group></>;
  else if (id === "data" || id === "draftDetail") content = <Group title={id === "data" ? "匯出資料" : "確認資料"}><Card appearance="paper"><CardBody><FormSample /></CardBody></Card></Group>;
  else if (id === "recurring") content = <><Group title="待確認 2 筆"><Card appearance="paper"><CardBody className="pb-0"><p className={text.muted}>確認後才會寫進收支紀錄</p><ListCard appearance="paper" embedded className="ex-paper-list--flush mt-3"><ListRow appearance="paper" icon={food} name="午餐" description="2026/12/01" right="－NT$ 150" onClick={() => {}} /><ListRow appearance="paper" icon={food} name="晚餐" description="2026/12/01" right="NT$ 200" onClick={() => {}} /></ListCard></CardBody></Card></Group><Group title="固定支出規則"><Card appearance="paper"><CardBody><p className={text.body}>行動電話</p><p className="mt-2 text-lg font-bold tabular-nums">NT$ 299／期</p><p className={text.muted}>已入帳 10 / 24 期（月）</p></CardBody></Card></Group></>;
  else if (id === "goals") content = <Group title="目標進度"><ProgressSample /><p className="mt-3 text-xs text-[#9C94C4]">目標名稱、進度與綁定帳戶由專屬卡片呈現。</p></Group>;
  else if (id === "pet") content = <Card appearance="paper"><CardBody><div className="flex justify-center"><PetSprite size={160} /></div><p className="text-center text-sm text-[#82729E]">養成動畫維持專屬結構</p></CardBody></Card>;
  else content = <ListCard><ListRow icon={food} name={id === "trash" ? "已刪除的午餐" : "待確認：午餐"} description={id === "trash" ? "2026/12/01・可還原" : "1 筆待確認・尚未入帳"} right="NT$ 150" /></ListCard>;
  return <Card appearance={paper ? "paper" : "default"} className={`${paper ? "ex-paper-panel " : ""}mx-auto w-full max-w-[430px] overflow-hidden`}><div className={`ex-notebook-content py-5 px-4 ${id === "settings" ? "ex-settings" : id === "home" ? "ex-home" : ""}${id === "categories" ? " ex-notebook-categories" : ""}`}>
    {hero ? <NotebookHeader title={title} scene image={id === "home" ? "/expenses/main-kv-01.webp" : "/expenses/setting-hero.webp"} /> : <div className="mb-4"><PageHeader title={title} help="此處使用正式 PageHeader，資料為元件對照用的展示資料。" flush actions={<SelectionToggle selecting={selecting} onToggle={() => setSelecting(!selecting)} />} /></div>}
    {["reports", "categories", "transactions", "recurring"].includes(id) && <div className="mb-4 overflow-x-auto"><SegmentedControl options={options} value={kind} onChange={setKind} /></div>}
    {selecting && <div className="mb-4"><SelectionBar count={0} total={2} onToggleAll={() => {}} onDelete={() => {}} /></div>}
    {paper ? <NotebookSheet>{content}</NotebookSheet> : <div className="flex flex-col gap-4">{content}</div>}
  </div></Card>;
}

function Comparison({ id, onChange, label }: { id: string; onChange: (value: string) => void; label: string }) {
  const page = pageAudit.find(p => p.id === id)!;
  return <section className="min-w-0"><label className="mb-3 flex items-center gap-3 text-sm font-bold"><span>{label}</span><select name={label === "左側頁面" ? "left" : "right"} className={`${fieldInputClass} min-w-0 flex-1`} value={id} onChange={e => onChange(e.target.value)}>{pageAudit.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}</select></label><PagePreview key={id} id={id} /><div className="mt-4 rounded-xl border border-[#D5C7ED] bg-white p-4"><p className="text-sm leading-6">{pageNotes[id].note}</p><p className="mt-2 text-xs leading-5 text-[#82729E]">下方為實際來源結構摘要；上方以共用元件重組代表區塊，並非正式頁面的完整 DOM 複製。</p><pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-[#F3EFFC] p-3 text-xs leading-6">{pageNotes[id].structure}</pre><details className="mt-3 text-xs"><summary className="cursor-pointer text-[#9A82C8]">查看直接引用的共用元件（{page.components.length}）</summary><ul className="mt-2 flex flex-wrap gap-2">{page.components.map(c => <li key={c.name} className="rounded bg-[#F3EFFC] px-2 py-1">{c.name}</li>)}</ul><p className="mt-3 break-all leading-5">{page.source}</p></details><Link prefetch={false} href={page.href} className="mt-3 inline-block text-xs text-[#9A82C8]">開啟正式頁面 →</Link></div></section>;
}

function ComponentUsage({ names }: { names: string[] }) {
  const entries = componentAudit.filter(component => names.includes(component.name));
  if (entries.length === 0) return null;
  return <div className="mt-4 border-t border-[#ECE4FA] pt-4"><p className="text-xs text-[#82729E]">以下為正式頁面引用；文字選項包含經共用彈窗間接使用的頁面。</p><dl className="mt-3 flex flex-col gap-3">{entries.map(component => <div key={component.name}><dt className="text-sm font-bold">{component.name}</dt><dd className="mt-1 flex flex-wrap gap-x-3 gap-y-2 text-xs">{component.pages.map(label => { const page = pageAudit.find(page => page.label === label); return page ? <Link key={label} prefetch={false} href={page.href} className="text-[#9A82C8] underline underline-offset-2">{label}</Link> : <span key={label}>{label}</span>; })}</dd><dd className="mt-2 break-all font-mono text-xs text-[#82729E]">{component.source}</dd></div>)}</dl></div>;
}

function DatePickerSamples() {
  return <Suspense fallback={<p className="text-xs text-[#9C94C4]">載入日期展示</p>}><DateFilterProvider earliestRecordDate="2020-03-01"><DatePickerSamplesContent /></DateFilterProvider></Suspense>;
}

function DatePickerSamplesContent() {
  const [month, setMonth] = useState<DateFilter>({ mode: "month", year: 2026, month: 12, day: 1, customStart: "2026-12-01", customEnd: "2026-12-31" });
  return <div className="flex flex-col gap-4"><Card appearance="paper"><CardBody><h3 className="mb-3 text-sm font-bold">首頁：月份切換</h3><MonthFilterPicker filter={month} onChange={setMonth} /><p className="mt-3 text-xs text-[#82729E]">只選年、月；展示月份獨立，不影響下方期間。</p></CardBody></Card><Card appearance="paper"><CardBody><h3 className="mb-3 text-sm font-bold">報表／帳戶／明細：期間切換</h3><Suspense fallback={<p className="text-xs text-[#82729E]">載入日期展示</p>}><DateFilterProvider><div className="flex flex-col gap-3"><DateFilterPicker /><ComparePicker /></div></DateFilterProvider></Suspense><p className="mt-3 text-xs text-[#82729E]">可切換日、週、月、年、自訂與全部；展示使用獨立的DateFilterProvider。</p></CardBody></Card><pre className="whitespace-pre-wrap break-words rounded-lg bg-[#F3EFFC] p-3 text-xs leading-6">{"首頁 → MonthFilterPicker → PeriodNav\n報表／帳戶／帳戶明細／收支明細 → DateFilterPicker → PeriodNav"}</pre><p className="text-xs leading-6 text-[#82729E]">PeriodNav 是 date-filter-picker.tsx 內部的共用日期膠囊，統一文字、箭頭與排列；外框及hover使用theme.ts的controlSurface／controlHover。正式首頁月份獨立，其餘四頁共用DateFilterContext；本展示不會修改正式頁面的篩選狀態。</p></div>;
}

function ConfirmationFailureSample() {
  const [open, setOpen] = useState(false);
  return <Block title="確認操作失敗回饋" components={["ConfirmModal"]} note="使用正式共用確認彈窗模擬請求失敗；不發出請求、不更動記帳資料。失敗後應保留彈窗並顯示錯誤，可以重試或取消。"><Button variant="secondary" onClick={() => setOpen(true)}>測試失敗回饋</Button><ConfirmModal open={open} title="確認操作示範" message="這個示範會回傳測試錯誤，方便檢查失敗時的呈現。" danger={false} confirmLabel="確認" onClose={() => setOpen(false)} onConfirm={async () => { throw new Error("測試操作失敗，請稍後再試"); }} /></Block>;
}

function Library() {
  const [value, setValue] = useState("支出");
  const [periods, setPeriods] = useState(6);
  const [subitem, setSubitem] = useState("早餐");
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(false);
  return <div className="flex flex-col gap-6"><div className="grid min-w-0 gap-6 xl:grid-cols-2">
    <ConfirmationFailureSample />
    <Block title="頁首與問號" components={["PageHeader", "HelpDescription"]} note="正式PageHeader；問號內容共用HelpDescription與text.helpDescription，14px／一般字重／#4A3B7C；欄位下方說明另用text.fieldHint（12px）。短Modal靠APP底部，長表單保留fullHeight。"><Card appearance="paper"><CardBody><PageHeader title="預算設定" help="此處直接使用正式頁首與說明彈窗。" flush actions={<SelectionToggle selecting={selected} onToggle={() => setSelected(!selected)} />} /></CardBody></Card></Block>
    <Block title="彈窗欄位小標" components={["FieldLabel", "Field"]} note="一般彈窗欄位、分類、圖示、年份與篩選區小標共用FieldLabel；樣式集中於text.modalLabel：12px／500／#4A3B7C。欄位下方說明仍為12px／#9C94C4。"><div className="flex flex-col gap-3"><FieldLabel>分類</FieldLabel><FieldLabel>圖示與顏色</FieldLabel><Field label="名稱"><input className={fieldInputClass} placeholder="展示欄位" /></Field></div></Block>
    <Block title="摘要標籤與金額" components={["KpiLabel", "KpiCard"]} note="收入、支出、結餘、淨資產、資產、負債的摘要小標共用KpiLabel，沿用text.kpiLabel：text-sm（14px）、原字重與#9C94C4；圖示改為24px，金額字級維持。"><div className="grid grid-cols-2 gap-3"><KpiCard appearance="paper" label="收入" icon={income} value="NT$ 7,447" valueColor="#4A3B7C" /><KpiCard appearance="paper" label="支出" icon={expense} value="NT$ 1,350" valueColor="#4A3B7C" /><KpiCard appearance="paper" label="資產" icon="/expenses/side-assets.png" value="NT$ 5,291,237" valueColor="#4A3B7C" deltaPlacement="belowValue" delta={<DeltaBadge delta={1051268} pct={24.8} suffix="" />} /><KpiCard appearance="paper" label="負債" icon="/expenses/side-liabilities.png" value="NT$ 12,000" valueColor="#4A3B7C" deltaPlacement="belowValue" delta={<DeltaBadge delta={-1200} pct={-9.1} suffix="" />} /></div></Block>
    <Block title="切換與操作狀態" components={["SegmentedControl","LineIconButton","Button"]} note="頁面與彈窗共用SegmentedControl，彈窗選用modal外觀（淡紫底、選中白底與陰影）；主要按鈕漸層#8A7CEE→#B38CFF。"><div className="flex flex-wrap items-center gap-3"><SegmentedControl options={["支出", "收入", "轉帳"].map(v => ({ value: v, label: v }))} value={value} onChange={setValue} /><Button variant="ghost" padding="none" onClick={() => {}}>清除條件</Button><LineIconButton icon="calendar" aria-label="展示日期" /><LineIconButton icon="filter" disabled aria-label="停用的篩選" /><Button variant="secondary" onClick={() => setModal(true)}>開啟展示彈窗</Button></div></Block>
    <Block title="匯出／匯入切換與主要按鈕" components={["SegmentedControl", "NotebookSheet", "Button"]} note="匯出／匯入沿用SegmentedControl預設外觀：白底淡紫細框、實心紫底選中；範例按鈕不會下載或匯入資料。"><DataTabsSample /></Block>
    <Block title="彈窗文字選項" components={["OptionChip"]} note="子項目、基準年／比較年、固定收支關聯目標共用OptionChip；選中統一淡紫底、紫框、紫字，保持font-medium。"><div className="flex flex-wrap gap-2">{["早餐", "午餐", "晚餐"].map(name => <OptionChip key={name} active={subitem === name} onClick={() => setSubitem(name)}>{name}</OptionChip>)}<OptionChip dashed onClick={() => {}}>＋ 新增</OptionChip></div></Block>
    <Block title="共用新增按鈕" components={["DashedActionButton", "BatchDraftList"]} note="新增一則使用實線；子項目與明細項目使用原生1px虛線、#ECE4FA，圓角與正式元件一致。"><div className="flex flex-col items-start gap-3"><DashedActionButton solid onClick={() => {}}>＋ 新增一則</DashedActionButton><DashedActionButton compact onClick={() => {}}>＋ 新增明細項目</DashedActionButton></div></Block>
    <Block title="趨勢期間按鈕" components={["ChoiceChip"]} note="報表收支、結餘與資產共用ChoiceChip；期間按鈕上下內距py-1.5（6px），左右px-3（12px）。"><div className="flex flex-wrap gap-1.5">{[3, 6, 12, 24].map(n => <ChoiceChip key={n} active={periods === n} onClick={() => setPeriods(n)}>近{n}月</ChoiceChip>)}</div></Block>
    <Block title="日期與期間切換" components={["MonthFilterPicker", "DateFilterPicker", "ComparePicker"]} note="直接展示正式共用元件，並列出首頁與其他頁面的使用差異。"><DatePickerSamples /></Block>
    <Block title="主列與緊湊子列" components={["ListCard","ListRow","ListItem"]} note="設定入口與首頁主資料列標題共用text.rowTitle（14px／500／#4A3B7C）；分類細項維持自己的文字層級。"><CategoriesSample /><div className="mt-4"><CategoriesSample budget /></div></Block>
    <Block title="進度列與靠右分列" components={["ListProgressRow", "ListExpandIcon"]} note="同一 ListProgressRow；一般列沿用text.rowTitle（14px／500）；資產名稱使用text-sm font-normal text-[#4A3B7C]，stacked分列靠右。主列名稱與金額gap-1並靠右分列；主列點擊可收合／展開，箭頭共用ListExpandIcon；子帳戶與報表分類細項共用connected連線容器、12px文字及名稱左／餘額右的排列。"><ProgressSample /><div className="mt-4"><ProgressSample stacked /></div></Block>
    <Block title="欄位與選擇器" components={["Field","SelectField","DateField"]} note="正式 Field／SelectField／DateField，沿用 fieldInputClass；只修改展示資料。"><Card appearance="paper"><CardBody><FormSample /></CardBody></Card></Block>
    <Block title="下方導覽列" components={["ExpensesMobileNav"]} note="正式 ExpensesMobileNav；40px圖示，文字font-semibold，選中#665098、未選中#9C94C4；無上方圓角、無虛線。此對照路由沒有對應的選中項目，點入口會前往正式頁面。"><Card appearance="paper" className="mx-auto max-w-[430px]"><div className="relative h-24 transform-gpu overflow-hidden rounded-xl"><ExpensesMobileNav notebook /></div></Card><p className="mt-3 text-xs leading-6 text-[#82729E]">所有記帳本工作頁面共用，由ExpensesMobileShell引用；來源：components/expenses/expenses-mobile-nav.tsx。此元件不會列入頁面直接引用統計。</p></Block>
    <Block title="清單空狀態與選取列" components={["EmptyListCard","SelectionBar","SelectionDot"]} note="正式EmptyListCard／SelectionBar／SelectionDot；勾選背景與邊框#6F5ED4、白色勾號。全選僅在本頁切換。"><EmptyListCard appearance="paper">沒有符合篩選條件的紀錄。</EmptyListCard><div className="mt-3 flex items-center gap-2 text-xs"><SelectionDot selected={false} /><span>未勾選</span><SelectionDot selected /><span>已勾選</span></div><div className="mt-4"><SelectionBar count={selected ? 2 : 0} total={2} onToggleAll={() => setSelected(!selected)} onDelete={() => setModal(true)} /></div><div className="mt-4"><FilterSummary summary="飲食" count={2} onClear={() => setSelected(false)} /></div><p className="mt-2 text-xs text-[#82729E]">分類與明細共用FilterSummary，分類以分類數計算。</p></Block>
  </div><Block title="各頁共用元件引用表" note="以原有頁面的直接 JSX 引用為基礎，新增共用層另標示間接使用；不能用引用數判斷完整 DOM 一致。"><div className="overflow-x-auto"><table className="w-full text-left text-xs leading-6"><thead><tr className="border-b border-[#D5C7ED]"><th className="p-2">共用元件</th><th className="p-2">使用頁面</th><th className="p-2">來源</th></tr></thead><tbody>{componentAudit.map(c => <tr key={c.name} className="border-b border-[#ECE4FA] align-top"><th className="p-2">{c.name}</th><td className="min-w-48 p-2">{c.pages.join("、")}</td><td className="p-2"><code className="break-all">{c.source}</code></td></tr>)}</tbody></table></div></Block><Modal open={modal} onClose={() => setModal(false)} title="共用彈窗展示" footer={<Button onClick={() => setModal(false)}>關閉展示</Button>}><p className={text.modalDescription}>這是正式 Modal 元件；本頁操作僅使用展示資料。</p><SegmentedControl appearance="modal" className="self-start" value={value} onChange={setValue} options={["支出", "收入", "轉帳"].map(value => ({value, label: value}))} /></Modal></div>;
}

function Styles({ initialQuery }: { initialQuery: string }) {
  const [filter, setFilter] = useState(initialQuery);
  return <div className="flex flex-col gap-6"><Block title="本輪字級對照與待選項" note="notebook.css 的 font-size、line-height、font-weight 已移除；字級改由 Tailwind class 負責。13px與15px依你的選擇調整，360px專用字級已移除；共用書籤標籤採text-sm font-medium（14px／500）。"><div className="overflow-x-auto"><table className="w-full text-left text-sm leading-6"><thead><tr><th className="p-2">原字級</th><th className="p-2">目前class</th><th className="p-2">位置／差異</th></tr></thead><tbody>{[["32px","text-3xl（30px）","首頁／設定主標，縮小2px"],["35px窄螢幕主標","已移除斷點，統一text-3xl（30px）","首頁／設定不再隨360px切換"],["30px","text-3xl（30px）","舊手帳標題，維持"],["27px備用主標","已移除360px分支","共用PageHeader沿用一般字級"],["23px","text-2xl（24px）","匯入匯出備用notebook標題，增加1px"],["31px","text-3xl（30px）","備用手帳返回箭頭，縮小1px"],["24px","text-2xl（24px）","設定資料列右箭頭，維持"],["15px","text-base（16px）","原標籤文字增加1px；設定入口另依後續要求與首頁主資料列共用text.rowTitle（14px／500）"],["14px","text-sm（14px）","主資料列名稱使用text.rowTitle（500）；金額字重維持原樣"],["13px","text-xs（12px）","分類筆數已確認縮小1px；首頁角色對話另採text-sm（14px）；書籤標籤另依後續要求採text-sm font-medium"] ,["摘要小標12px","text-sm（14px）","首頁、報表與帳戶摘要的KpiLabel共用text.kpiLabel，放大一級；金額維持"],["12px","text-xs（12px）","說明文字／分類與報表子項目，維持"],["11px","text-xs（12px）","狀態／導覽／匯入提示，增加1px"],["9／10px","text-xs（12px）","設定計數徽章，增加3／2px"],["14–18px自適應","text-[clamp(0.875rem,10cqi,1.125rem)]","摘要金額保留原容器自適應，改由Tailwind class維護"]].map(([from,to,where]) => <tr key={from} className="border-t border-[#ECE4FA] align-top"><td className="p-2">{from}</td><td className="p-2 font-mono">{to}</td><td className="p-2">{where}</td></tr>)}</tbody></table></div><p className="mt-4 text-sm">字重：font-normal 為400，font-medium 為500（共用書籤與主資料列標題使用，資產列表名稱採font-normal，彈窗標題、欄位與比較／日期選項採500；導覽文字為600，其餘原500已移除），font-semibold 為600、font-bold 為700、font-extrabold 為800；記帳本本輪粗體統一font-bold。CSS原自訂行高不再搬移，採各字級class預設行高。</p></Block><Block title="一般彈窗文字與操作" note="一般彈窗共用theme.ts，養成專用彈窗維持原樣；短彈窗在APP內框置中，長表單維持滿高。"><div className="flex flex-col gap-4">{([['modalTitle','標題：16px／500'],['modalBody','主要內文：14px／400'],['modalDescription','問號與首次說明：14px／400'],['modalHint','短輔助：14px／400'],['modalLabel','欄位標籤：12px／500'],['modalInput','輸入框文字：14px／400']] as const).map(([key,label])=><div key={key}><code className="text-xs">text.{key}</code><p className={text[key]}>{label}</p></div>)}<div className="flex gap-2"><Button variant="confirm">儲存</Button><Button variant="danger">刪除</Button></div></div></Block><Block title="Tailwind 字體大小" note={`專案安裝 Tailwind ${auditInfo.tailwind}。以下 px 以根字級 16px 換算；class 同時會設定預設行高。`}><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-[#D5C7ED]"><th className="p-2">class</th><th className="p-2">rem</th><th className="p-2">字級 px</th><th className="p-2">預設行高 px</th></tr></thead><tbody>{fontAudit.map(f => <tr key={f.className} className="border-b border-[#ECE4FA]"><td className="p-2 font-mono">{f.className}</td><td className="p-2">{f.rem}</td><td className="p-2">{f.px}</td><td className="p-2">{f.leading}</td></tr>)}</tbody></table></div><p className="mt-4 text-sm leading-6">9、10、11、13、15、23、27、31、32、35px 並非預設命名字級，但可用 text-[13px] 等任意值 class。text-s 不是 Tailwind 預設 class；分類頁原有覆寫已移除。14px 對應 text-sm，行高採Tailwind預設20px；本輪不保留原21px自訂行高。</p><details className="mt-4"><summary className="cursor-pointer text-sm text-[#9A82C8]">notebook.css 尚存的字級、字重、行高宣告（{typographyAudit.length}）</summary><div className="mt-3 overflow-x-auto"><table className="w-full text-left text-xs leading-5"><thead><tr><th className="p-2">選擇器／行號</th><th className="p-2">屬性</th><th className="p-2">原值 → 換算</th></tr></thead><tbody>{typographyAudit.map((f, i) => <tr key={i} className="border-t border-[#ECE4FA] align-top"><td className="min-w-56 break-words p-2">{f.selector}<span className="block text-[#82729E]">第 {f.line} 行 {f.media && `／${f.media}`}</span></td><td className="p-2">{f.property}</td><td className="p-2"><code>{f.value}</code><span className="block">{f.resolved}</span></td></tr>)}</tbody></table></div></details></Block>
    <Block title="gap 對照" note="根字級16px時，Tailwind間距每1單位為4px。NotebookSheet內容已使用gap-6（24px）；其他卡片群組的gap-4仍為16px。"><div className="overflow-x-auto"><table className="w-full text-left text-sm leading-6"><thead><tr><th className="p-2">class</th><th className="p-2">間距</th><th className="p-2">實際示意</th></tr></thead><tbody>{gapScale.map(row=><tr key={row.className} className="border-t border-[#ECE4FA]"><td className="p-2 font-mono">{row.className}</td><td className="p-2">{row.px}px</td><td className="p-2"><div className={"flex "+row.className}><span className="size-6 rounded bg-[#D5C7ED]" /><span className="size-6 rounded bg-[#D5C7ED]" /><span className="size-6 rounded bg-[#D5C7ED]" /></div></td></tr>)}</tbody></table></div><details className="mt-4"><summary className="cursor-pointer text-sm text-[#9A82C8]">目前notebook.css的gap宣告（{gapAudit.length}）</summary><div className="mt-3 overflow-x-auto"><table className="w-full text-left text-xs leading-6"><thead><tr><th className="p-2">選擇器／條件</th><th className="p-2">原值</th><th className="p-2">數值對照</th></tr></thead><tbody>{gapAudit.map((row,i)=><tr key={i} className="border-t border-[#ECE4FA] align-top"><td className="p-2">{row.selector}<span className="block">第{row.line}行 {row.media}</span></td><td className="p-2">{row.property}: {row.value}</td><td className="p-2">{row.resolved}／{row.classes}</td></tr>)}</tbody></table></div></details></Block>
    <Block title="CSS 重複與必要覆蓋檢查" note="分開檢查同一規則內重複屬性，以及基礎樣式與變體對同一元素的覆蓋；沒有把所有同名屬性都當成錯誤。"><div className="flex flex-col gap-3">{cssOverrideAudit.map(row=><div key={row.selector} className="rounded-xl border border-[#ECE4FA] p-3"><p className="text-sm font-bold">{row.status}</p><code className="mt-1 block break-words text-xs">{row.selector} · {row.property}</code><p className="mt-2 text-sm leading-6">{row.detail}</p></div>)}</div></Block>
    <Block title="本輪間距搬移與排除說明" note="共43筆：一般固定間距改由Tailwind class負責；Preflight已歸零的h1、h2、p margin不另加m-0，避免無效class。"><p className="text-sm leading-6">保留的CSS間距：標籤不同外觀的剪口／負邊距、embedded／flush滿版出血、導覽安全區、插畫重疊與資料頁的條件選擇器。它們不能僅以一般畫面的px換算值取代；不新增important覆蓋。</p><details className="mt-4"><summary className="cursor-pointer text-sm text-[#9A82C8]">查看本輪43筆搬移／去重記錄</summary><div className="mt-3 overflow-x-auto"><table className="w-full text-left text-xs leading-6"><thead><tr><th className="p-2">來源</th><th className="p-2">原宣告</th><th className="p-2">處理</th></tr></thead><tbody>{spacingMigrationAudit.map((row,i)=><tr key={i} className="border-t border-[#ECE4FA] align-top"><td className="p-2">{row.selector}{row.media && <span className="block">{row.media}</span>}</td><td className="p-2">{row.property}: {row.value}</td><td className="p-2">{row.classes || "移除重複歸零，或由共用列／狀態class統一負責"}</td></tr>)}</tbody></table></div></details></Block>
    <Block title="padding／margin 對照" note="本輪搬移或去重43筆間距宣告；以下只列目前保留的CSS間距。右欄為數值候選，不代表應直接替換；變數計算與標籤變體仍有用途。"><p className="text-sm leading-6">--spacing = 0.25rem，因此 p-4／gap-4 = 16px、p-3 = 12px、p-1.5 = 6px。Tailwind 4 也支援 p-1.25 = 5px、p-2.25 = 9px；非整階數值不必全部寫成任意值。</p><form action="/tools/expenses/components" method="get" className="mt-4 flex flex-wrap gap-3"><input type="hidden" name="view" value="styles" /><input name="q" aria-label="搜尋間距宣告" placeholder="搜尋選擇器、padding、margin 或數值" className={`${fieldInputClass} min-w-0 flex-1`} value={filter} onChange={e => setFilter(e.target.value)} /><Button type="submit" variant="secondary">搜尋</Button></form><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-xs leading-5"><thead><tr><th className="p-2">選擇器／條件</th><th className="p-2">原宣告</th><th className="p-2">px 換算</th><th className="p-2">Tailwind 候選</th></tr></thead><tbody>{spacingAudit.filter(s => `${s.selector} ${s.property} ${s.value} ${s.resolved}`.toLowerCase().includes(filter.toLowerCase())).map((s, i) => <tr key={i} className="border-t border-[#ECE4FA] align-top"><td className="min-w-52 break-words p-2">{s.selector}<span className="block text-[#82729E]">第 {s.line} 行 {s.media && `／${s.media}`}</span></td><td className="min-w-44 break-words p-2"><code>{s.property}: {s.value}</code></td><td className="min-w-28 p-2">{s.resolved}</td><td className="min-w-44 break-words p-2 font-mono">{s.classes}</td></tr>)}</tbody></table></div><p className="mt-3 text-xs leading-5 text-[#82729E]">calc／env 與響應式覆寫不能只用一般畫面換算值取代。safe-area-inset-bottom 必須保留；表內不代表每個 class 都適合移回 JSX。</p></Block>
    <ColorUsage /></div>;
}

function Advice() {
  return <div className="flex flex-col gap-6"><Block title="建議的判斷順序" note="先決定要一致到哪一層，再調整程式。本輪已依確認結果搬移字級與適用間距；其他結構及色票建議仍供後續判斷。"><ol className="list-decimal space-y-2 pl-5 text-sm leading-6"><li>同樣用途、同樣呈現：元件與結構應共用。</li><li>同樣內容、排列不同：以明確的元件選項處理，例如 compact 或 stacked。</li><li>功能不同：共用外框、文字與控制項，保留專屬內容，例如圖表、目標進度、養成場景。</li></ol></Block>{recommendations.map(r => <Block key={r.title} title={`${r.priority}｜${r.title}`}><dl className="grid gap-3 text-sm leading-6 sm:grid-cols-[5rem_1fr]"><dt className="font-bold">目前發現</dt><dd>{r.finding}</dd><dt className="font-bold">分析建議</dt><dd>{r.suggestion}</dd><dt className="font-bold">待你判斷</dt><dd className="text-[#9A82C8]">{r.decision}</dd></dl></Block>)}<Block title="後續範圍與驗收方式"><p className="text-sm leading-7">建議先從「分類、預算、帳戶類型」三頁確認一套主列與子列，再擴及設定、首頁、報表與帳戶。每次同時比較一般、長名稱、長金額、空狀態、停用、選取、hover 與捲動固定狀態；以實際 DOM、computed style 和元件來源確認，而非只比較截圖。這些都是後續建議，尚未套用到正式頁面。</p></Block></div>;
}

export function ComponentsView({ initialView, initialLeft, initialRight, initialQuery }: { initialView: string; initialLeft: string; initialRight: string; initialQuery: string }) {
  const tab = initialView;
  const [left, setLeft] = useState(initialLeft);
  const [right, setRight] = useState(initialRight);
  return <ToastProvider><BusyProvider><main className="min-h-screen bg-[#F5F1FC] px-4 py-6 text-[#4A3B7C] sm:px-6 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-6"><header><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold">記帳本元件對照</h1><div className="flex flex-wrap gap-2"><ButtonLink href="/tools/expenses/spec" variant="secondary">開發規格書</ButtonLink><ButtonLink href="/tools/expenses/more" variant="secondary">返回設定</ButtonLink></div></div><p className="mt-3 max-w-4xl text-sm leading-7 text-[#82729E]">比較各頁使用的元件、結構與樣式來源，協助決定哪些需要統一。預覽使用正式共用元件與展示資料；頁面配置為代表性節錄，操作不會修改記帳資料。</p><p className="mt-2 text-xs leading-6 text-[#82729E]">盤點日期 {auditInfo.date}・{pageAudit.length} 個頁面・{componentAudit.length} 個引用元件・{auditInfo.scope}</p></header><nav aria-label="元件對照分類" className="flex flex-wrap gap-2">{tabs.map(t => <Link key={t.value} prefetch={false} href={`/tools/expenses/components?view=${t.value}`} aria-current={tab === t.value ? "page" : undefined} className={`rounded-full border border-[#D5C7ED] px-4 py-2 text-sm  transition-colors ${tab === t.value ? "bg-[#8A7CEE] text-white" : "bg-white hover:bg-[#F3EFFC]"}`}>{t.label}</Link>)}</nav>
    {tab === "pages" && <><div className="rounded-xl border border-[#D5C7ED] bg-white p-4 text-sm leading-6"><strong>閱讀方式：</strong>畫面相似不一定引用同一元件；先比較下方的結構摘要，再看直接引用清單。預覽省略資料流程與部分操作；例如目標、AI 與最近刪除僅展示共用外框，專屬內容請搭配正式頁面。</div><form action="/tools/expenses/components" method="get" className="grid min-w-0 items-start gap-6 lg:grid-cols-2"><input type="hidden" name="view" value="pages" /><Comparison label="左側頁面" id={left} onChange={setLeft} /><Comparison label="右側頁面" id={right} onChange={setRight} /><div className="lg:col-span-2"><Button type="submit" variant="secondary">更新對照網址</Button><span className="ml-3 text-xs text-[#82729E]">可儲存或分享目前選擇的對照頁面。</span></div></form></>}
    {tab === "library" && <Library />}{tab === "styles" && <Styles initialQuery={initialQuery} />}{tab === "advice" && <Advice />}
  </div></main></BusyProvider></ToastProvider>;
}
