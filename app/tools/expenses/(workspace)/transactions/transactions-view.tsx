"use client";

import { FieldLabel } from "@/components/expenses/field-label";

import { FilterSummary } from "@/components/expenses/filter-summary";

import { expenseFetch } from "@/lib/expenses/request";

import { useState } from "react";
import { FaIcon } from "@/components/expenses/fa-icon";
import { SelectionBar, SelectionDot, SelectionToggle, useSelection } from "@/components/expenses/selection-bar";
import { ConfirmModal } from "@/components/expenses/confirm-modal";
import { useBusy } from "@/components/expenses/busy";
import { TRASH_RESTORE_NOTE } from "@/lib/expenses/trash";
import { useRouter, useSearchParams } from "next/navigation";
import { SegmentedControl } from "@/components/expenses/button";
import { StickyToolbar } from "@/components/expenses/sticky-toolbar";
import { Card, CardBody } from "@/components/expenses/card";
import { ListCard, ListItem } from "@/components/expenses/list-row";
import { OptionGrid } from "@/components/expenses/option-grid";
import { LineIconButton } from "@/components/expenses/line-icon-button";
import { TransactionRowLabel } from "@/components/expenses/transaction-row-label";
import { text, spacing } from "@/components/expenses/theme";
import { DateFilterPicker } from "@/components/expenses/date-filter-picker";
import { NotebookSheet } from "@/components/expenses/notebook";
import { PageHeader } from "@/components/expenses/page-header";
import { TOAST, useToast } from "@/components/expenses/toast";
import { useUndoDelete } from "@/components/expenses/use-undo-delete";
import { useBulkEdit } from "@/components/expenses/use-bulk-edit";
import { useDateFilter } from "@/components/expenses/date-filter-context";
import { TransactionModal, type TransactionModalDraft } from "@/components/expenses/transaction-modal";
import { FloatingAddButton } from "@/components/expenses/floating-add-button";
import { AiEntryButton } from "@/components/expenses/ai/ai-entry-button";
import { BreakdownToggle, TransactionBreakdown } from "@/components/expenses/transaction-breakdown";
import { dateFilterRange, inDateRange } from "@/lib/expenses/date-filter";
import { Modal, FilterModalFooter, fieldInputClass } from "@/components/expenses/modal";
import {
  categoryById,
  categoryColorClass,
  categoryPath,
  topLevelCategories,
  topLevelCategoryId,
  type CategoryDTO,
  type CategoryKind,
} from "@/lib/expenses/categories";
import {
  totalsForRange,
  transactionDisplayName,
  type TransactionDTO,
} from "@/lib/expenses/transactions";
import { type AccountDTO } from "@/lib/expenses/accounts";
import { type AccountTypeDTO } from "@/lib/expenses/account-types";
import { type TransferDTO } from "@/lib/expenses/transfers";
import { amountRangeError } from "@/lib/expenses/amount-filter";
import { formatCurrency, formatDateWithWeekday } from "@/lib/format";

function matchesQuery(t: TransactionDTO, categories: CategoryDTO[], query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [t.note, categoryPath(categories, t.categoryId), t.date].filter(Boolean).join(" ").toLowerCase();
  return haystack.includes(q);
}

/** 收支紀錄頁。資料都是 page.tsx 在伺服器上讀好傳進來的，所以沒有「載入中」這個狀態，
 *  也不需要骨架。 */
export function TransactionsView({
  initialCategories,
  initialTransactions,
  /** 這三份只用來顯示帳戶名稱／圖示跟混進轉帳列，這一頁不會改它們。 */
  accounts,
  accountTypes,
  transfers,
  aiEnabled,
}: {
  initialCategories: CategoryDTO[];
  initialTransactions: TransactionDTO[];
  accounts: AccountDTO[];
  accountTypes: AccountTypeDTO[];
  transfers: TransferDTO[];
  /** 要不要顯示 AI 記帳的入口（見 lib/expenses/settings.server.ts）。 */
  aiEnabled: boolean;
}) {
  const { filter } = useDateFilter();
  // 首頁那幾個區塊的「查看全部」會帶 ?kind=收入 過來、點某一類的列會再多帶
  // &categoryId=xxx，直接幫使用者切到對的分頁並且篩好分類，不用進來之後再點一次。
  const searchParams = useSearchParams();
  const router = useRouter();
  const requestedEditId = searchParams.get("edit") ?? "";
  const initialKind: CategoryKind = searchParams.get("kind") === "收入" ? "收入" : "支出";
  // ?month=YYYY-MM 不在這裡處理——它要在伺服器算繪的那一輪就生效，所以讀的地方是
  // DateFilterProvider 的 useState 初始值（見 date-filter-context.tsx）。
  const showToast = useToast();
  const runBusy = useBusy();
  const showDeleteToast = useUndoDelete();
  // 編輯交易的彈窗裡可以順手建一個新分類（onCategoriesChange），所以分類要是 state。
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);
  const [transactions, setTransactions] = useState<TransactionDTO[]>(initialTransactions);
  const [query, setQuery] = useState("");
  // 搜尋預設只找「現在看的這段期間」，按了提示裡那顆按鈕才翻遍所有日期。
  // 無條件搜全部日期的話，期間按鈕寫著 2027、清單卻跳出 2026 的紀錄，
  // 畫面上兩個地方講的事是矛盾的。
  const [searchAllDates, setSearchAllDates] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string[] | null>(null);
  const [kind, setKind] = useState<CategoryKind>(initialKind);
  // 只看某一個大分類（含它的子分類）的篩選，空字串＝全部分類。
  // 只看哪幾個大分類（含各自的子分類）；空陣列＝全部。複選而不是單選——「這個月餐飲
  // 加交通總共花多少」這種問題，單選一次只能看一邊，得自己把兩個數字加起來。
  //
  // ?category=<分類 id> 會先幫你勾好一個：首頁的「收入來源」「預算支出」每一列
  // 點進來時帶的（見 dashboard-view.tsx）——點的是「餐飲 1,350」那一列，進來却看到
  // 整個月所有分類的支出，跟剛剛點的東西對不起來。可以改、可以按「清除」，
  // 条件列本來就寫在清單正上方，不會變成一個看不見的篩選。
  //
  // 子分類的 id 也接受，一律收斂成它的大分類：比對的是大分類（inCategoryFilter），
  // 直接塞子分類 id 會一筆都篩不到。分類已經被刪掉的網址則當沒篩。
  const [categoryFilters, setCategoryFilters] = useState<string[]>(() => {
    const requested = searchParams.get("category") ?? "";
    if (!requested) return [];
    const topId = topLevelCategoryId(initialCategories, requested);
    return initialCategories.some((c) => c.id === topId) ? [topId] : [];
  });
  const [filterOpen, setFilterOpen] = useState(false);
  // 金額區間篩選（字串是因為使用者可能只填一邊）——翻舊帳時「我記得那筆大概一兩萬」
  // 比關鍵字好用，備註常常根本沒打。
  const [unassignedOnly, setUnassignedOnly] = useState(false);
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [validAmounts, setValidAmounts] = useState({ min: "", max: "" });
  const [filterSnapshot, setFilterSnapshot] = useState({ categoryFilters, unassignedOnly, minAmount, maxAmount, validAmounts });
  function openFilters() { setFilterSnapshot({ categoryFilters, unassignedOnly, minAmount, maxAmount, validAmounts }); setFilterOpen(true); }
  function cancelFilters() { setCategoryFilters(filterSnapshot.categoryFilters); setUnassignedOnly(filterSnapshot.unassignedOnly); setMinAmount(filterSnapshot.minAmount); setMaxAmount(filterSnapshot.maxAmount); setValidAmounts(filterSnapshot.validAmounts); setFilterOpen(false); }
  const amountError = amountRangeError(minAmount, maxAmount);
  function changeAmountRange(min: string, max: string) {
    setMinAmount(min);
    setMaxAmount(max);
    if (!amountRangeError(min, max)) setValidAmounts({ min, max });
  }
  function closeFilters() {
    // 遮罩／關閉仍可離開，但捨棄無效草稿，不把它變成實際條件。
    if (amountError) { setMinAmount(validAmounts.min); setMaxAmount(validAmounts.max); }
    setFilterOpen(false);
  }
  // 哪幾筆的明細是展開的——預設全部收起來，只有有明細的那幾筆才看得到展開箭頭。
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  // 這頁現在只處理既有紀錄的編輯（新增交易改到首頁的浮動按鈕），所以只需要存「正在編輯
  // 哪一筆」，不用再分 create/edit 兩種模式。
  const [modal, setModal] = useState<TransactionDTO | null>(() => initialTransactions.find(t => t.id === requestedEditId) ?? null);
  const [appliedEditId, setAppliedEditId] = useState(requestedEditId);
  if (appliedEditId !== requestedEditId) {
    setAppliedEditId(requestedEditId);
    setModal(transactions.find(t => t.id === requestedEditId) ?? null);
  }
  function closeEdit() {
    setModal(null);
    if (requestedEditId) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("edit");
      router.replace("/tools/expenses/transactions?" + params.toString(), { scroll: false });
    }
  }
  const [addOpen, setAddOpen] = useState(false);
  const isSearching = query.trim().length > 0;
  const range = dateFilterRange(filter);

  const inKind = (t: TransactionDTO) => (categoryById(categories, t.categoryId)?.kind ?? "支出") === kind;
  const totals = totalsForRange(transactions, categories, range);

  // 分類篩選比對的是「頂層分類」，所以選「餐飲」時連它底下的子分類（早餐…）也會留下來。
  const inCategoryFilter = (t: TransactionDTO) =>
    categoryFilters.length === 0 || categoryFilters.includes(topLevelCategoryId(categories, t.categoryId));

  // 空字串＝那一邊不設限；填了不是數字的東西也當成沒設限，不要讓清單忽然全空。
  const minNum = Number(validAmounts.min);
  const maxNum = Number(validAmounts.max);
  const hasMin = validAmounts.min.trim() !== "" && Number.isFinite(minNum);
  const hasMax = validAmounts.max.trim() !== "" && Number.isFinite(maxNum);
  const inAmountFilter = (t: TransactionDTO) => (!hasMin || t.amount >= minNum) && (!hasMax || t.amount <= maxNum);
  // 「只看未指定帳戶的」——刪掉帳戶之後那些紀錄會變成不指定帳戶（見刪除帳戶的確認文案），
  // 散在清單裡沒有任何辦法一次撈出來重新歸帳。帳戶被刪掉但 accountId 還留著的孤兒紀錄
  // 也算進來，它們一樣掛不到任何帳戶上。
  const accountIds = new Set(accounts.map((a) => a.id));
  const inAccountFilter = (t: TransactionDTO) => !unassignedOnly || !t.accountId || !accountIds.has(t.accountId);
  const filterCount = (categoryFilters.length > 0 ? 1 : 0) + (hasMin || hasMax ? 1 : 0) + (unassignedOnly ? 1 : 0);
  // 目前生效的條件，一個一個寫成人看得懂的短句。
  //
  // 為什麼需要：條件是在彈窗裡設的，關掉彈窗之後畫面上唯一的線索是日期旁邊那顆篩選
  // 圖示變紫色——看到一份「怎麼只有三筆」的清單時，很難聯想到是自己上次留下來的條件
  // 在作用，更不會記得當初設了什麼。把條件攤在清單正上方，順便給一顆「清除」。
  const filterLabels = [
    categoryFilters.length > 0
      ? categoryFilters.map((id) => categories.find((c) => c.id === id)?.name ?? "某個分類").join("、")
      : null,
    unassignedOnly ? "未指定帳戶" : null,
    hasMin && hasMax ? `${formatCurrency(minNum)}–${formatCurrency(maxNum)}` : hasMin ? `${formatCurrency(minNum)} 以上` : hasMax ? `${formatCurrency(maxNum)} 以下` : null,
  ].filter((l): l is string => l !== null);

  /** 一次清掉所有條件——一個一個回彈窗關很煩，而且容易漏掉其中一個還在作用。 */
  function clearFilters() {
    setCategoryFilters([]);
    setUnassignedOnly(false);
    setMinAmount("");
    setMaxAmount("");
    setValidAmounts({ min: "", max: "" });
  }

  /** 「除了日期以外的所有條件」：關鍵字加彈窗裡那幾個。跟日期分開寫是因為要拿同
   *  一組條件去數「期間之外還有幾筆」。 */
  const matchesConditions = (t: TransactionDTO) =>
    matchesQuery(t, categories, query) && inCategoryFilter(t) && inAmountFilter(t) && inAccountFilter(t);

  // 期間內符合條件的那幾筆。totals 已經按期間跟收支分好（totalsForRange）。
  const periodRows = totals[kind === "支出" ? "expenseTx" : "incomeTx"].filter(matchesConditions);
  // 期間之外還有幾筆符合的——只在搜尋時有意義：沒搜尋的時候「點期間就是要只看這段」，
  // 不需要再提醒別的月份有資料。搜尋時則相反：翻舊帳很常是「不記得是哪一天」，
  // 所以要告訴他「這段期間沒有，別的日期有 N 筆」，而不是掉下一句「找不到」。
  const outsideRows = isSearching
    ? transactions.filter((t) => inKind(t) && !inDateRange(t.date, range) && matchesConditions(t))
    : [];
  const showAllDates = isSearching && searchAllDates;

  const rows = (showAllDates ? [...periodRows, ...outsideRows] : periodRows).sort((a, b) => (a.date < b.date ? 1 : -1));

  const total = rows.reduce((sum, t) => sum + t.amount, 0);
  // 這一頁刻意不做跟上一期的比較：它是「翻這段期間的每一筆」的地方，合計卡只負責講
  // 這段期間總共多少。期間之間的漲跌要看就去報表頁，比較基準的選擇器也只留在那裡。

  // 多選刪除：可以選的就是「現在畫面上這批」（已經過分頁、搜尋、篩選），全選才不會把
  // 看不到的紀錄也一起選進來——跟收支分類頁同一套（見 selection-bar.tsx）。
  const selection = useSelection(rows.map((t) => t.id));
  // 多選之後的「改帳戶／改分類」整套（兩顆按鈕＋三個彈窗）跟帳戶明細頁共用同一份。
  const bulkEdit = useBulkEdit({
    transactions,
    categories,
    accounts,
    accountTypes,
    transfers,
    selectedIds: selection.selectedIds,
    kind,
    onUpdated: setTransactions,
    onDone: selection.exit,
  });

  // 依日期分組，App 常見的「日期當小標題」條列方式；搜尋時日期標題本身就能告訴使用者是哪個時間。
  const groups = new Map<string, typeof rows>();
  for (const t of rows) {
    const list = groups.get(t.date) ?? [];
    list.push(t);
    groups.set(t.date, list);
  }

  function toggleExpanded(id: string) {
    setExpandedIds((set) => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleSave(draft: TransactionModalDraft) {
    if (!modal) return;
    const data: { transactions?: TransactionDTO[] } = await expenseFetch("/api/expenses/transactions", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: modal.id, ...draft }),
    })
      .then((res) => res.json());
    if (data.transactions) setTransactions(data.transactions);
    showToast(TOAST.saved);
    closeEdit();
  }

  async function handleCreate(draft: TransactionModalDraft) {
    const data: { transactions?: TransactionDTO[] } = await expenseFetch("/api/expenses/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    })
      .then((res) => res.json());
    if (data.transactions) setTransactions(data.transactions);
    showToast(TOAST.created);
    setAddOpen(false);
  }

  async function handleDelete() {
    if (!modal) return;
    const data: { transactions?: TransactionDTO[]; trashId?: string } = await runBusy("刪除中…", () =>
      expenseFetch(`/api/expenses/transactions?id=${modal.id}`, { method: "DELETE", allowConflict: true })
        .then((res) => res.json()),
    );
    if (data.transactions) setTransactions(data.transactions);
    // 提示上帶一顆「復原」。錯過了也沒關係，東西在「設定 › 最近刪除」裡。
    showDeleteToast(data.trashId, async () => {
      const latest: { transactions?: TransactionDTO[] } = await expenseFetch("/api/expenses/transactions").then((r) => r.json());
      if (latest.transactions) setTransactions(latest.transactions);
    });
    closeEdit();
  }

  // 逐筆依序 DELETE：API 一次只收一個 id，而且每次都回傳最新的完整清單，照順序打完
  // 最後那一份就是正確的結果（併發送出的話回傳順序不保證，可能拿到中間狀態）。
  async function handleBulkDelete() {
    await runBusy("刪除中…", () => bulkDelete());
  }

  /** 逐筆依序 DELETE——API 一次只收一個 id，而且每次都回傳最新的完整清單。 */
  async function bulkDelete() {
    let latest = transactions;
    const trashIds: (string | undefined)[] = [];
    for (const id of selection.selectedIds) {
      const data: { transactions?: TransactionDTO[]; trashId?: string } = await expenseFetch(`/api/expenses/transactions?id=${id}`, { method: "DELETE", allowConflict: true })
        .then((res) => res.json());
      if (data.transactions) latest = data.transactions;
      trashIds.push(data.trashId);
    }
    setTransactions(latest);
    // 多選刪除講清楚刪了幾筆——按下去之前選的是一整批，只說「刪除成功」看不出有沒有漏。
    // 復原會把這一批全部拿回來（見 useUndoDelete）。
    showDeleteToast(
      trashIds,
      async () => {
        const fresh: { transactions?: TransactionDTO[] } = await expenseFetch("/api/expenses/transactions").then((r) => r.json());
        if (fresh.transactions) setTransactions(fresh.transactions);
      },
      `刪除成功，共 ${selection.selectedIds.size} 筆`,
    );
    setDeleteConfirm(null);
    selection.exit();
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 標題在左、日期膠囊跟圖示在右，同一列——跟報表頁同一個 PageHeader（那邊是
          「報表」＋日期），兩頁的開頭才是同一種版型。篩選圖示掛在日期那一組的最右邊：
          期間跟篩選條件都是「這份清單要看什麼」，擺一起就不用為了一顆按鈕再多一排。
          有設條件時圖示轉紫（跟分類的名稱一起顯示在彈窗裡），一眼看得出清單是被篩過的。 */}
      <PageHeader
        title="明細"
        flush
        actions={
          <DateFilterPicker records={transactions}
            actions={
              <LineIconButton
                icon="filter"
                active={filterCount > 0}
                onClick={openFilters}
                aria-label={filterCount > 0 ? `篩選（${filterCount} 個條件）` : "篩選"}
                title="篩選"
              />
            }
          />
        }
      />

      {/* 這一頁本來只能編輯既有紀錄，要新增得先回首頁——但看著清單想到「啊還有一筆沒記」
          才是最常見的時機。跟首頁同一顆浮動鈕、同一個彈窗。 */}
      <FloatingAddButton onClick={() => setAddOpen(true)} label="新增收支紀錄" />
      {/* AI 記帳疊在＋上面。不想要的話刪這一行＋刪 components/expenses/ai/ 就乾淨了。 */}
      <AiEntryButton
        enabled={aiEnabled}
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        transfers={transfers}
        onCommitted={setTransactions}
        onCategoriesChange={setCategories}
      />

      {/* key 跟著開關變動＝每次打開都是一個乾淨的彈窗，不會留著上一筆填過的內容。 */}
      <TransactionModal
        key={addOpen ? "add-open" : "add-closed"}
        open={addOpen}
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        transfers={transfers}
        defaultKind={kind}
        onClose={() => setAddOpen(false)}
        onSave={handleCreate}
        onCategoriesChange={setCategories}
      />

      <TransactionModal
        key={modal ? modal.id : "closed"}
        open={modal !== null}
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        transfers={transfers}
        defaultKind={kind}
        initial={modal ?? undefined}
        onClose={closeEdit}
        onSave={handleSave}
        onDelete={handleDelete}
        onCategoriesChange={setCategories}
      />

      {/* 篩選條件有兩種（分類、金額區間），所以點了不會立刻關窗——要讓使用者兩個都設完
          按「完成」關閉；條件即時生效。「全部」是格子裡的第一格，跟其他分類長得一樣（跟新增交易彈窗的
          「＋新增」同一個位置、同一種形狀），不另外佔一整列。 */}
      <Modal
        open={filterOpen}
        onClose={cancelFilters}
        title="篩選"
        footer={<FilterModalFooter onCancel={cancelFilters} onClose={closeFilters} completeDisabled={!!amountError} hasFilters={filterCount > 0 || minAmount !== "" || maxAmount !== ""} onClear={clearFilters} />}
      >
        <div className="flex flex-col gap-1.5">
          <FieldLabel as="p">分類（可複選）</FieldLabel>
          {/* 跟新增收支紀錄的分類格子同一顆 OptionGrid：選中的那一格是「亮的那一個」，
              沒選中的淡掉，不另外畫外框或色環。本來這裡是手刻的一份，用 ring 當選中
              狀態——同一個工具裡「挑分類」這件事不該有兩種長相。
              「全部」放在第一格（OptionGrid 的 addSlot 位置，跟新增那邊的「＋新增」
              同一個位置），它是「把選擇清空」不是另一個可以被選起來的分類。 */}
          <OptionGrid
            multiple
            options={topLevelCategories(categories, kind).map((c) => ({
              id: c.id,
              name: c.name,
              icon: c.icon,
              colorClass: categoryColorClass[c.color],
            }))}
            values={categoryFilters}
            onToggle={(id) => setCategoryFilters((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))}
            leadingSlot={{
              icon: "/expenses/income-category-all.png",
              name: "全部",
              active: categoryFilters.length === 0,
              onClick: () => setCategoryFilters([]),
            }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          {/* 刪掉帳戶之後，掛在上面的紀錄會變成「不指定帳戶」。沒有這個開關的話，那些
              紀錄就散在清單裡撈不出來，也沒辦法一次改掛到別的帳戶。 */}
          <FieldLabel as="p">帳戶</FieldLabel>
          <button
            type="button"
            onClick={() => setUnassignedOnly((v) => !v)}
            className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
              unassignedOnly ? "border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]" : "border-[#ECE4FA] bg-white text-[#4A3B7C]"
            }`}
          >
            只看未指定帳戶的紀錄
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel as="p">金額範圍</FieldLabel>
          <div className="flex items-center gap-2">
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={minAmount}
              onChange={(e) => changeAmountRange(e.target.value, maxAmount)}
              aria-invalid={!!amountError}
              aria-describedby={amountError ? "amount-range-error" : undefined}
              placeholder="最小值"
              className={`${fieldInputClass} min-w-0 flex-1`}
            />
            <span className="shrink-0 text-[#C7BFE6]">～</span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={maxAmount}
              onChange={(e) => changeAmountRange(minAmount, e.target.value)}
              aria-invalid={!!amountError}
              aria-describedby={amountError ? "amount-range-error" : undefined}
              placeholder="最大值"
              className={`${fieldInputClass} min-w-0 flex-1`}
            />
          </div>
          {amountError && <p id="amount-range-error" role="alert" className={text.fieldError}>{amountError}</p>}
        </div>
      </Modal>

      {/* 支出／收入切換跟多選排同一列。篩選本來也在這一列，改成圖示之後搬去日期那一排
          （見上面的 DateFilterPicker actions）。
          整塊釘在卡片頂端（含底下的選取工具列）：清單長的時候勾完最下面那幾筆，
          「刪除／修改分類」在最上面要滑很久才按得到（見 StickyToolbar）。 */}
      <StickyToolbar appearance="notebook">
      <div className="flex items-center gap-2">
        {/* 選中色跟報表頁那組主分頁同一個（實心紫白字，見 theme.ts 的 activeSolid）
            ——兩頁的「支出／收入」是同一件事，不該一邊白底紫字、一邊實心紫。 */}
        <SegmentedControl
          value={kind}
          onChange={(next) => {
            if (next === kind) return;
            setKind(next);
            // 收入與支出是不同分類樹；跨類型保留舊分類會把清單篩成空白。
            setCategoryFilters([]);
          }}
          options={[
            { value: "支出", label: "支出" },
            { value: "收入", label: "收入" },
          ]}
        />
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <SelectionToggle selecting={selection.selecting} onToggle={selection.toggleMode} />
        </div>
      </div>

      {selection.selecting && (
        <SelectionBar
          count={selection.selectedIds.size}
          total={selection.total}
          // 只有列交易的頁面有批次改資料的動作：分類、帳戶類型那幾頁管的是「定義」，
          // 一批一批改的需求不存在。
          actions={bulkEdit.actions}
          pending={bulkEdit.pending}
          onToggleAll={selection.toggleAll}
          onDelete={() => setDeleteConfirm([...selection.selectedIds])}
        />
      )}
      </StickyToolbar>

      {/* 搜尋列貼著清單：它篩的是下面那份清單，擺在整頁最上面（日期篩選器之上）看起來
          像是跟期間同一組設定。 */}
      <NotebookSheet>
        <div className="ex-paper-surface flex items-center gap-2 px-4 py-2.5">
          {/* 跟搭乘車同一套 Font Awesome 實心圖（那邊的鉛筆是 fa-pen），emoji 在不同
              平台長得不一樣、線條粗細也跟整頁的圖示對不上。 */}
          <FaIcon icon="magnifying-glass" size={14} className="shrink-0 text-[#9C94C4]" />
          <input
            type="search"
            aria-label="搜尋備註或分類名稱"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              // 清空關鍵字就回到「只看這段期間」：下一次搜尋是新的問題，不該沿用上一次
              // 展開到全部日期的狀態（那會變成「為什麼這次一開始就搜到別的年」）。
              if (e.target.value.trim() === "") setSearchAllDates(false);
            }}
            placeholder="搜尋備註、分類名稱⋯"
            className="ex-search-input min-w-0 w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]"
          />
          {query.length > 0 && <button type="button" aria-label="清除搜尋" className="grid size-5 shrink-0 place-items-center text-[#9C94C4]" onClick={() => { setQuery(""); setSearchAllDates(false); }}><FaIcon icon="xmark" size={12} /></button>}
        </div>

        {bulkEdit.element}

        <ConfirmModal
          open={deleteConfirm !== null}
          title={`刪除 ${deleteConfirm?.length ?? 0} 筆紀錄`}
          message={`確定要刪除選取的紀錄嗎？${TRASH_RESTORE_NOTE}`}
          confirmLabel="刪除"
          onClose={() => setDeleteConfirm(null)}
          onConfirm={handleBulkDelete}
        />

          {/* 搜尋仍套用分類、金額與帳戶條件，摘要持續顯示避免隱藏生效條件。 */}
          {filterLabels.length > 0 && (
            <FilterSummary summary={filterLabels.join("・")} count={rows.length} onClear={clearFilters} />
          )}

          {isSearching ? (
            // 搜尋摘要與跨日期捷徑分列，避免寬度較大時跑到同一行。
            <div className="flex flex-col items-start gap-1 px-1">
              <p className={text.muted}>
                {showAllDates
                  ? `已翻過所有日期，找到 ${rows.length} 筆「${query.trim()}」的${kind}紀錄。`
                  : `這段期間有 ${rows.length} 筆「${query.trim()}」的${kind}紀錄。`}
              </p>
              {/* 期間之外真的有東西的時候才出現。數字寫在按鈕上：「搜全部日期」按下去前
                  不知道有沒有用，「其他日期還有 3 筆」就知道。 */}
              {outsideRows.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchAllDates((v) => !v)}
                  className="text-xs text-[#8A7CEE] underline underline-offset-2"
                >
                  {showAllDates ? "只看這段期間" : `其他日期還有 ${outsideRows.length} 筆`}
                </button>
              )}
            </div>
          ) : (
            rows.length > 0 && (
              <Card appearance="paper">
                <CardBody className="py-3.5">
                  <p className={text.muted}>共{kind === "支出" ? "花費" : "收入"}</p>
                  <p className={`mt-0.5 ${text.statValue}`}>{formatCurrency(total)}</p>
                </CardBody>
              </Card>
            )
          )}

          {rows.length === 0 ? (
            <Card appearance="paper">
              <CardBody className={`py-6 text-center ${text.muted}`}>
                {/* 有條件在作用時不能寫成「這段期間還沒有支出紀錄」——剛批次改完帳戶的人
                    會以為資料被改不見了，其實只是不符合「只看未指定帳戶」了。 */}
                {isSearching
                  ? outsideRows.length > 0
                    ? // 這段期間沒有、別的日期有——不能寫成「試試其他關鍵字」，關鍵字沒打錯，
                      // 只是東西不在這一期，要看就按上面那顆「其他日期還有 N 筆」。
                      "這段期間沒有符合的紀錄"
                    : "找不到符合的紀錄，試試其他關鍵字"
                  : filterLabels.length > 0
                    ? "沒有符合篩選條件的紀錄"
                    : `所選期間尚無${kind}紀錄`}
              </CardBody>
            </Card>
          ) : (
            <div className={`flex flex-col ${spacing.section}`}>
              {[...groups.entries()].map(([date, items]) => (
                <div key={date}>
                  {/* 日期右邊掛當天的小計——只有「這段期間總共花多少」的話，要知道某一天花了
                      多少還得自己把那幾列加起來。金額的正負號跟下面每一列一致。 */}
                  <div className="mb-1.5 flex items-baseline justify-between gap-2 px-1">
                    <p className={` ${text.muted}`}>{formatDateWithWeekday(date)}</p>
                    {/* 跟左邊的日期同一個字級字色——當天小計是這一組的標頭資訊，不是要跟
                        下面每一列的金額搶眼睛。 */}
                    <p className={` tabular-nums ${text.muted}`}>
                      {kind === "收入" ? "＋" : "－"}
                      {formatCurrency(items.reduce((sum, t) => sum + t.amount, 0))}
                    </p>
                  </div>
                  <ListCard appearance="paper">
                    {items.map((t) => {
                      const category = categoryById(categories, t.categoryId);
                      const breakdown = t.breakdown ?? [];
                      const expanded = expandedIds.has(t.id);
                      return (
                        <div key={t.id}>
                          {/* 選取模式時整一列就是一個勾選目標：圓點、圖示、名稱、金額全部
                              包在同一顆按鈕裡（圓點只是指示器，見 SelectionDot）。本來圓點
                              掛在按鈕外面，點它完全沒反應——而它看起來最像 checkbox，所以
                              大家第一下都點那裡。role/aria-checked 也一起補上，不然螢幕
                              報讀器讀不出這一列有沒有被選。 */}
                          <ListItem
                            appearance="paper"
                            role={selection.selecting ? "checkbox" : undefined}
                            aria-checked={selection.selecting ? selection.selectedIds.has(t.id) : undefined}
                            onClick={() => (selection.selecting ? selection.toggle(t.id) : setModal(t))}
                            trailing={!selection.selecting && breakdown.length > 0 ? <BreakdownToggle expanded={expanded} onClick={() => toggleExpanded(t.id)} /> : undefined}
                          >
                              {selection.selecting && <SelectionDot selected={selection.selectedIds.has(t.id)} />}
                              <TransactionRowLabel
                                appearance="paper"
                                icon={category?.icon ?? ""}
                                iconClassName={category ? categoryColorClass[category.color] : undefined}
                                demoSource={t.demoSource}
                                title={transactionDisplayName(t, categories)}
                                subtitle={categoryPath(categories, t.categoryId)}
                              />
                              {/* 只有金額，不再掛「記完之後帳戶剩多少」那行小字：那是
                                  帳戶的餘額，要看哪個戶頭剩多少去帳戶總表，列在每一筆
                                  消費旁邊只是讓每一列都多一行雜訊。 */}
                              <span className={`shrink-0 tabular-nums font-bold text-[#4A3B7C] ${kind === "收入" ? "text-[#2FAE82]" : ""}`}>
                                {kind === "收入" ? "＋" : "－"}
                                {formatCurrency(t.amount)}
                              </span>

                          </ListItem>
                          {!selection.selecting && expanded && breakdown.length > 0 && <TransactionBreakdown appearance="paper" items={breakdown} />}
                        </div>
                      );
                    })}
                  </ListCard>
                </div>
              ))}
            </div>
          )}
      </NotebookSheet>
    </div>
  );
}
