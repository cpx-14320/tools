"use client";

import { expenseFetch } from "@/lib/expenses/request";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBusy } from "@/components/expenses/busy";
import { NotebookSheet, NotebookHeading } from "@/components/expenses/notebook";
import { PageHeader } from "@/components/expenses/page-header";
import { FloatingAddButton, FloatingSecondaryButton } from "@/components/expenses/floating-add-button";
import { EmptyListCard, ListCard, ListItem, ListRow, ListExpandIcon } from "@/components/expenses/list-row";
import { ListProgressRow } from "@/components/expenses/list-progress-row";
import { TransactionRowLabel } from "@/components/expenses/transaction-row-label";
import { ExpandToggle, PREVIEW_COUNT } from "@/components/expenses/expand-toggle";
import { LineIcon } from "@/components/expenses/line-icon-button";
import { ICON_PATHS } from "@/components/expenses/icon-paths";
import { Card, CardBody } from "@/components/expenses/card";
import { DateFilterPicker } from "@/components/expenses/date-filter-picker";
import { useDateFilter } from "@/components/expenses/date-filter-context";
import { KpiCard, KpiLabel, KPI_NEGATIVE } from "@/components/expenses/kpi-card";
import { text, spacing } from "@/components/expenses/theme";
import { TOAST, useToast } from "@/components/expenses/toast";
import { useUndoDelete } from "@/components/expenses/use-undo-delete";
import { AccountModal, type AccountModalDraft } from "@/components/expenses/account-modal";
import { TransferModal, type TransferModalDraft } from "@/components/expenses/transfer-modal";
import { accountBalance, accountActiveOn, netWorth, totalByKind, type AccountDTO } from "@/lib/expenses/accounts";
import { accountTypesByKind, accountTypeColorClass, type AccountKind, type AccountTypeDTO } from "@/lib/expenses/account-types";
import { categoryFillClass, type CategoryDTO } from "@/lib/expenses/categories";
import { dateFilterRange, groupByDate, limitDateGroups, shiftMonths } from "@/lib/expenses/date-filter";
import { type TransactionDTO } from "@/lib/expenses/transactions";
import { type TransferDTO } from "@/lib/expenses/transfers";
import { formatCurrency, formatDateWithWeekday } from "@/lib/format";

/** 資產總表。五份資料都是 page.tsx 在伺服器上一次讀好傳進來的，所以沒有「載入中」這個
 *  狀態，也不需要骨架：第一次畫出來就是有資料的畫面。 */
export function AssetsView({
  initialAccounts,
  initialAccountTypes,
  /** 交易跟分類只用來算餘額（哪一筆算進哪個帳戶），這一頁不會改它們，所以不放進 state。 */
  transactions,
  categories,
  initialTransfers,
}: {
  initialAccounts: AccountDTO[];
  initialAccountTypes: AccountTypeDTO[];
  transactions: TransactionDTO[];
  categories: CategoryDTO[];
  initialTransfers: TransferDTO[];
}) {
  const { filter } = useDateFilter();
  const showToast = useToast();
  const showDeleteToast = useUndoDelete();
  const [accounts, setAccounts] = useState<AccountDTO[]>(initialAccounts);
  const [collapsedTypeIds, setCollapsedTypeIds] = useState<Set<string>>(() => new Set());

  function toggleAccountType(id: string) {
    setCollapsedTypeIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  // 新增帳戶的彈窗裡可以順手建一個新的帳戶類型（onAccountTypesChange），所以類型也要
  // 是 state，不能直接用 prop。
  const [accountTypes, setAccountTypes] = useState<AccountTypeDTO[]>(initialAccountTypes);
  const [transfers, setTransfers] = useState<TransferDTO[]>(initialTransfers);
  const router = useRouter();
  const runBusy = useBusy();
  const [createOpen, setCreateOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  // 轉帳明細那一區：點某一列會開同一個轉帳彈窗來改／刪那一筆（轉帳沒有自己的明細頁，
  // 一筆轉帳就只有「從哪到哪、多少錢、哪一天」這幾個欄位，開一整頁去放四個欄位不划算）。
  const [transferEdit, setTransferEdit] = useState<TransferDTO | null>(null);
  const [transfersExpanded, setTransfersExpanded] = useState(false);
  // 「只看對不到帳戶的轉帳」。平常是 false、而且根本不會顯示這顆——正常情況下一筆都
  // 沒有，一直擺一個永遠空的篩選只是噪音。
  const [orphanOnly, setOrphanOnly] = useState(false);
  // 看的是「哪一個月月底當時」的數字——從設定頁的帳戶類型搬過來的（那一頁現在只管
  // 類型的名稱／圖示／顏色，金額一律在這一頁看，見該檔案開頭的說明）。
  // 「今天」掛載時算一次固定住——render 當中讀時鐘是不純的。
  const [todayISO] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });

  async function handleCreate(draft: AccountModalDraft) {
    const data: { accounts?: AccountDTO[] } = await expenseFetch("/api/expenses/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    })
      .then((res) => res.json());
    if (data.accounts) setAccounts(data.accounts);
    showToast(TOAST.created);
    setCreateOpen(false);
  }

  /** 轉帳填了手續費的話會順便生出一筆支出交易（見 transfers.server.ts），而這一頁的
   *  transactions 是 page.tsx 傳進來的 prop、不是 state，setTransfers 更新不到它——
   *  帳戶餘額就會少算那筆手續費。只有填了手續費才重抓整頁，沒填的維持原本「只換
   *  transfers」的輕量路徑。 */
  function refreshIfFee(draft: TransferModalDraft) {
    if (draft.fee) router.refresh();
  }

  async function handleCreateTransfer(draft: TransferModalDraft) {
    const data: { transfers?: TransferDTO[] } = await expenseFetch("/api/expenses/transfers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    })
      .then((res) => res.json());
    if (data.transfers) setTransfers(data.transfers);
    refreshIfFee(draft);
    showToast(TOAST.created);
    setTransferOpen(false);
  }

  async function handleEditTransfer(draft: TransferModalDraft) {
    if (!transferEdit) return;
    const data: { transfers?: TransferDTO[] } = await expenseFetch("/api/expenses/transfers", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: transferEdit.id, ...draft }),
    })
      .then((res) => res.json());
    if (data.transfers) setTransfers(data.transfers);
    // 編輯時手續費從有變成沒有也要重抓（那筆支出被刪掉了），所以判斷的是「舊的或新的
    // 有填過手續費」。
    if (draft.fee || transferEdit?.fee) router.refresh();
    showToast(TOAST.saved);
    setTransferEdit(null);
  }

  async function handleDeleteTransfer() {
    if (!transferEdit) return;
    const data: { transfers?: TransferDTO[]; trashId?: string } = await runBusy("刪除中…", () =>
      expenseFetch(`/api/expenses/transfers?id=${transferEdit.id}`, { method: "DELETE", allowConflict: true })
        .then((res) => res.json()),
    );
    if (data.transfers) setTransfers(data.transfers);
    showDeleteToast(data.trashId, async () => {
      const fresh: { transfers?: TransferDTO[] } = await expenseFetch("/api/expenses/transfers").then((r) => r.json());
      if (fresh.transfers) setTransfers(fresh.transfers);
    });
    setTransferEdit(null);
  }

  // 這一整頁（淨資產、各類型佔比、每個帳戶的餘額）講的都是「某一天當時」的數字，基準日
  // 就是選到的這段期間的最後一天——跟報表「資產」分頁同一套解讀（選 2026-09 就看九月底
  // 的淨資產）。選「全部」沒有結束日，那就是今天。餘額函式本來就是「傳進去哪些交易／
  // 轉帳就算哪些」，把那天之後的篩掉再算一次就是當時的狀況（見 lib/expenses/accounts.ts）。
  const asOf = dateFilterRange(filter)?.end ?? todayISO;
  const txUntil = transactions.filter((t) => t.date <= asOf);
  const transfersUntil = transfers.filter((t) => t.date <= asOf);

  // 頁面最上面先給一個「那時候總共有多少」的結論，再往下才是一個一個類型／帳戶——跟
  // 報表頁「這段期間支出」那張大卡、首頁的 KPI 卡同一套版面。
  const net = netWorth(accounts, accountTypes, txUntil, categories, transfersUntil, asOf);
  const totalAssets = totalByKind(accounts, accountTypes, txUntil, categories, transfersUntil, "asset", asOf);
  const totalLiabilities = totalByKind(accounts, accountTypes, txUntil, categories, transfersUntil, "liability", asOf);
  // 進度條走「淨資產佔資產多少」：條愈滿代表欠得愈少。
  const netPct = totalAssets > 0 ? Math.round((net / totalAssets) * 100) : 0;

  const balanceOf = (a: AccountDTO) => accountBalance(a, accountTypes, txUntil, categories, transfersUntil, asOf);

  // 轉帳明細：抓「近一個月」而不是跟著上面的月份選擇器只看那一個月。轉帳本來就記得稀疏
  // （一個月兩三筆很正常，有時整個月一筆都沒有），只看單月的話這一區常常是空的；而且
  // 起點是以「選到的月份為止最新的那一筆」往回推一個月，不是從今天往回推——不然月份
  // 翻到過去時這一區又會整個空掉（跟首頁「最近消費」同一招，那邊是往回推七天）。
  const sortedTransfers = [...transfersUntil].sort((a, b) => (a.date < b.date ? 1 : -1));
  const transferCutoff = sortedTransfers.length > 0 ? shiftMonths(sortedTransfers[0].date, -1) : "";

  /** 轉出或轉入指到一個已經不存在的帳戶。
   *
   *  刪帳戶不會動到轉帳（那樣帳戶從垃圾桶還原回來才接得回去），所以會留下這種一端
   *  對不到的轉帳。它們不影響任何帳戶的餘額，但帳面上那筆錢就這樣消失了，使用者
   *  需要找得到它們去改掉或刪掉。
   *
   *  **本來很難找**：這一區只看近一個月，更舊的要從「還活著的那一端」的帳戶明細頁翻；
   *  兩端都被刪掉的話哪裡都看不到。所以這個篩選不吃日期範圍，是整份轉帳一起找。 */
  const orphanTransfers = transfers.filter((t) => !accounts.some((a) => a.id === t.fromAccountId) || !accounts.some((a) => a.id === t.toAccountId));
  const listedTransfers = orphanOnly
    ? [...orphanTransfers].sort((a, b) => (a.date < b.date ? 1 : -1))
    : sortedTransfers.filter((t) => t.date >= transferCutoff);
  const transferGroups = groupByDate(listedTransfers);
  const transferCount = transferGroups.reduce((sum, [, items]) => sum + items.length, 0);
  // 每一天的小計照「那一天全部的轉帳」算，不是照收合後看得到的那幾筆——不然展開前後
  // 同一天會出現兩個不同的金額（理由同首頁 recentDayTotals）。
  const transferDayTotals = new Map(transferGroups.map(([date, items]) => [date, items.reduce((sum, t) => sum + t.amount, 0)]));
  const visibleTransferGroups = transfersExpanded ? transferGroups : limitDateGroups(transferGroups, PREVIEW_COUNT);
  const accountNameOf = (id: string) => accounts.find((a) => a.id === id)?.name ?? "（已刪除帳戶）";

  /** 一種資產／負債底下：每個類型一組（類型自己一列帶佔比進度條，它的帳戶列在下面）。 */
  function typeGroups(kind: AccountKind) {
    const total = kind === "asset" ? totalAssets : totalLiabilities;
    return accountTypesByKind(accountTypes, kind)
      .map((type) => {
        const typeAccounts = accounts.filter((a) => a.accountTypeId === type.id && accountActiveOn(a, asOf));
        const amount = typeAccounts.reduce((sum, a) => sum + balanceOf(a), 0);
        return { type, accounts: typeAccounts, amount, total, pct: total > 0 ? Math.round((amount / total) * 100) : 0 };
      })
      // 沒有任何帳戶的類型不列出來——那是「還沒用到的類型」，要管理它去設定頁。
      .filter((g) => g.accounts.length > 0);
  }

  /** 資產／負債各一段：小標題、然後所有類型／帳戶併在同一張清單卡裡。
   *
   *  本來是「一個類型一張白卡」，但資產跟負債各自本來就是一個區塊，裡面再切成好幾個獨立
   *  的白框等於同一件事被框了兩層，卡與卡之間的空隙也讓一整段看起來鬆散。改成跟首頁
   *  「收入來源」同一種長相：一張 ListCard、每一列之間一條淡分隔線。類型底下的帳戶靠
   *  報表分類佔比相同的左側連線與緊湊子列區分層級（ListRow nested）。 */
  function section(title: string, kind: AccountKind) {
    const groups = typeGroups(kind);
    if (groups.length === 0) return null;
    return (
      <div>
        <NotebookHeading appearance="bookmark">{title}</NotebookHeading>
        <ListCard appearance="paper">
          {groups.map(({ type, accounts: typeAccounts, amount, total, pct }) => {
            // 一個類型底下只有一個帳戶、而且名字跟類型一樣（「銀行帳戶」類型底下就一個
            // 叫「銀行帳戶」的帳戶，這是最常見的情況）時不列子項目——同一個名字、同一個
            // 金額寫兩次只是多一列。這時整個類型列就代表那一個帳戶，點它直接進那個
            // 帳戶的明細。
            const soloAccount = typeAccounts.length === 1 && typeAccounts[0].name === type.name ? typeAccounts[0] : null;
            const isExpanded = !collapsedTypeIds.has(type.id);
            const row = (

                <ListProgressRow
                  appearance="paper"
                  icon={type.icon}
                  iconClassName={accountTypeColorClass(accountTypes, type.id)}
                  name={soloAccount ? type.name : (
                    <span className={`flex items-center gap-1 ${kind === "asset" ? "justify-end" : ""}`.trim()}>
                      <ListExpandIcon expanded={isExpanded} />
                      {type.name}合計
                    </span>
                  )}
                  titleClassName={kind === "asset" ? "text-sm font-normal text-[#4A3B7C]" : undefined}
                  amount={`${formatCurrency(amount)} / ${formatCurrency(total)}`}
                  pct={pct}
                  barColorClass={categoryFillClass[type.color]}
                />

            );
            // 每個類型是一組：僅組與組之間使用虛線，子帳戶沿用報表細項的左側連線。
            return (
              <div key={type.id}>
                <div className={kind === "asset" ? "ex-paper-list--stacked" : undefined}>
                  <ListItem
                    appearance="paper"
                    href={soloAccount ? `/tools/expenses/assets/${soloAccount.id}` : undefined}
                    onClick={soloAccount ? undefined : () => toggleAccountType(type.id)}
                    aria-expanded={soloAccount ? undefined : isExpanded}
                  >
                    {row}
                  </ListItem>
                </div>
                {!soloAccount && isExpanded && (
                  <div className="ex-paper-sublist ex-paper-sublist--connected">
                    {typeAccounts.map((a) => (
                      <ListRow
                        appearance="paper"
                        key={a.id}
                        nested
                        href={`/tools/expenses/assets/${a.id}`}
                        name={<span className="min-w-0 truncate text-[#4A3B7C]">{a.name}</span>}
                        right={
                          <span className={`tabular-nums ${kind === "liability" ? "text-[#D1517E]" : "text-[#4A3B7C]"}`}>
                            {kind === "liability" ? "－" : ""}
                            {formatCurrency(balanceOf(a))}
                          </span>
                        }
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </ListCard>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 新增帳戶在右下角的浮動按鈕（跟首頁新增交易同一招）。「帳戶類型」不放這裡：從
          設定頁 › 帳戶與資產 進去就好，同一個入口不用開兩個。
          「轉帳」回到頁首右邊：它動的是整頁所有帳戶之間的錢，不是只動「資產」那一段
          （信用卡還款的轉入端是負債帳戶），掛在某一段的小標旁邊會讀成「這一段的操作」。
          文字鈕換成線條 SVG 圖示，跟日期膠囊、眼睛那顆同一組視覺（見 line-icon-button.tsx）。 */}
      <PageHeader
        title="帳戶總表"
        flush
        actions={<DateFilterPicker records={transactions} />}
      />

      {/* 轉帳疊在「新增帳戶」正上方：兩個都是這一頁的新增動作，擺在同一個角落才找得到
          （本來掛在標題列的圖示那一排，跟日曆、期間混在一起，看起來像一個檢視設定）。
          帳戶不到兩個時轉不了，按鈕留著但按不動。 */}
      <FloatingSecondaryButton
        icon={<LineIcon name="transfer" />}
        label={accounts.length < 2 ? "至少要有兩個帳戶才能轉帳" : "新增轉帳"}
        disabled={accounts.length < 2}
        onClick={() => setTransferOpen(true)}
      />
      <FloatingAddButton onClick={() => setCreateOpen(true)} label="新增帳戶" />

      <AccountModal
        open={createOpen}
        accounts={accounts}
        accountTypes={accountTypes}
        onClose={() => setCreateOpen(false)}
        onSave={handleCreate}
        onAccountTypesChange={setAccountTypes}
      />
      <TransferModal
        open={transferOpen}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        categories={categories}
        transfers={transfers}
        onClose={() => setTransferOpen(false)}
        onSave={handleCreateTransfer}
      />

      {/* 編輯既有的一筆轉帳，跟上面「新增」那個是兩個實例：initial 不一樣，而且 key 要
          跟著那一筆的 id 換，不然連續點兩列會沿用前一筆的表單狀態。 */}
      <TransferModal
        key={transferEdit ? transferEdit.id : "transfer-edit-closed"}
        open={transferEdit !== null}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        categories={categories}
        transfers={transfers}
        initial={transferEdit ?? undefined}
        onClose={() => setTransferEdit(null)}
        onSave={handleEditTransfer}
        onDelete={handleDeleteTransfer}
      />

      <NotebookSheet>
        {accounts.length > 0 && (
          <div className={`flex flex-col ${spacing.section}`}>
            <Card appearance="paper">
              <CardBody>
                <KpiLabel icon={ICON_PATHS.summaryNetAssets}>淨資產</KpiLabel>
                <div className="mt-0.5 flex items-end justify-between">
                  <p className={text.statValue}>
                    {net < 0 ? "－" : ""}
                    {formatCurrency(Math.abs(net))}
                  </p>
                  <span className="text-xs text-[#9C94C4]">{netPct}%</span>
                </div>
                {/* 條子走「淨資產佔資產多少」：愈滿代表欠得愈少。 */}
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#F3EFFC]">
                  <div
                    className={`h-full rounded-full ${net < 0 ? "bg-[#D1517E]" : "bg-[#A9A5FF]"}`}
                    style={{ width: `${Math.min(100, Math.max(netPct, 0))}%` }}
                  />
                </div>
              </CardBody>
            </Card>
            <div className="grid grid-cols-2 gap-3">
              <KpiCard appearance="paper" label="資產" icon={ICON_PATHS.summaryAssets} value={formatCurrency(totalAssets)} valueColor="#4A3B7C" />
              <KpiCard appearance="paper" label="負債" icon={ICON_PATHS.summaryLiabilities} value={formatCurrency(totalLiabilities)} valueColor={totalLiabilities > 0 ? KPI_NEGATIVE : "#4A3B7C"} />
            </div>
          </div>
        )}

        {accounts.length === 0 ? (
          <p className={text.faint}>尚未建立資產或負債帳戶，點右下角的＋新增</p>
        ) : (
          // 依「帳戶類型」分組：每個類型一列（金額＋佔同類型總額的進度條，本來在設定頁的
          // 帳戶類型那一頁），它底下的帳戶列在同一張卡裡。這樣「這類資產佔我多少」跟
          // 「這類底下是哪幾個戶頭」在同一個畫面上看得到，不用在兩頁之間來回對照。
          <div className={`flex flex-col ${spacing.section}`}>
            {section("資產", "asset")}
            {section("負債", "liability")}

            {/* 轉帳明細擺在資產／負債底下：上面兩段是「現在有多少」，這一段是「錢最近在
                哪兩個帳戶之間搬」，看完結論才看動作。版面刻意跟首頁的「最近消費」一模
                一樣（日期小標＋當天小計、底下一張卡列那天幾筆、超過五筆收起來），兩個
                地方都是「依日期排的流水明細」，不要有兩套長相。 */}
            <div>
              {/* 右邊原本掛著一顆 disabled 的「查看更多」占位：這一區只看得到近一個月，
                  再舊的轉帳目前只能進個別帳戶的明細慢慢翻，去處還沒決定。但灰字看起來
                  就是一個連結，使用者會一直點、一直沒反應。既然還沒有去處，就先整顆拿掉
                  ——之後真的做了再加回來。 */}
              <div className="flex items-center justify-between gap-2">
                <NotebookHeading appearance="bookmark">轉帳明細</NotebookHeading>
                {/* 只有真的存在對不到帳戶的轉帳時才長出來。點了就不看日期範圍、整份找。 */}
                {orphanTransfers.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOrphanOnly((v) => !v)}
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs  transition-colors ${
                      orphanOnly ? "border-[#D1517E] bg-[#FDEEF0] text-[#D1517E]" : "border-[#ECE4FA] bg-white text-[#9C94C4]"
                    }`}
                  >
                    缺少轉出或轉入帳戶（{orphanTransfers.length} 筆）
                  </button>
                )}
              </div>
              {transferGroups.length === 0 ? (
                <EmptyListCard appearance="paper">{orphanOnly ? "沒有對不到帳戶的轉帳" : "尚無轉帳紀錄，點右下角的轉帳圖示新增"}</EmptyListCard>
              ) : (
                <>
                  <div className={`flex flex-col ${spacing.section}`}>
                    {visibleTransferGroups.map(([date, items]) => (
                      <div key={date}>
                        <div className="mb-1.5 flex items-baseline justify-between gap-2 px-1">
                          <p className={` ${text.muted}`}>{formatDateWithWeekday(date)}</p>
                          <p className={` tabular-nums ${text.muted}`}>{formatCurrency(transferDayTotals.get(date) ?? 0)}</p>
                        </div>
                        <ListCard appearance="paper">
                          {items.map((t) => (
                            // 點一列就開轉帳彈窗改那一筆——轉帳沒有自己的明細頁（欄位就那四個）。
                            <ListItem appearance="paper" key={t.id} onClick={() => setTransferEdit(t)}>
                              {/* 標題是備註（沒寫就「轉帳」兩個字）、副標是「從哪 → 到哪」，
                                  跟帳戶明細頁那一列同一種分工（標題是這筆是什麼、副標是它
                                  歸在哪裡）。這一頁不限定單一帳戶，所以副標兩邊都寫出來。 */}
                              <TransactionRowLabel
                                appearance="paper"
                                icon={ICON_PATHS.accountTransfer}
                                title={t.note || "轉帳"}
                                subtitle={`${accountNameOf(t.fromAccountId)} → ${accountNameOf(t.toAccountId)}`}
                              />
                              {/* 金額不帶正負號：轉帳對一邊是減、對另一邊是加，整體沒有增減，
                                  掛個「－」會讓人以為錢變少了。顏色用品牌紫跟支出的深紫、
                                  收入的綠分開。 */}
                              <span className="shrink-0 tabular-nums font-bold text-[#4A3B7C]">{formatCurrency(t.amount)}</span>
                            </ListItem>
                          ))}
                        </ListCard>
                      </div>
                    ))}
                  </div>
                  {transferCount > PREVIEW_COUNT && (
                    <ExpandToggle
                      expanded={transfersExpanded}
                      total={transferCount}
                      onToggle={() => setTransfersExpanded((v) => !v)}
                      label="顯示近一個月"
                    />
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </NotebookSheet>
    </div>
  );
}
