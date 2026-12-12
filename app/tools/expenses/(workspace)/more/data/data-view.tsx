"use client";

import { todayInTaipei } from "@/lib/expenses/date-filter";
import { recordMonthBounds } from "@/lib/expenses/month-records";

import { expenseFetch, expenseEvent } from "@/lib/expenses/request";

import { useMemo, useRef, useState } from "react";
import { Card, CardBody } from "@/components/expenses/card";
import { Button, ButtonLink, SegmentedControl } from "@/components/expenses/button";
import { PageHeader } from "@/components/expenses/page-header";
import { DateField } from "@/components/expenses/date-field";
import { NotebookSheet, NotebookSection } from "@/components/expenses/notebook";
import { ICON_PATHS } from "@/components/expenses/icon-paths";
import { text } from "@/components/expenses/theme";
import {
  transactionsToCSV,
  categoriesToCSV,
  budgetRulesToCSV,
  parseTransactionsCSV,
  parseCategoriesCSV,
  parseBudgetRulesCSV,
  csvTemplate,
  type ImportRowResult,
  type CategoryImportRowResult,
  type BudgetRuleImportRowResult,
} from "@/lib/expenses/csv";
import type { BudgetRuleDTO } from "@/lib/expenses/budgets";
import type { CategoryDTO } from "@/lib/expenses/categories";
import type { TransactionDTO } from "@/lib/expenses/transactions";
import type { AccountDTO } from "@/lib/expenses/accounts";
import { formatCurrency } from "@/lib/format";

/** 匯出跟匯入本來是兩頁，但它們講的是同一件事（同一組資料、同一種 CSV 格式、同一排
 *  「消費紀錄／消費分類／預算設定」頁籤），而且使用者通常是「在這台匯出、到那台匯入」
 *  一前一後用。合成一頁、上面一個「匯出／匯入」切換，設定頁也少一列。
 *
 *  資料只在這一層抓一次，兩邊共用——匯入完成後更新的分類清單，切回匯出分頁馬上就是
 *  最新的，不用重新整理。 */

type Mode = "export" | "import";
type DataKind = "transactions" | "categories" | "budgets";

const MODES: { value: Mode; label: string }[] = [
  { value: "export", label: "匯出" },
  { value: "import", label: "匯入" },
];

const KINDS: { value: DataKind; label: string }[] = [
  { value: "transactions", label: "消費紀錄" },
  { value: "categories", label: "收支分類" },
  { value: "budgets", label: "預算設定" },
];

const UNIT_LABEL: Record<DataKind, string> = {
  transactions: "筆消費紀錄",
  categories: "個分類",
  budgets: "筆預算設定",
};

/** 匯出摘要那一行的欄位說明。只列欄位名稱，細節（格式、哪些欄位可以留空）統一收在
 *  標題旁邊的問號裡——這一行是讓人確認「等一下下載的檔案長這樣」，不是教學。 */
const FIELD_HINT: Record<DataKind, string> = {
  transactions: "欄位：日期、分類、金額、備註、明細、帳戶、收支類型",
  categories: "欄位：名稱、收支類型、顏色、上層分類",
  budgets: "欄位：分類、生效月份、每月預算",
};

/** 選檔案之前的格式提示。刻意只留「欄位順序」跟一句最容易踩到的規則，其餘寫在問號裡。 */
const FORMAT_HINT: Record<DataKind, string[]> = {
  transactions: [
    "欄位順序：日期、分類、金額、備註、明細、帳戶、收支類型",
    "日期用 2026-09-05；分類與帳戶需先建立。舊六欄檔可匯入，同名收支需填第七欄",
  ],
  categories: [
    "欄位順序：名稱、收支類型、顏色、上層分類",
    "收支類型填「支出」或「收入」；上層分類留空即為大分類",
  ],
  budgets: [
    "欄位順序：分類、生效月份、每月預算",
    "從生效月份起套用，之後沿用；金額 0 表示取消預算",
  ],
};

const DONE_LINK: Record<DataKind, { href: string; label: string }> = {
  transactions: { href: "/tools/expenses/transactions", label: "查看消費紀錄" },
  categories: { href: "/tools/expenses/categories", label: "查看收支分類" },
  budgets: { href: "/tools/expenses/budgets", label: "查看預算設定" },
};

function currentYearMonth(): string {
  return todayInTaipei().slice(0, 7);
}

/** 開頭加 UTF-8 BOM，不然 Windows 版 Excel 常常會把中文欄位猜成別的編碼，整份變亂碼。 */
function downloadCSV(filename: string, csv: string) {
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** 匯出／匯入頁。資料都是 page.tsx 在伺服器上讀好傳進來的，所以沒有「載入中」這個
 *  狀態——匯出鈕以前要等資料回來才能按，現在一進來就能按。 */
export function DataView({
  initialCategories,
  /** 匯出用的三份，這一頁不會改它們（匯入是整批 POST 之後重新導頁，不是改這裡的 state）。 */
  transactions,
  budgetRules,
  accounts,
}: {
  initialCategories: CategoryDTO[];
  transactions: TransactionDTO[];
  budgetRules: BudgetRuleDTO[];
  accounts: AccountDTO[];
}) {
  const [mode, setMode] = useState<Mode>("export");
  const [kind, setKind] = useState<DataKind>("transactions");
  // 匯入消費分類時 ImportPanel 會回報新建好的分類（onCategoriesChange），所以分類要是 state。
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);

  return (
    <div className="ex-notebook-page ex-notebook-data flex flex-col gap-4">
      <PageHeader
        flush
        title="匯出／匯入資料"
        help={
          <div className="flex flex-col gap-4">
            <p className={`${text.muted} leading-relaxed`}>消費紀錄、收支分類與預算設定各自匯出一份 CSV，可用試算表開啟或分別匯入；這三份檔案並非完整帳本備份</p>
            <section className="flex flex-col gap-1">
              <h3 className={text.sectionHeading}>換手機、還原備份的順序</h3>
              <ol className={`list-decimal pl-4.5 ${text.muted} leading-relaxed`}>
                <li>先在「帳戶類型」與「帳戶總表」建立原有類型及帳戶，匯入時會依帳戶名稱對應</li>
                <li>匯入收支分類</li>
                <li>再匯入預算設定與消費紀錄，這兩種資料都需要先有對應分類</li>
              </ol>
            </section>
            <section className="flex flex-col gap-1">
              <h3 className={text.sectionHeading}>怎麼匯入</h3>
              <p className={`${text.muted} leading-relaxed`}>選擇資料類型與 CSV 檔案後先查看預覽，按「確認匯入」才會寫入可匯入的資料列</p>
            </section>
            <section className="flex flex-col gap-1">
              <h3 className={text.sectionHeading}>重複匯入會怎樣</h3>
              <div className={`${text.muted} leading-relaxed`}>
                <p>消費紀錄：日期、分類、金額、備註、明細及帳戶皆相同的紀錄會自動略過，避免重複匯入</p>
                <p>收支分類：同名分類會略過</p>
                <p>預算設定：相同分類與生效月份會更新原設定，不會重複新增</p>
              </div>
            </section>
            <section className="flex flex-col gap-1">
              <h3 className={text.sectionHeading}>分類圖示</h3>
              <p className={`${text.muted} leading-relaxed`}>CSV 不包含圖示，匯入的分類會使用預設圖示；可到「設定 › 收支分類」修改</p>
            </section>
          </div>
        }
      />

      <SegmentedControl className="self-start" value={mode} onChange={setMode} options={MODES} />
      <NotebookSheet>
        {/* 資料種類維持紙張內，主模式沿用頁面共用膠囊切換，放在紙張上方。 */}
        <div className="ex-notebook-data-controls">
          <SegmentedControl className="ex-notebook-data-kinds" fullWidth size="xs" value={kind} onChange={setKind} options={KINDS} />
        </div>

        {mode === "export" ? (
          <ExportPanel kind={kind} categories={categories} accounts={accounts} transactions={transactions} budgetRules={budgetRules} />
        ) : (
          <ImportPanel key={kind} kind={kind} categories={categories} accounts={accounts} onCategoriesChange={setCategories} />
        )}
      </NotebookSheet>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// 匯出
// ────────────────────────────────────────────────────────────────────────────

function ExportPanel({
  kind,
  categories,
  accounts,
  transactions,
  budgetRules,
}: {
  kind: DataKind;
  categories: CategoryDTO[];
  accounts: AccountDTO[];
  transactions: TransactionDTO[];
  budgetRules: BudgetRuleDTO[];
}) {
  // 起訖月份預設涵蓋「全部紀錄」，使用者改過才以他改的為準——只存「改成什麼」、
  // 沒改就現算，不用 effect 在資料回來時回頭塞 state（那會多一次重繪，而且跟使用者
  // 的手動修改搶著寫同一個欄位）。
  const [startOverride, setStartOverride] = useState<string | null>(null);
  const [endOverride, setEndOverride] = useState<string | null>(null);
  const bounds = recordMonthBounds(transactions);
  const start = startOverride ?? bounds.firstMonth ?? currentYearMonth();
  const end = endOverride ?? bounds.lastMonth ?? currentYearMonth();
  // 備份檔名的日期前綴，掛載時算一次固定住（render 當中讀時鐘是不純的）。
  const [backupStamp] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  });

  // 使用者把起訖拖反了就自動對調，不用擋下來要求重選。
  const [rangeStart, rangeEnd] = start <= end ? [start, end] : [end, start];
  const rows = useMemo(
    () => transactions.filter((t) => t.date.slice(0, 7) >= rangeStart && t.date.slice(0, 7) <= rangeEnd).sort((a, b) => (a.date < b.date ? -1 : 1)),
    [transactions, rangeStart, rangeEnd],
  );
  const total = rows.reduce((sum, t) => sum + t.amount, 0);
  const nameById = new Map(categories.map((c) => [c.id, c.name]));

  // 三份一起下載。檔名統一加上日期前綴，多備份幾次時排序起來就是時間序，不會互相蓋掉。
  // 瀏覽器對連續觸發的下載會做節流，所以每份之間隔一點點時間再觸發下一份。
  function handleDownloadAllCsv() {
    const allTx = [...transactions].sort((a, b) => (a.date < b.date ? -1 : 1));
    const files: [string, string][] = [
      [`${backupStamp}_收支分類.csv`, categoriesToCSV(categories)],
      [`${backupStamp}_預算設定.csv`, budgetRulesToCSV(budgetRules, nameById)],
      [`${backupStamp}_消費紀錄.csv`, transactionsToCSV(allTx, categories, accounts)],
    ];
    files.forEach(([name, csv], i) => {
      window.setTimeout(() => downloadCSV(name, csv), i * 400);
    });
  }

  function handleExport() {
    if (kind === "transactions") {
      downloadCSV(`消費紀錄_${rangeStart}_至_${rangeEnd}.csv`, transactionsToCSV(rows, categories, accounts));
    } else if (kind === "categories") {
      downloadCSV("收支分類.csv", categoriesToCSV(categories));
    } else {
      downloadCSV("預算設定.csv", budgetRulesToCSV(budgetRules, nameById));
    }
  }

  const count = kind === "transactions" ? rows.length : kind === "categories" ? categories.length : budgetRules.length;

  return (
    <div className="ex-notebook-data-panels">
      <NotebookSection appearance="bookmark" title={kind === "transactions" ? "選擇匯出期間" : "匯出資料"} icon={ICON_PATHS.settingCategories}>
        <CardBody className={`flex flex-col items-start ${kind === "transactions" ? "gap-4" : "gap-3"}`}>
          {kind === "transactions" && (
            <div className="ex-notebook-data-dates">
              <label className="flex flex-col gap-1.5">
                <span className={` ${text.muted}`}>起始月份</span>
                <DateField purpose="filter" value={start} onChange={setStartOverride} granularity="month" earliestRecordDate={bounds.earliestDate} />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className={` ${text.muted}`}>結束月份</span>
                <DateField purpose="filter" value={end} onChange={setEndOverride} granularity="month" earliestRecordDate={bounds.earliestDate} />
              </label>
            </div>
          )}

          <div className={kind === "transactions" ? "ex-notebook-data-summary py-3.5" : ""}>
            {kind === "transactions" && (
              <>
                <p className={text.muted}>
                  {rangeStart} ～ {rangeEnd}
                </p>
                <p className="mt-1 text-sm text-[#4A3B7C]">
                  共 <span className="font-medium tabular-nums">{rows.length}</span> 筆，合計{" "}
                  <span className="font-medium tabular-nums">{formatCurrency(total)}</span>
                </p>
              </>
            )}
            {kind === "categories" && (
              <p className="text-sm text-[#4A3B7C]">
                共 <span className="font-medium tabular-nums">{categories.length}</span> 個分類（含子項目）
              </p>
            )}
            {kind === "budgets" && (
              <p className="text-sm text-[#4A3B7C]">
                共 <span className="font-medium tabular-nums">{budgetRules.length}</span> 筆預算調整紀錄
              </p>
            )}
            <p className={`mt-1 ${text.faint}`}>{FIELD_HINT[kind]}</p>
          </div>

          <Button pressEffect={false} variant="confirm" onClick={handleExport} disabled={count === 0}>
            下載 CSV（{count} 筆）
          </Button>
          {count === 0 && <p className={text.muted}>目前沒有可以匯出的資料</p>}
        </CardBody>
      </NotebookSection>

      {/* 匯出三種 CSV：三份檔案一次下載，省得自己切三次分頁、也不會漏掉其中一份。
          一次觸發多個下載，瀏覽器可能會問「是否允許下載多個檔案」，這是正常的。 */}
      <NotebookSection appearance="bookmark" title="匯出三種 CSV" icon={ICON_PATHS.settingExport}>
        <CardBody className="flex flex-col items-start gap-3">
          <div>
            <p className={`mt-0.5 ${text.faint}`}>一次下載收支分類、預算設定與全部收支紀錄，共 3 份 CSV</p>
            <p className={`mt-2 ${text.faint}`}>不含帳戶類型、帳戶與期初餘額、轉帳、目標、固定收支、養成等資料，無法用這三份 CSV 完整還原帳本。</p>
          </div>
          {/* items-start＋按鈕自己的 inline-flex：不加的話 flex 直欄的 stretch 會把按鈕
              拉成整張卡片的寬度，一顆只有六個字的按鈕佔滿一整列看起來像一塊色條。 */}
          <Button pressEffect={false} variant="confirm" onClick={handleDownloadAllCsv}>下載三份 CSV</Button>
        </CardBody>
      </NotebookSection>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// 匯入
// ────────────────────────────────────────────────────────────────────────────

type Stage = "pick" | "preview" | "done";

/** 三種主檔的匯入共用同一個流程（選檔→預覽→確認匯入），只是解析器跟送出的 API 不同。
 *
 *  預覽把每一列分成三種：可以匯入、已經有了（略過）、格式有問題。中間那種不是錯誤——
 *  新帳號一進記帳本就自動建好一整套預設分類，把分類備份匯回新環境時幾乎每一列都會
 *  撞名，混進「有問題」裡會變成滿滿一片紅字，看起來像整個檔案壞掉。 */
function ImportPanel({
  kind,
  categories,
  accounts,
  onCategoriesChange,
}: {
  kind: DataKind;
  /** 分類還沒抓回來之前不能選檔案——那時候 categories 是空陣列，解析出來每一列都會
   *  說「找不到分類」，使用者只會覺得「第一次匯入失敗、再試一次就好了」。 */
  categories: CategoryDTO[];
  accounts: AccountDTO[];
  onCategoriesChange: (categories: CategoryDTO[]) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [stage, setStage] = useState<Stage>("pick");
  const [fileName, setFileName] = useState("");
  const [txResults, setTxResults] = useState<ImportRowResult[]>([]);
  const [catResults, setCatResults] = useState<CategoryImportRowResult[]>([]);
  const [budgetResults, setBudgetResults] = useState<BudgetRuleImportRowResult[]>([]);
  const [importedCount, setImportedCount] = useState(0);
  const [duplicateCount, setDuplicateCount] = useState(0);
  const [parseError, setParseError] = useState<string | null>(null);

  const results: { row: number; ok: boolean; skipped?: boolean; error?: string }[] =
    kind === "transactions" ? txResults : kind === "categories" ? catResults : budgetResults;
  const validCount = results.filter((r) => r.ok).length;
  const skipped = results.filter((r) => !r.ok && r.skipped);
  const problems = results.filter((r) => !r.ok && !r.skipped);

  function handleDownloadTemplate() {
    const label = KINDS.find((k) => k.value === kind)?.label ?? "資料";
    // 開頭加 UTF-8 BOM，不然 Windows 版 Excel 會把中文標頭猜成別的編碼變亂碼。
    downloadCSV(`${label}_範本.csv`, csvTemplate(kind));
  }

  async function handleFile(file: File) {
    setParseError(null);
    setFileName(file.name);
    const emptyMessage = "這個檔案裡沒有找到可以解析的資料列，確認一下格式是不是對的";
    try {
      const content = await file.text();
      if (kind === "transactions") {
        const { results } = parseTransactionsCSV(content, categories, accounts);
        if (results.length === 0) return setParseError(emptyMessage);
        setTxResults(results);
      } else if (kind === "categories") {
        const nameById = new Map(categories.map((c) => [c.id, c.name]));
        const { results } = parseCategoriesCSV(content, categories, nameById);
        if (results.length === 0) return setParseError(emptyMessage);
        setCatResults(results);
      } else {
        // 同名的子分類（像兩個大分類底下都有「其他」）在這裡以第一個為準；預算目前
        // 只設在大分類上，先不為了這個把 CSV 欄位改成完整路徑。
        const idByName = new Map<string, string>();
        for (const c of categories) if (!idByName.has(c.name)) idByName.set(c.name, c.id);
        const { results } = parseBudgetRulesCSV(content, idByName);
        if (results.length === 0) return setParseError(emptyMessage);
        setBudgetResults(results);
      }
      setStage("preview");
    } catch {
      setParseError("讀取檔案失敗，確認一下是不是 CSV 文字檔");
    }
  }

  async function importTransactions() {
    const rows = txResults.filter((r) => r.ok && r.transaction).map((r) => r.transaction);
    const data: { count?: number; duplicates?: number } = await expenseFetch("/api/expenses/transactions/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rows }),
    })
      .then((res) => res.json());
    setImportedCount(data.count ?? 0);
    setDuplicateCount(data.duplicates ?? 0);
  }

  // 逐筆依序 POST（不是 Promise.all 併發）：新分類的 order 是用當下已存在筆數算出來的，
  // 併發送出會拿到同一個 order。大分類一定要先建好，子分類才找得到 parentId，所以把
  // 沒有上層分類的列排前面再送。圖示會跟著 CSV 一起帶回去，留空的話後端補預設圖。
  async function importCategories() {
    const valid = catResults.flatMap((r) => (r.ok && r.category ? [r.category] : []));
    const ordered = [...valid.filter((c) => !c.parentName), ...valid.filter((c) => c.parentName)];
    let latest = categories;
    let created = 0;
    for (const item of ordered) {
      const parent = item.parentName ? latest.find((c) => !c.parentId && c.name === item.parentName && c.kind === item.kind) : undefined;
      if (item.parentName && !parent) continue; // 找不到上層分類就跳過，預覽階段已經提示過
      const data: { categories?: CategoryDTO[] } = await expenseFetch("/api/expenses/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: item.name, icon: item.icon || undefined, color: item.color, kind: item.kind, parentId: parent?.id }),
      })
        .then((res) => res.json());
      if (!data.categories) continue;
      latest = data.categories;
      created++;
    }
    onCategoriesChange(latest);
    setImportedCount(created);
    setDuplicateCount(0);
  }

  // 預算是用 (分類, 生效月份) 做 upsert，所以同一個組合重送只會覆蓋、不會變成兩筆。
  async function importBudgetRules() {
    const valid = budgetResults.flatMap((r) => (r.ok && r.rule ? [r.rule] : []));
    const idByName = new Map<string, string>();
    for (const c of categories) if (!idByName.has(c.name)) idByName.set(c.name, c.id);
    let created = 0;
    for (const item of valid) {
      const categoryId = idByName.get(item.categoryName);
      if (!categoryId) continue;
      const data: { rules?: BudgetRuleDTO[] } = await expenseFetch("/api/expenses/budgets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryId, effectiveFrom: item.effectiveFrom, amount: item.amount }),
      })
        .then((res) => res.json());
      if (data.rules) created++;
    }
    setImportedCount(created);
    setDuplicateCount(0);
  }

  async function handleConfirmImport() {
    if (kind === "transactions") await importTransactions();
    else if (kind === "categories") await importCategories();
    else await importBudgetRules();
    setStage("done");
  }

  function reset() {
    setStage("pick");
    setTxResults([]);
    setCatResults([]);
    setBudgetResults([]);
    setFileName("");
    setParseError(null);
    setDuplicateCount(0);
    if (fileRef.current) fileRef.current.value = "";
  }

  const unitLabel = UNIT_LABEL[kind];
  const doneLink = DONE_LINK[kind];

  if (stage === "preview") {
    return (
      <div className="flex flex-col gap-4">
        <Card appearance="notebook">
          <CardBody>
            <p className={`truncate ${text.body}`}>{fileName}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <p className="text-[#4A3B7C]">
                可匯入 <span className="font-medium text-[#2FAE82]">{validCount}</span> {unitLabel}
              </p>
              {skipped.length > 0 && (
                <p className="text-[#4A3B7C]">
                  已經有了 <span className="font-medium text-[#9C94C4]">{skipped.length}</span> 列
                </p>
              )}
              {problems.length > 0 && (
                <p className="text-[#4A3B7C]">
                  有問題 <span className="font-medium text-[#D1517E]">{problems.length}</span> 列
                </p>
              )}
            </div>
          </CardBody>
        </Card>

        {problems.length > 0 && (
          <Card appearance="notebook">
            <CardBody>
              <p className="text-sm font-medium text-[#D1517E]">以下資料列無法匯入，請依提示修正檔案後重試</p>
              <ul className="mt-2 flex flex-col divide-y divide-[#F2EEFA]">
                {problems.map((r) => (
                  <li key={r.row} className="py-2 text-sm text-[#4A3B7C]">
                    <span>第 {r.row} 列</span>
                    <span className={text.muted}>　{r.error}</span>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        )}

        {/* 已經有的那些另外列一張淡色的卡，不用紅字——這是正常結果，不是要使用者處理
            的問題。列數多的時候只給總數，不用把一整排「已經有了」攤開佔滿畫面。 */}
        {skipped.length > 0 && (
          <Card appearance="notebook">
            <CardBody>
              <p className={text.body}>有 {skipped.length} 列系統裡已經有了，會自動略過</p>
              <p className={`mt-1 ${text.faint}`}>{skipped.slice(0, 8).map((r) => r.error).join("、")}{skipped.length > 8 ? " …" : ""}</p>
            </CardBody>
          </Card>
        )}

        <div className="flex flex-wrap gap-3">
          <Button pressEffect={false} variant="secondary" onClick={reset}>
            重新選擇
          </Button>
          <Button pressEffect={false} variant="confirm" onClick={() => expenseEvent(handleConfirmImport)()} disabled={validCount === 0}>
            確認匯入 {validCount} 筆
          </Button>
        </div>
      </div>
    );
  }

  if (stage === "done") {
    return (
      <Card appearance="notebook">
        <CardBody className="flex flex-col items-start gap-3">
          <p className={text.body}>
            已匯入 {importedCount} {unitLabel}
          </p>
          {duplicateCount > 0 && <p className={text.faint}>其中 {duplicateCount} 筆與現有紀錄完全相同，已自動略過</p>}
          <div className="flex flex-wrap gap-3">
            <Button pressEffect={false} variant="secondary" onClick={reset}>
              再匯入一次
            </Button>
            <ButtonLink pressEffect={false} variant="confirm" href={doneLink.href}>{doneLink.label}</ButtonLink>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <NotebookSection appearance="bookmark" title="選擇 CSV 檔案">
      {/* items-start＋靠左：這張卡是「準備要做一件事」的說明，不是成果頁。置中又配
          一顆大圖示會讓它看起來像空狀態插圖，而且說明文字一置中就很難掃讀。 */}
      <CardBody className="flex flex-col items-start gap-4">
        <ol className="flex list-decimal flex-col pl-4.5 text-xs font-normal text-[#9C94C4] leading-relaxed">
            {FORMAT_HINT[kind].map((line) => (
              <li key={line}>{line}</li>
            ))}
        </ol>
        <div className="flex flex-wrap items-center gap-3">
          <Button pressEffect={false} variant="confirm" onClick={() => fileRef.current?.click()}>選擇檔案</Button>
          {/* 還沒有任何資料時，先下載範本在試算表裡排好再匯入，比在手機上一個一個
              點彈窗建立快得多；範本裡的範例列可以直接改成自己的資料。 */}
          <button type="button" onClick={handleDownloadTemplate} className="text-xs font-medium text-[#9C94C4] hover:underline">
            下載範本 CSV
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        {parseError && <p className="text-sm text-[#D1517E]">{parseError}</p>}
      </CardBody>
    </NotebookSection>
  );
}
