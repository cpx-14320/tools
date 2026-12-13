"use client";

import { expenseFetch, expenseEvent } from "@/lib/expenses/request";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ConfirmModal } from "@/components/expenses/confirm-modal";
import { MonthFilterPicker } from "@/components/expenses/date-filter-picker";
import { EmptyListCard, ListCard, ListItem, ListRow } from "@/components/expenses/list-row";
import { Card, CardBody } from "@/components/expenses/card";
import { FloatingAddButton } from "@/components/expenses/floating-add-button";
import { NotebookHeader, NotebookSheet, NotebookHeading } from "@/components/expenses/notebook";
import { PetOsBubble } from "@/components/expenses/pet-os-bubble";
import { AiEntryButton } from "@/components/expenses/ai/ai-entry-button";
import { ExpandToggle, PREVIEW_COUNT } from "@/components/expenses/expand-toggle";
import { HiddenAmountsToggle, useHiddenAmounts } from "@/components/expenses/hidden-amounts";
import { ListProgressRow } from "@/components/expenses/list-progress-row";
import { GoalModal, type GoalModalDraft } from "@/components/expenses/goal-modal";
import { useUndoDelete } from "@/components/expenses/use-undo-delete";
import { TransactionModal, type TransactionModalDraft } from "@/components/expenses/transaction-modal";
import { text, spacing } from "@/components/expenses/theme";
import { KpiLabel } from "@/components/expenses/kpi-card";
import { ICON_PATHS } from "@/components/expenses/icon-paths";
import { TOAST, useToast } from "@/components/expenses/toast";
import { dateFilterRange, defaultDateFilter, groupByDate, limitDateGroups, referenceYearMonth, shiftDays } from "@/lib/expenses/date-filter";
import { TransactionRowLabel } from "@/components/expenses/transaction-row-label";
import { categoryById, categoryColorClass, categoryFillClass, categoryPath, displayCategoryOf, topLevelCategories, type CategoryDTO } from "@/lib/expenses/categories";
import {
  totalsForRange,
  categoryBreakdown,
  incomeBreakdown,
  budgetSummary,
  transactionDisplayName,
  type TransactionDTO,
} from "@/lib/expenses/transactions";
// 帳戶／類型／轉帳這一頁自己不顯示（淨資產卡已經移到資產總表），但新增交易的彈窗要用。
import { accountBalance, type AccountDTO } from "@/lib/expenses/accounts";
import { type AccountTypeDTO } from "@/lib/expenses/account-types";
import { type TransferDTO } from "@/lib/expenses/transfers";
import { monthDaysLeft, withLegacyCategoryBudgets, type BudgetRuleDTO } from "@/lib/expenses/budgets";
import { goalProgress, withAccountBalances, type SavingsGoalDTO } from "@/lib/expenses/goals";
import { petOsLines } from "@/lib/expenses/pet-os";
import { formatCurrency, formatDateWithWeekday } from "@/lib/format";

/** 首頁與設定共用短版手帳頁首，使用固定插畫並保留原本的對話切換。 */
function HeroShell({ children, lines, actions }: { children: ReactNode; lines: string[]; actions: ReactNode }) {
  return (
    <div className="ex-home">
      <NotebookHeader scene title="記帳本" image={ICON_PATHS.homeHero} actions={actions} className="ex-home-header">
        <PetOsBubble lines={lines} className="ex-home-header__bubble ml-auto" />
      </NotebookHeader>
      {children}
    </div>
  );
}

// 首頁只做「摘要」，不是報表頁的另一份拷貝——這幾張卡片的清單固定只顯示前 5 筆，
// 分類一多也不會把首頁拉得又臭又長，完整清單一律用「查看完整報表」導去報表頁看。
const SUMMARY_LIMIT = PREVIEW_COUNT;

/** 首頁。資料都是 page.tsx 在伺服器上讀好傳進來的，所以沒有「載入中」這個狀態，也不
 *  需要骨架。 */
export function DashboardView({
  initialCategories,
  initialTransactions,
  /** 這四份只用來算餘額、找帳戶名稱、算預算用掉多少，首頁不會改它們。 */
  accounts,
  accountTypes,
  transfers,
  budgetRules,
  goals: initialGoals,
  osSeed,
  aiEnabled,
  showDemoDataNotice,
}: {
  initialCategories: CategoryDTO[];
  initialTransactions: TransactionDTO[];
  accounts: AccountDTO[];
  accountTypes: AccountTypeDTO[];
  transfers: TransferDTO[];
  budgetRules: BudgetRuleDTO[];
  /** 已經換算成當下進度的存錢目標（綁定帳戶的那幾筆，currentAmount 在伺服器端就換成
   *  帳戶餘額了，見 listGoalsWithProgress）。一筆都沒有就整區不顯示（見下面「存錢目標」
   *  那一段）。 */
  goals: SavingsGoalDTO[];
  /** 要不要提醒「這是示範資料」。伺服器決定（見 presets.server.ts 的
   *  shouldShowDemoDataNotice）：鋪過示範資料、還沒清過、也還沒自己記過帳，三個條件
   *  同時成立才是 true。 */
  showDemoDataNotice: boolean;
  /** 主視覺對話框抽句子用的亂數種子，由 page.tsx 在伺服器產生（見 pet-os.ts）。 */
  osSeed: number;
  /** 要不要顯示 AI 記帳的入口。伺服器決定（見 lib/expenses/settings.server.ts），
   *  關著的話那顆鈕跟它底下的彈窗完全不會出現，手動記帳不受影響。 */
  aiEnabled: boolean;
}) {
  // 首頁的期間自己拿著，不接共用的 DateFilterContext——其他頁（報表、消費紀錄、帳戶
  // 明細）仍然共用一個篩選器，但首頁刻意獨立：它問的是「我這個月花得怎麼樣」，去報表頁
  // 翻到 2025/03 或切成「全部」之後回首頁，首頁該還是停在本月。而且永遠是「月」模式
  // （見 MonthFilterPicker），不會出現「全部期間」。
  const [filter, setFilter] = useState(defaultDateFilter);
  const showToast = useToast();
  // 新增交易的彈窗裡可以順手建一個新分類（onCategoriesChange），所以分類要是 state。
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);
  const [transactions, setTransactions] = useState<TransactionDTO[]>(initialTransactions);
  const [addOpen, setAddOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<TransactionDTO | null>(null);
  const [goalRecords, setGoalRecords] = useState(initialGoals);
  const [editingGoal, setEditingGoal] = useState<SavingsGoalDTO | null>(null);
  const [deletingGoalId, setDeletingGoalId] = useState<string | null>(null);
  const showDeleteToast = useUndoDelete();
  // 與目標頁的伺服器計算共用：收支儲存、刪除或還原後，綁定帳戶的進度立即跟著更新。
  const goals = withAccountBalances(goalRecords, new Map(accounts.map(account => [
    account.id, accountBalance(account, accountTypes, transactions, categories, transfers),
  ])));
  // 兩張長清單各自的「展開／收合」，預設都是收起來的（見 ExpandToggle）。
  const [expenseRowsExpanded, setExpenseRowsExpanded] = useState(false);
  const [unbudgetedRowsExpanded, setUnbudgetedRowsExpanded] = useState(false);
  const [incomeRowsExpanded, setIncomeRowsExpanded] = useState(false);
  const [goalsExpanded, setGoalsExpanded] = useState(false);
  // 示範資料提示：用伺服器算好的初始值開場，之後只能被使用者的「知道了」關掉——不隨
  // props 變動重新打開（這一頁本來就不會在使用者停留期間重新拿到新的 showDemoDataNotice，
  // 除非整頁重新整理，到時候 state 本來就會重新初始化）。
  const [demoNoticeOpen, setDemoNoticeOpen] = useState(showDemoDataNotice);
  const [dismissDemoNotice, setDismissDemoNotice] = useState(false);
  const router = useRouter();
  const [recentExpanded, setRecentExpanded] = useState(false);
  // 在外面看記帳本時把金額遮起來，記在這台裝置上（見 hidden-amounts.tsx）。
  // 收入跟支出各一顆眼睛、各自記各自的狀態：只想遮薪水、不在意別人看到今天花了多少，
  // 這種情況比「全部一起遮」常見。收入來源那一區的金額跟著收入那顆走、預算支出跟著
  // 支出那顆走——它們本來就是同一個數字的明細，分開遮會自相矛盾。
  const income = useHiddenAmounts("income");
  const expense = useHiddenAmounts("expense");
  // 「今天」掛載時算一次固定住——render 當中讀時鐘是不純的。
  const [todayISO] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });

  async function handleCreateTransaction(draft: TransactionModalDraft) {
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

  async function handleEditTransaction(draft: TransactionModalDraft) {
    if (!editingTransaction) return;
    const data: { transactions: TransactionDTO[] } = await expenseFetch("/api/expenses/transactions", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editingTransaction.id, ...draft }),
    }).then(res => res.json());
    setTransactions(data.transactions);
    setEditingTransaction(null);
    showToast(TOAST.saved);
  }

  async function handleDeleteTransaction() {
    if (!editingTransaction) return;
    const data: { transactions: TransactionDTO[]; trashId?: string } = await expenseFetch(
      `/api/expenses/transactions?id=${editingTransaction.id}`, { method: "DELETE", allowConflict: true },
    ).then(res => res.json());
    setTransactions(data.transactions);
    setEditingTransaction(null);
    showDeleteToast(data.trashId, async () => {
      const latest: { transactions: TransactionDTO[] } = await expenseFetch("/api/expenses/transactions").then(res => res.json());
      setTransactions(latest.transactions);
    });
  }

  async function handleEditGoal(draft: GoalModalDraft) {
    if (!editingGoal) return;
    const data: { goals: SavingsGoalDTO[] } = await expenseFetch("/api/expenses/goals", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingGoal.id,
        ...draft,
        // 綁定帳戶的進度由餘額推算，不將顯示金額寫成手動累積金額。
        currentAmount: draft.accountId ? undefined : draft.currentAmount,
      }),
    }).then(res => res.json());
    setGoalRecords(data.goals);
    setEditingGoal(null);
    showToast(TOAST.saved);
  }

  async function handleDeleteGoal() {
    if (!deletingGoalId) return;
    const data: { goals: SavingsGoalDTO[] } = await expenseFetch(
      `/api/expenses/goals?id=${deletingGoalId}`, { method: "DELETE", allowConflict: true },
    ).then(res => res.json());
    setGoalRecords(data.goals);
    setEditingGoal(null);
    setDeletingGoalId(null);
    showToast(TOAST.deleted);
  }

  const range = dateFilterRange(filter);

  const { totalIncome, totalExpense } = totalsForRange(transactions, categories, range);

  // ── 最近消費 ────────────────────────────────────────────────────────────────
  // 「近 7 天」是以「結束日之前最新的那一筆」為基準往回推，不是用今天往回推：翻到過去
  // 的月份時，用今天當基準這一區會整個空掉。
  //
  // 但起點**刻意不設限、允許跨月界**（只卡結束日，不卡這個月的第一天）。本來是先把資料
  // 切到選到的那個月再找最新的一筆，結果每個月的頭幾天只要還沒記帳，這一區就寫「還沒有
  // 任何資料」——明明前幾天才剛花過錢。對一個叫「最近消費」的區塊來說那是錯的：它問的
  // 是「我最近花了什麼」，不是「我這個月花了什麼」（後者是上面那張收支卡的事）。
  // 現在 11/2 還沒記帳時會顯示 10/27–10/31 那幾天，月份照樣跟著上面的篩選器走。
  const recentEnd = range?.end ?? todayISO;
  const expenseTx = transactions.filter((t) => t.date <= recentEnd && categoryById(categories, t.categoryId)?.kind === "支出");
  // 依日期分組（新的在上面），跟消費紀錄頁同一種版面。
  const sortedExpenses = [...expenseTx].sort((a, b) => (a.date < b.date ? 1 : -1));
  const recentCutoff = sortedExpenses.length > 0 ? shiftDays(sortedExpenses[0].date, -6) : "";
  const recentGroups = groupByDate(sortedExpenses.filter((t) => t.date >= recentCutoff));
  const recentCount = recentGroups.reduce((sum, [, items]) => sum + items.length, 0);
  // 每一天的小計一律照「那一天全部的紀錄」算，不是照收合後看得到的那幾筆——被收起來的
  // 那天如果只剩兩筆，小計卻跟著縮水的話，展開前後同一天會出現兩個不同的金額。
  const recentDayTotals = new Map(recentGroups.map(([date, items]) => [date, items.reduce((sum, t) => sum + t.amount, 0)]));
  // 收起來時算的是「總共幾筆」，不是「幾天」——同一天可能有五六筆，照天數切的話收合後
  // 還是一長串。所以跨日期往下數到第 PREVIEW_COUNT 筆為止，那一天剩下的就一起收起來。
  const visibleRecentGroups = recentExpanded ? recentGroups : limitDateGroups(recentGroups, PREVIEW_COUNT);

  // 預算本來就是以「月」為單位，所以不直接吃篩選器的區間（可能是一天、一年或自訂區間），
  // 而是取篩選器的參考月份：篩到 2026-08 就看 8 月的預算，切回本月就看本月。這樣卡片標題、
  // 卡片數字、跟點「查看全部」進去看到的明細講的都是同一個月，不會首頁說本月、點進去卻是
  // 篩選器停留的另一個月。
  const budgetYearMonth = referenceYearMonth(filter);
  const [budgetYear, budgetMonth] = budgetYearMonth.split("-").map(Number);
  const budgetMonthRange = dateFilterRange({ ...filter, mode: "month", year: budgetYear, month: budgetMonth });
  const { expenseTx: budgetMonthExpenseTx, incomeTx: budgetMonthIncomeTx } = totalsForRange(transactions, categories, budgetMonthRange);
  const budget = budgetSummary(budgetMonthExpenseTx, categories, withLegacyCategoryBudgets(budgetRules, categories), budgetYearMonth);
  const budgetDaysLeft = monthDaysLeft(budgetYearMonth, todayISO);

  // 首頁的支出清單涵蓋「有編預算」跟「沒編預算」兩種分類，所以不需要再另外放一個
  // 「消費分類佔比」區塊——那塊列的分類這裡全都有，而且還多了預算狀態。
  //
  // 但兩種分類**分成兩張卡**，不混在同一張：
  // 「預算支出」卡最上面那一行是「已用 ／ 預算」的總結，它只加得動有編預算的分類。
  // 以前兩種列在同一張卡裡，畫面就會變成上面寫「NT$ 563 / NT$ 5,000　11%」、下面卻
  // 還列著日用品 342、零食 68、其他 62——看起來像是這幾筆也被算進那個 11% 裡，實際
  // 沒有。只設了一個分類預算的人會因此以為自己「還在預算內」，但那個月可能花了好幾倍。
  // 所以沒編預算的另外開一張「尚未設定預算」，標題自己把狀態講完，列上也就不用再掛
  // 一個貼在金額旁邊的「未設定」小字。
  const budgetedById = new Map(budget.rows.map((r) => [r.category.id, r]));
  const spentById = new Map(categoryBreakdown(budgetMonthExpenseTx, categories).map((r) => [r.category.id, r.amount]));
  const expenseRows = topLevelCategories(categories, "支出")
    .map((category) => ({ category, spent: spentById.get(category.id) ?? 0, budget: budgetedById.get(category.id) ?? null }))
    .filter((row) => row.spent > 0 || row.budget !== null)
    .sort((a, b) => b.spent - a.spent);
  const budgetedRows = expenseRows.filter((row) => row.budget !== null);
  // 沒編預算、而且這個月有花到錢的才列。沒編又沒花的分類列出來只是把清單拉長。
  const unbudgetedRows = expenseRows.filter((row) => row.budget === null && row.spent > 0);

  // 收入來源：跟底下的預算卡同一個月份（budgetMonthRange），不是吃篩選器的任意區間——
  // 兩塊疊在一起，月份不一樣的話數字對不起來。
  const incomeRows = incomeBreakdown(budgetMonthIncomeTx, categories);

  // 帶上月份，點進去的紀錄頁會把共用篩選器切到同一個月，數字才對得起來。
  const budgetDetailQuery = `kind=支出&month=${budgetYearMonth}`;
  const incomeDetailQuery = `kind=收入&month=${budgetYearMonth}`;

  // 對話永遠依最近七天的收支挑選，與下方正在瀏覽的月份無關。
  // 由伺服器提供 seed，維持每十五秒淡出、換句與淡入的原流程。
  const osLines = petOsLines(transactions, categories, budgetRules, todayISO, osSeed);

  return (
    <HeroShell lines={osLines} actions={<MonthFilterPicker records={transactions} filter={filter} onChange={setFilter} />}>
      <div className={`flex flex-col ${spacing.section}`}>

      {/* key 跟著開關變動＝每次打開都重新掛載一個乾淨的彈窗：不這樣做的話，上一筆填過的
          金額、分類會原封不動留著，使用者得自己一個一個清掉才能記下一筆。其他頁面的
          編輯彈窗本來就是用 key 帶 id 達到同樣效果，這裡補齊。 */}
      <TransactionModal
        key={addOpen ? "add-open" : "add-closed"}
        open={addOpen}
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        transfers={transfers}
        defaultKind="支出"
        onClose={() => setAddOpen(false)}
        onSave={handleCreateTransaction}
        onCategoriesChange={setCategories}
      />

      {editingTransaction && (
        <TransactionModal
          key={editingTransaction.id}
          open
          initial={editingTransaction}
          categories={categories}
          accounts={accounts}
          accountTypes={accountTypes}
          transactions={transactions}
          transfers={transfers}
          defaultKind="支出"
          onClose={() => setEditingTransaction(null)}
          onSave={handleEditTransaction}
          onDelete={handleDeleteTransaction}
          onCategoriesChange={setCategories}
        />
      )}
      {editingGoal && (
        <GoalModal
          key={editingGoal.id}
          open
          initial={{ ...editingGoal, accountId: editingGoal.accountId ?? null }}
          accounts={accounts}
          accountTypes={accountTypes}
          onClose={() => setEditingGoal(null)}
          onSave={handleEditGoal}
          onDelete={() => setDeletingGoalId(editingGoal.id)}
        />
      )}
      <ConfirmModal
        open={deletingGoalId !== null}
        title="確定要刪除目標嗎？"
        message="將永久刪除所選目標與累積進度。連動的固定收支會解除連動，已入帳的紀錄會保留。"
        onConfirm={handleDeleteGoal}
        onClose={() => setDeletingGoalId(null)}
      />

      {/* 新增交易的入口搬到首頁，固定在卡片右下角（底部導覽列上方）——跟搭乘車同一招，
          fixed 子孫以外殼卡片容器（有 transform）為定位基準，不是整個瀏覽器視窗。用純
          「＋」而不是其他 emoji，跟選單圖示區分開，一眼就看得出是「新增」的動作。 */}
      <FloatingAddButton onClick={() => setAddOpen(true)} label="新增收支紀錄" />
      {/* AI 記帳疊在＋上面。整個 AI 功能對外就只有這一顆元件，不想要的話刪這一行就好。 */}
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

      {/* 結餘、收入、支出三個數字合併成一張卡，不是三張（原本是一張整寬的結餘＋一個
          兩欄輪播）：三者本來就是同一道算式的三個部分（收入－支出＝結餘），拆成三張卡
          等於多兩組卡片留白跟兩道間距，在手機上光這一區就吃掉半個畫面，下面的預算跟
          最近消費全被擠出第一屏。

          版面是「結論在上、組成在下」：結餘用大字獨佔一行，收入／支出在同一張卡裡分成
          左右兩半，中間一條分隔線。兩半各自可以點，帶同一個月份進到消費紀錄的對應分頁。

          固定收支跟淨資產兩張卡移除：固定收支確認後才入帳、已確認的金額含在收入／支出裡，
          單獨再列一個數字只會讓人以為是另外一筆；淨資產是「現在總共有多少」，跟這一頁
          「這個月進出多少」不是同一種數字，在帳戶總表（有月份、有各類型佔比）看才完整。 */}
      {/* 同一張卡分兩欄：左邊收入、右邊支出，中間一條細線分開。
          原本最上面那一行大字的「結餘」移除了：它是「收入減支出」，兩個加數就在同一張卡
          上，看得到就算得出來；而且它獨佔一行大字，是這一區最佔版面的東西，拿掉之後預算
          支出跟最近消費才回得到第一屏。數字本身沒有消失，報表頁的「淨額」分頁就是結餘。

          眼睛各一顆、就放在金額右邊，兩邊各自記各自的狀態。金額那一行用 min-h 卡住高度：
          遮起來時星號的字級比數字小，沒卡住的話按一下卡片會抽動一下。 */}
      {/* 新帳號第一次看到的畫面是系統鋪好的示範資料（見 presets.server.ts），不講清楚的話
          使用者會對著一堆自己沒記過的消費紀錄滿頭問號。只在「鋪過示範資料、還沒清過、
          也還沒自己記過帳」三個條件同時成立時出現（shouldShowDemoDataNotice），使用者
          清過資料或自己記過一筆之後就不會再看到。
          用共用的 ConfirmModal（跟記帳本其他地方的確認彈窗同一套樣式），不是另外設計
          一個——這是記帳本本體的頁面，不是養成頁那種插畫畫面，沒有理由換一套視覺。 */}
      <ConfirmModal
        open={demoNoticeOpen}
        title="使用說明"
        messageClassName="text-xs text-[#9C94C4] leading-relaxed"
        message="範例帳本可自由試用，新增資料不會帶入個人帳本；正式記帳請到「設定 → 帳本切換／資料清除」切換為個人帳本。養成進度共用，星星幣可透過簽到與活動序號取得"
        danger={false}
        option={{ appearance: "plain", label: "不再提醒", checked: dismissDemoNotice, onChange: setDismissDemoNotice }}
        confirmLabel="前往設定"
        cancelLabel="知道了"
        onConfirm={async () => { if (dismissDemoNotice) await expenseFetch("/api/expenses/demo-notice", { method: "POST" }); router.push("/tools/expenses/more"); }}
        onClose={() => expenseEvent(async () => { if (dismissDemoNotice) await expenseFetch("/api/expenses/demo-notice", { method: "POST" }); setDemoNoticeOpen(false); })()}
      />

      <NotebookSheet>

        <Card appearance="paper">
          <CardBody padding="compact" className="grid grid-cols-2 gap-3">
            {[
              { label: "收入", total: totalIncome, state: income, divider: false, icon: ICON_PATHS.summaryIncome },
              { label: "支出", total: totalExpense, state: expense, divider: true, icon: ICON_PATHS.summaryExpense },
            ].map(({ label, total, state, divider, icon }) => (
              <div key={label} className={divider ? "ex-paper-kpi border-l border-dashed border-[var(--ex-line)] pl-1.5" : "ex-paper-kpi"}>
                {/* 眼睛跟「收入」「支出」排同一列、靠右：下面那一行整條都留給數字，
                    六、七位數的金額不再被按鈕擠成刪節號。眼睛跟標題都是「這一欄是什麼」
                    的註解，擺在同一列也比跟數字擺一起合理。 */}
                <div className="flex min-h-8 flex-wrap items-center justify-between gap-1 [&>button]:ml-auto">
                  <KpiLabel icon={icon}>{label}</KpiLabel>
                  <HiddenAmountsToggle hidden={state.hidden} onToggle={state.toggle} />
                </div>
                {/* 數字本身可以點，帶同一個月份進到消費紀錄的對應分頁。 */}
                <Link
                  href={`/tools/expenses/transactions?kind=${label}&month=${budgetYearMonth}`}
                  className={`block break-words ${text.summaryValue}`}
                >
                  {state.mask(formatCurrency(total))}
                </Link>
              </div>
            ))}
          </CardBody>
        </Card>

        {/* 收入來源擺在支出上方：先知道「這個月進來多少、從哪來」，再往下看花到哪去。
            每一列都可以點，帶著同一個月份導到消費紀錄的收入分頁並篩好那個分類——
            收入這邊本來沒有任何入口可以點進明細。 */}
        <div>
            <div className="flex items-center justify-between">
              <NotebookHeading appearance="bookmark">收入來源</NotebookHeading>
              <Link href={`/tools/expenses/transactions?${incomeDetailQuery}`} className="text-xs text-[#9C94C4]">
                查看全部
              </Link>
            </div>
            {incomeRows.length === 0 ? (
              <EmptyListCard appearance="paper">所選月份尚無收入紀錄</EmptyListCard>
            ) : (
            <ListCard appearance="paper">
              {(incomeRowsExpanded ? incomeRows : incomeRows.slice(0, SUMMARY_LIMIT)).map((row) => (
                <ListItem
                  key={row.id}
                  href={`/tools/expenses/transactions?${incomeDetailQuery}&category=${row.id}`}
                  appearance="paper"
                >
                  <ListProgressRow
                    appearance="paper"
                    icon={row.icon}
                    iconClassName={categoryColorClass[row.color]}
                    name={row.name}
                    amount={income.mask(formatCurrency(row.amount))}
                    pct={row.pct}
                    barColorClass={categoryFillClass[row.color]}
                  />
                </ListItem>
              ))}
            </ListCard>
            )}
            {incomeRows.length > SUMMARY_LIMIT && (
              <ExpandToggle expanded={incomeRowsExpanded} total={incomeRows.length} onToggle={() => setIncomeRowsExpanded((v) => !v)} />
            )}
        </div>

        {/* 小標在白框外面、清單在框裡——跟資產總表的「資產」區塊同一種結構。 */}
        <div>
          <div className="flex items-center justify-between">
            <NotebookHeading appearance="bookmark">預算支出</NotebookHeading>
            <Link href={`/tools/expenses/transactions?${budgetDetailQuery}`} className="text-xs text-[#9C94C4]">
              查看全部
            </Link>
          </div>
          {budgetedRows.length === 0 ? (
            // 一個預算都沒編的時候不要畫「NT$ 0 / NT$ 0　剩 26 天　0%」：那一行每一個數字
            // 都是真的（沒有分母所以是 0），但擺在一起看起來像「這個月還沒開始花」，而底下
            // 「尚未設定預算」那張卡明明列著花掉的錢。沒有分母就不要畫分母，直接講要做什麼。
            <EmptyListCard appearance="paper">先替常花的分類訂個上限吧！到「設定 › 預算設定」開始。</EmptyListCard>
          ) : (
            <ListCard appearance="paper">
              <div className="ex-paper-list__summary p-3">
                {/* items-center：金額、剩餘天數、百分比三個字級不一樣（14px／11px／xs），
                    靠底部對齊的話小字會沉下去，看起來沒對齊。 */}
                <div className="flex items-center justify-between gap-2">
                  <p className={`${text.sectionHeading} tabular-nums`}>
                    {expense.hidden ? (
                      expense.mask("")
                    ) : (
                      <>
                        {formatCurrency(budget.totalSpent)}
                        <span className="ml-1 text-sm font-normal text-[#9C94C4]">/ {formatCurrency(budget.totalBudget)}</span>
                      </>
                    )}
                  </p>
                  {/* 超支與否用小標籤講清楚，旁邊再附「這個月還剩幾天」——只看百分比的話，
                      不知道是「才過幾天就用掉八成」還是「月底了剛好用到八成」。 */}
                  <span className="flex shrink-0 items-center gap-1.5">
                    {budget.totalSpent > budget.totalBudget && (
                      <span className="rounded-full bg-[#FDEEF0] px-2 py-0.5 text-[11px] font-bold text-[#D1517E]">已超支</span>
                    )}
                    {budgetDaysLeft > 0 && (
                      <span className="rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[11px] tabular-nums text-[#9A82C8]">
                        剩 {budgetDaysLeft} 天
                      </span>
                    )}
                    <span className={`text-xs font-bold ${budget.pct > 100 ? "text-[#D1517E]" : "text-[#4A3B7C]"}`}>{budget.pct}%</span>
                  </span>
                </div>
              </div>
              {/* 每一列都可以點，直接跳到紀錄頁、而且已經幫你篩好那個分類的明細。
                  這張卡裡的分類一定有預算，所以一律畫「花了多少／預算多少」的進度條。 */}
              {(expenseRowsExpanded ? budgetedRows : budgetedRows.slice(0, SUMMARY_LIMIT)).map((row) => (
                <ListItem
                  key={row.category.id}
                  href={`/tools/expenses/transactions?${budgetDetailQuery}&category=${row.category.id}`}
                  appearance="paper"
                >
                  <ListProgressRow
                    appearance="paper"
                    icon={row.category.icon}
                    iconClassName={categoryColorClass[row.category.color]}
                    name={row.category.name}
                    amount={expense.mask(`${formatCurrency(row.budget!.spent)} / ${formatCurrency(row.budget!.budgetAmount)}`)}
                    pct={row.budget!.pct}
                    pctLabel={<span className={row.budget!.pct > 100 ? "text-[#D1517E]" : undefined}>{row.budget!.pct}%</span>}
                    barColorClass={row.budget!.pct > 100 ? "bg-[#D1517E]" : categoryFillClass[row.category.color]}
                  />
                </ListItem>
              ))}
            </ListCard>
          )}
          {budgetedRows.length > SUMMARY_LIMIT && (
            <ExpandToggle
              expanded={expenseRowsExpanded}
              total={budgetedRows.length}
              onToggle={() => setExpenseRowsExpanded((v) => !v)}
            />
          )}
        </div>

        {/* 沒編預算、這個月有花到錢的分類。獨立一張卡，不混進上面那張——理由見上面
            budgetedRows／unbudgetedRows 那段註解。標題已經把「尚未設定預算」講完了，
            所以列上只報金額，不再掛一個貼在金額旁邊的「未設定」小字（那個小字黏在數字
            後面，看起來像在描述那筆金額，而不是在講預算狀態）。
            沒有分母所以不畫進度條——硬畫一條空的反而像是用了 0%。 */}
        {unbudgetedRows.length > 0 && (
          <div>
            <div className="flex items-center justify-between">
              <NotebookHeading appearance="bookmark">尚未設定預算</NotebookHeading>
              <Link href="/tools/expenses/budgets" className="text-xs text-[#9C94C4]">
                去設定
              </Link>
            </div>
            <ListCard appearance="paper">
              {(unbudgetedRowsExpanded ? unbudgetedRows : unbudgetedRows.slice(0, SUMMARY_LIMIT)).map((row) => (
                <ListRow
                  appearance="paper"
                  key={row.category.id}
                  href={`/tools/expenses/transactions?${budgetDetailQuery}&category=${row.category.id}`}
                  icon={row.category.icon}
                  iconClassName={categoryColorClass[row.category.color]}
                  name={row.category.name}
                  right={
                    <span className="text-sm tabular-nums font-bold text-[#4A3B7C]">{expense.mask(formatCurrency(row.spent))}</span>
                  }
                />
              ))}
            </ListCard>
            {unbudgetedRows.length > SUMMARY_LIMIT && (
              <ExpandToggle
                expanded={unbudgetedRowsExpanded}
                total={unbudgetedRows.length}
                onToggle={() => setUnbudgetedRowsExpanded((v) => !v)}
              />
            )}
          </div>
        )}

        {/* 存錢目標：樣式照抄上面「預算支出」那一區（小標在框外、清單在框裡、每一列都是
            一條進度條，查看全部／收合用同一套 ExpandToggle＋PREVIEW_COUNT）。
            **一個目標都還沒設定就整區不出現**，不留 EmptyListCard——首頁本來就是摘要頁，
            不該為了一個使用者可能完全用不到的功能常駐一塊「還沒有任何資料」。設定頁的
            「存錢目標」本身仍然看得到入口，只是首頁不多佔一塊版面提醒一個空的東西。
            點一列直接在首頁開啟編輯目標；只有右側「查看全部」才前往目標頁。 */}
        {goals.length > 0 && (
          <div>
            <div className="flex items-center justify-between">
              <NotebookHeading appearance="bookmark">存錢目標</NotebookHeading>
              <Link href="/tools/expenses/goals" className="text-xs text-[#9C94C4]">
                查看全部
              </Link>
            </div>
            <ListCard appearance="paper">
              {(goalsExpanded ? goals : goals.slice(0, SUMMARY_LIMIT)).map((goal) => {
                const { pct, achieved } = goalProgress(goal);
                return (
                  <ListItem
                    key={goal.id}
                    onClick={() => setEditingGoal(goal)}
                    appearance="paper"
                  >
                    <ListProgressRow
                      appearance="paper"
                    icon={goal.icon}
                      name={goal.name}
                      amount={income.mask(`${formatCurrency(goal.currentAmount)} / ${formatCurrency(goal.targetAmount)}`)}
                      pct={pct}
                      pctLabel={achieved ? <span className="text-[#2FAE82]">已達成</span> : `${pct}%`}
                      // 顏色跟設定頁存錢目標卡同一套（ProgressBar 的 brand／positive 兩色）：
                      // 目標沒有分類那種「使用者自選色票」的欄位，固定用這兩色就好。
                      barColorClass={achieved ? "bg-[#6FD9A8]" : "bg-[#A9A5FF]"}
                    />
                  </ListItem>
                );
              })}
            </ListCard>
            {goals.length > SUMMARY_LIMIT && (
              <ExpandToggle expanded={goalsExpanded} total={goals.length} onToggle={() => setGoalsExpanded((v) => !v)} />
            )}
          </div>
        )}

        <div>
          <div className="flex items-center justify-between">
            <NotebookHeading appearance="bookmark">最近消費</NotebookHeading>
            {/* 「查看全部」帶的是現在看的那個月，跟上面兩區一致。這一區的內容允許跨月
                （見上面 recentEnd 的說明），但「全部」指的是這個月的全部。 */}
            <Link href={`/tools/expenses/transactions?${budgetDetailQuery}`} className="text-xs text-[#9C94C4]">
              查看當月明細
            </Link>
          </div>
          {recentGroups.length === 0 ? (
            <EmptyListCard appearance="paper">截至所選期間尚無支出紀錄</EmptyListCard>
          ) : (
            // 版面跟「查看全部」進去的消費紀錄頁一樣：日期當小標、右邊掛當天小計，底下才是
            // 那一天的明細（標題是備註/分類、副標是分類路徑）。
            //
            // 收合連結刻意放在共用區塊間距那層的外面，跟上面「本月預算支出」一樣直接接在清單
            // 後面：擺進同一層的話它會同時吃到容器的 16px 間距跟自己的 mt-3，離清單
            // 比預算支出那顆遠一截，同一頁兩個一樣的連結卻有兩種間距。
            <>
              <div className={`flex flex-col ${spacing.section}`}>
                {visibleRecentGroups.map(([date, items]) => (
                  <div key={date}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2 px-1">
                      <p className={text.dateLabel}>{formatDateWithWeekday(date)}</p>
                      <p className={` tabular-nums ${text.muted}`}>
                        {expense.hidden ? expense.mask("") : `－${formatCurrency(recentDayTotals.get(date) ?? 0)}`}
                      </p>
                    </div>
                    <ListCard appearance="paper">
                      {items.map((t) => {
                        // 子分類沿用大分類的圖示與顏色：「下午茶」顯示的是「餐飲」那顆。
                        const cat = displayCategoryOf(categories, t.categoryId);
                        return (
                          // 最近消費可能跨月；直接編輯點選的這一筆，不更動首頁月份或網址。
                          <ListItem
                            key={t.id}
                            onClick={() => setEditingTransaction(t)}
                            appearance="paper"
                          >
                            <TransactionRowLabel
                              appearance="paper"
                              icon={cat?.icon ?? "🏷️"}
                              iconClassName={cat ? categoryColorClass[cat.color] : undefined}
                              demoSource={t.demoSource}
                                title={transactionDisplayName(t, categories)}
                              subtitle={categoryPath(categories, t.categoryId)}
                            />
                            <span className="shrink-0 tabular-nums font-bold text-[#4A3B7C]">
                              {expense.hidden ? expense.mask("") : `－${formatCurrency(t.amount)}`}
                            </span>
                          </ListItem>
                        );
                      })}
                    </ListCard>
                  </div>
                ))}
              </div>
              {recentCount > PREVIEW_COUNT && (
                <ExpandToggle
                  expanded={recentExpanded}
                  total={recentCount}
                  onToggle={() => setRecentExpanded((v) => !v)}
                  label="顯示近七日"
                />
              )}
            </>
          )}
          </div>
      </NotebookSheet>
      </div>
    </HeroShell>
  );
}
