"use client";

import { FieldLabel } from "@/components/expenses/field-label";

import { FilterSummary } from "@/components/expenses/filter-summary";

import { createExpenseBatch, expenseFetch, expenseEvent } from "@/lib/expenses/request";

import { useEffect, useRef, useState } from "react";
import { TOAST, useToast } from "@/components/expenses/toast";
import { useUndoDelete } from "@/components/expenses/use-undo-delete";
import { PageHeader } from "@/components/expenses/page-header";
import { FloatingAddButton } from "@/components/expenses/floating-add-button";
import { SegmentedControl, Badge } from "@/components/expenses/button";
import { text, spacing, softSelectedOption } from "@/components/expenses/theme";
import { CategoryModal, type CategoryModalDraft } from "@/components/expenses/category-modal";
import { CategoryBatchModal, type CategoryBatchItem } from "@/components/expenses/category-batch-modal";
import { AccountPickerModal } from "@/components/expenses/account-picker-modal";
import { LineIconButton } from "@/components/expenses/line-icon-button";
import { Modal, FilterModalFooter } from "@/components/expenses/modal";
import { ConfirmModal } from "@/components/expenses/confirm-modal";
import { useBusy } from "@/components/expenses/busy";
import { TRASH_RESTORE_NOTE } from "@/lib/expenses/trash";
import { type AccountDTO } from "@/lib/expenses/accounts";
import { type AccountTypeDTO } from "@/lib/expenses/account-types";
import { SelectionBar, SelectionDot, SelectionToggle, useSelection } from "@/components/expenses/selection-bar";
import { SortArrows, SortToggle } from "@/components/expenses/sort-controls";
import { StickyToolbar } from "@/components/expenses/sticky-toolbar";
import { NotebookSheet } from "@/components/expenses/notebook";
import { EmptyListCard, ListCard, ListRow } from "@/components/expenses/list-row";
import { topLevelCategories, subCategoriesOf, categoryColorClass, isSystemCategory, type CategoryDTO, type CategoryKind } from "@/lib/expenses/categories";

/** 編輯既有分類／子分類用（點清單裡的一列開啟）；新增（不管頂層還是子分類）都走下面的
 *  batchTarget／CategoryBatchModal，兩種彈窗各自管各自的狀態。 */
type BatchTarget = { parentId?: string };

/** 收支分類頁。資料都是 page.tsx 在伺服器上讀好傳進來的，所以沒有「載入中」這個狀態，
 *  也不需要骨架：第一次畫出來就是有資料的畫面。 */
export function CategoriesView({
  initialCategories,
  /** 每個分類有幾筆交易。只拿來顯示「N 筆」跟刪除前的提示，這一頁不會改交易，所以
   *  不用放進 state。 */
  counts,
  /** 編輯分類時可以指定「預設帳戶」，所以這一頁要知道有哪些帳戶；帳戶選擇彈窗還要靠
   *  帳戶類型分資產／負債兩組、取得類型圖示。兩份都是別的頁面在改的，這一頁只讀。 */
  accounts,
  accountTypes,
}: {
  initialCategories: CategoryDTO[];
  counts: Record<string, number>;
  accounts: AccountDTO[];
  accountTypes: AccountTypeDTO[];
}) {
  const [batchRequests] = useState(createExpenseBatch);
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);
  const showToast = useToast();
  const runBusy = useBusy();
  const showDeleteToast = useUndoDelete();
  const [modal, setModal] = useState<CategoryDTO | null>(null);
  const [batchTarget, setBatchTarget] = useState<BatchTarget | null>(null);
  const [kind, setKind] = useState<CategoryKind>("支出");
  const [deleteConfirm, setDeleteConfirm] = useState<{ ids: string[]; inUseCount: number; subCount: number } | null>(null);
  // 排序模式：每一列右邊長出 ↑↓。跟多選模式互斥——兩個都開的話一列右邊會擠進打勾、
  // 筆數跟兩顆箭頭，而且點一下到底是要選取還是要移動也說不清楚。
  const [sorting, setSorting] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const categoryRows = useRef(new Map<string, HTMLDivElement>());

  // 新增完成、彈窗關閉且子項目展開後才捲動，不重新讀取伺服器資料。
  useEffect(() => {
    if (!scrollTarget || batchTarget) return;
    const frame = requestAnimationFrame(() => {
      categoryRows.current.get(scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [scrollTarget, batchTarget]);

  function toggleExpanded(id: string) {
    setExpandedIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleSave(
    draft: Pick<CategoryModalDraft, "name"> &
      Partial<Pick<CategoryModalDraft, "icon" | "color" | "kind" | "defaultAccountId">> & { budgetAmount?: number | null },
  ) {
    if (!modal) return;
    const data: { categories?: CategoryDTO[] } = await expenseFetch("/api/expenses/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: modal.id, ...draft }),
    })
      .then((res) => res.json());
    if (data.categories) setCategories(data.categories);
    showToast(TOAST.saved);
    setModal(null);
  }

  /** 真的刪（單筆或多選批次共用）。一律帶 force——確認彈窗已經把「有幾筆交易會被改掛到
   *  未分類」講過了，進到這裡就是使用者已經同意的意思，再被 409 擋一次只會變成要按兩次。
   *
   *  還是保留 force 參數跟 409 的處理：API 的約定是「沒帶 force 又有紀錄在用就擋」，
   *  擋下來的那幾筆不能算進「已刪除 N 筆」的提示裡。 */
  async function tryDeleteCategories(ids: string[], force: boolean) {
    let latest = categories;
    const blocked: string[] = [];
    const trashIds: (string | undefined)[] = [];
    let totalInUse = 0;
    for (const id of ids) {
      const res = await expenseFetch(`/api/expenses/categories?id=${id}${force ? "&force=1" : ""}`, { method: "DELETE", allowConflict: true });
      if (!res) continue;
      const data: { categories?: CategoryDTO[]; inUseCount?: number; trashId?: string } = await res.json();
      if (res.status === 409) {
        blocked.push(id);
        totalInUse += data.inUseCount ?? 0;
      } else if (data.categories) {
        latest = data.categories;
        trashIds.push(data.trashId);
      }
    }
    setCategories(latest);
    // 被 409 擋下的那幾筆不算刪掉了，所以用「送出的筆數 － 被擋下的」當真正刪掉的數量；
    // 一筆都沒刪成功時不報，不然使用者會以為刪掉了。
    const deleted = ids.length - blocked.length;
    if (deleted > 0) {
      // 復原會把分類、子分類、預算規則，以及「被改掛到未分類的那幾筆交易」一起拿回來
      // （見 categories.server.ts 的 reassigned）。
      showDeleteToast(
        trashIds,
        async () => {
          const fresh: { categories?: CategoryDTO[] } = await expenseFetch("/api/expenses/categories").then((r) => r.json());
          if (fresh.categories) setCategories(fresh.categories);
        },
        `刪除成功，共 ${deleted} 筆`,
      );
    }
    return { blocked, totalInUse };
  }

  /** 選取的這批裡，主分類底下總共掛著幾個子分類——刪主分類會連子分類一起刪掉
   *  （見 categories.server.ts 的 deleteCategory），刪之前要先講清楚。 */
  function subCount(ids: string[]): number {
    return categories.filter((c) => c.parentId && ids.includes(c.parentId)).length;
  }

  /** 這批分類（含底下的子分類）身上總共掛了幾筆交易。
   *
   *  用的是 page.tsx 傳進來的 counts，所以確認彈窗不必先打一次 API 去問——以前是「先
   *  試刪、被擋下來才知道有幾筆」，所以沒被擋的那種（乾淨的分類）根本不會跳確認。 */
  function inUseCount(ids: string[]): number {
    const all = new Set(ids);
    for (const c of categories) if (c.parentId && ids.includes(c.parentId)) all.add(c.id);
    return [...all].reduce((sum, id) => sum + (counts[id] ?? 0), 0);
  }

  /** 刪除分類一律先問。
   *
   *  **為什麼不分情況**：本來是「有子分類或有紀錄在用才問，乾淨的直接刪」，結果變成
   *  「刪得掉的不問、刪不掉的才問」，剛好跟直覺相反——使用者在列表上勾了幾個分類按刪除，
   *  什麼都沒跳就少了幾列。刪分類的副作用（連帶子分類、交易被改掛到未分類）正是最需要
   *  先講一聲的那種，所以不管乾不乾淨都走同一道確認，差別只在彈窗裡多講幾句。 */
  function askDelete(ids: string[]) {
    // 系統分類（未分類、手續費）根本選不到、編輯彈窗也沒有刪除鈕（見 selectableIds
    // 跟底下的 onDelete），所以這裡不用再濾一次「哪些不能刪」——伺服器那邊還有一道
    // 守門（categories.server.ts 的 deleteCategory）。
    if (ids.length === 0) return;
    setDeleteConfirm({ ids, inUseCount: inUseCount(ids), subCount: subCount(ids) });
  }

  function handleDelete() {
    if (!modal) return;
    const ids = [modal.id];
    setModal(null);
    askDelete(ids);
  }

  function handleBulkDelete() {
    askDelete([...selection.selectedIds]);
  }

  async function handleForceDelete() {
    if (!deleteConfirm) return;
    await runBusy("刪除中…", () => tryDeleteCategories(deleteConfirm.ids, true));
    setDeleteConfirm(null);
    selection.exit();
  }

  // 逐筆建立，避免同層排序編號衝突；只回報實際成功的筆數。
  async function handleBatchSave(items: CategoryBatchItem[]) {
    if (!batchTarget) return;
    let latest = categories;
    const created: CategoryDTO[] = [];
    let failure = "";
    for (const item of items) {
      const response = await batchRequests.fetch("/api/expenses/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, parentId: batchTarget.parentId }),
      });
      const data: { categories?: CategoryDTO[]; error?: string } = await response?.json() ?? {};
      if (!response?.ok || !data.categories) {
        failure = data.error ?? "新增失敗，請稍後再試";
        break;
      }
      const knownIds = new Set(latest.map((category) => category.id));
      created.push(...data.categories.filter((category) => !knownIds.has(category.id)));
      latest = data.categories;
    }
    if (created.length === 0) {
      showToast(failure || "未新增分類");
      return;
    }
    setCategories(latest);
    setExpandedIds((previous) => new Set([...previous, ...created.map((category) => category.parentId ?? category.id)]));
    // 清除會隱藏新分類的篩選，並切到最後一筆新增分類所屬的收支分頁。
    const target = created[created.length - 1];
    setKind(target.kind);
    setAccountFilter("");
    setUnassignedOnly(false);
    setScrollTarget(target.id);
    batchRequests.clear();
    setBatchTarget(null);
    showToast(failure ? `已新增 ${created.length} 筆；${failure}` : created.length === 1 ? TOAST.created : `已新增 ${created.length} 筆`);
  }

  // 依預設帳戶篩選（跟明細頁那顆篩選同一個位置、同一顆圖示）。
  //  accountFilter  ＝ 只看預設帳戶是這一個的分類（空字串＝不篩）
  //  unassignedOnly ＝ 只看還沒設預設帳戶的分類
  // 兩個互斥：選了某個帳戶就不可能同時「沒設帳戶」。
  const [filterOpen, setFilterOpen] = useState(false);
  const [accountFilter, setAccountFilter] = useState("");
  const [unassignedOnly, setUnassignedOnly] = useState(false);

  const [filterSnapshot, setFilterSnapshot] = useState({ accountFilter, unassignedOnly });
  function openFilters() { setFilterSnapshot({ accountFilter, unassignedOnly }); setFilterOpen(true); }
  function cancelFilters() { setAccountFilter(filterSnapshot.accountFilter); setUnassignedOnly(filterSnapshot.unassignedOnly); setFilterOpen(false); }
  // 批次改預設帳戶分三步：勾選分類 → 挑帳戶（accountPicker）→ 工具列顯示「修改帳戶 →
  // 玉山銀行」，按「完成」才送出。pendingAccount 存的就是「挑好但還沒套用」的那個帳戶。
  //
  // **為什麼不挑完就送**：挑帳戶的彈窗一關，手指還在原地，幾十個分類的預設帳戶就已經
  // 被改掉了，而且使用者沒有任何機會複查自己剛剛點到哪一個。
  const [accountPickerOpen, setAccountPickerOpen] = useState(false);
  const [pendingAccount, setPendingAccount] = useState<{ accountId: string | undefined } | null>(null);


  // 篩的是主分類——預設帳戶只設在主分類上，子分類跟著它的主分類一起出現或消失。
  const allParents = topLevelCategories(categories, kind);
  const parents = allParents.filter((c) => {
    if (unassignedOnly) return !c.defaultAccountId;
    if (accountFilter) return c.defaultAccountId === accountFilter;
    return true;
  });
  const filterCount = (accountFilter ? 1 : 0) + (unassignedOnly ? 1 : 0);
  // 排序時「未分類」不參與：它固定在最後一個（見 topLevelCategories），給它上下箭頭
  // 等於給一個按了會被打回原位的按鈕。它前面那一個的「往下」也要跟著收掉。
  // 系統分類（手續費、未分類）不參與排序：它們的位置是固定的，給上下箭頭等於給一個
  // 按了會被打回原位的按鈕。
  const sortable = parents.filter((c) => !isSystemCategory(c));

  // **只有主分類能勾，子分類跟著主分類走**（勾了主分類，它底下的子分類會一起顯示成
  // 打勾、但點不動，整列淡化）。
  //
  // 為什麼不讓子分類自己被勾：這一頁兩個批次動作的對象都是主分類——「修改帳戶」的預設
  // 帳戶照設計只設在主分類上（見 categories.ts 的 defaultAccountForCategory），刪除主分類
  // 本來就會連子分類一起刪（見 categories.server.ts 的 deleteCategory）。開放單獨勾子分類
  // 的話，使用者會以為「勾了三個子分類按修改帳戶」會有作用，實際上全部被略過；而勾了
  // 主分類卻沒勾子分類，刪除時子分類還是會跟著消失，等於畫面上的勾選跟真正會發生的事
  // 對不起來。改成「子分類只是顯示主分類的狀態」，勾到什麼就會刪到什麼。
  //
  // **系統分類（未分類、手續費）兩個都不能勾**：它們是系統固定會有的分類，刪不掉，
  // 勾得起來卻刪不掉等於讓人白勾一輪、按了刪除才被打回票。要改手續費的預設帳戶，
  // 點那一列進編輯彈窗一樣改得到。排序那邊也是同一條規則（見上面的 sortable）。
  const selectableIds = parents.filter((c) => !isSystemCategory(c)).map((c) => c.id);
  const selection = useSelection(selectableIds);

  /** 勾起來的項目裡，真正會被「改帳戶」動到的那幾個。
   *
   *  **只有主分類**：預設帳戶照設計只設在主分類上，子分類是沿用主分類的（見 categories.ts
   *  的 defaultAccountForCategory）。把它寫進子分類不但沒有作用，之後還會變成一堆對不起來
   *  的殘留資料，所以勾到子分類就當作沒勾到。 */
  function selectedTopLevel(): CategoryDTO[] {
    return parents.filter((c) => selection.selectedIds.has(c.id));
  }

  function accountName(accountId: string | undefined): string {
    return accounts.find((a) => a.id === accountId)?.name ?? "（已刪除帳戶）";
  }

  /** 真的送出批次改帳戶。整批 id 一次 PATCH 給後端跑——本來是前端迴圈一筆一個請求，
   *  勾二三十個分類就是二三十個來回，而且每個回應都帶一份完整 categories，前端還得自己
   *  決定哪一份才是最新的。 */
  async function applyDefaultAccount() {
    const accountId = pendingAccount?.accountId;
    const targets = selectedTopLevel();
    if (targets.length === 0) return;
    const data: { updated?: number; categories?: CategoryDTO[]; error?: string } = await runBusy("修改中…", () =>
      expenseFetch("/api/expenses/categories", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: targets.map((c) => c.id), defaultAccountId: accountId ?? null }),
      })
        .then((res) => res.json()),
    );
    // 失敗要講出來。本來不管結果都報「改好了」，所以這個功能壞掉（打到不存在的 PATCH、
    // 回 405）整整一版都沒人發現——畫面上看起來成功，重新整理才知道沒變。
    if (!data.categories) {
      showToast(data.error ?? "未能更新預設帳戶，請重試");
      return;
    }
    setCategories(data.categories);
    // 勾到的子分類不會被改到（預設帳戶只設在主分類上），所以直接把「改了幾個」講出來，
    // 不要讓使用者拿「已選 8 項」去對「改好了」然後以為有幾個漏掉。
    const skipped = selection.selectedIds.size - targets.length;
    const what = accountId ? `「${accountName(accountId)}」` : "不指定帳戶";
    const n = data.updated ?? targets.length;
    showToast(skipped > 0 ? `已修改 ${n} 筆主分類：${what}（子項目沿用主分類）` : `已修改 ${n} 筆分類：${what}`);
    setPendingAccount(null);
    selection.exit();
  }

  /** 挑完帳戶只記下來，不送出：工具列會換成待確認狀態，等「完成」。 */
  function handleAccountPicked(accountId: string | undefined) {
    setAccountPickerOpen(false);
    setPendingAccount({ accountId });
  }

  /** 一個主分類右邊要顯示的筆數＝它自己的 ＋ 底下所有子項目的。
   *
   *  有子項目的主分類一定要選到子項目才能記帳（見 categories.ts 的 needsSubcategory），
   *  所以它自己的筆數永遠是 0——直接顯示那個 0 會讓人以為「餐飲完全沒在花錢」，其實
   *  錢都記在早餐／午餐／晚餐上。沒有子項目的主分類則本來就是終點，加總起來就是它
   *  自己的筆數，同一條算式兩種情況都對。
   *
   *  還是把自己的加進去：改版前（還沒拆子分類時）記在主分類身上的舊紀錄、以及強制
   *  刪除子分類後被改掛回主分類的紀錄，都會掛在主分類自己身上，漏掉就對不上總數。 */
  function totalCount(parentId: string): number {
    return (counts[parentId] ?? 0) + subCategoriesOf(categories, parentId).reduce((sum, sub) => sum + (counts[sub.id] ?? 0), 0);
  }

  /** 把 group 這一層重排成 nextIds 的順序，回傳整份 categories 的新陣列。
   *
   *  categories 這個陣列的順序就是伺服器上的 order，所以本地端要立刻反映，只要把這一層
   *  原本佔的那幾個位置，按新順序重新填回去就好——不用自己維護一份 order 數字。
   *
   *  topLevelCategories 會把「未分類」挪到最後，但它不參與排序（sortable 已經把它濾掉），
   *  其餘項目的相對順序跟這個陣列一致，所以位置對得起來。 */
  function reorderLocal(group: CategoryDTO[], nextIds: string[]): CategoryDTO[] {
    const positions = group.map((g) => categories.findIndex((c) => c.id === g.id)).sort((a, b) => a - b);
    const byId = new Map(categories.map((c) => [c.id, c]));
    const next = [...categories];
    nextIds.forEach((id, i) => {
      const cat = byId.get(id);
      if (cat) next[positions[i]] = cat;
    });
    return next;
  }

  /** 把 group 裡第 index 筆往上／往下移一格。
   *
   *  先改本地畫面再送出（樂觀更新）：點一下就要看到它動，等伺服器來回的話連點幾下會
   *  一卡一卡的。送出的是整層排好的 id 順序，不是「跟上一個交換」（見
   *  categories.server.ts 的 reorderCategories）。 */
  async function move(group: CategoryDTO[], index: number, delta: number) {
    const target = index + delta;
    if (target < 0 || target >= group.length) return;
    const nextGroup = [...group];
    [nextGroup[index], nextGroup[target]] = [nextGroup[target], nextGroup[index]];
    const nextIds = nextGroup.map((c) => c.id);
    setCategories(reorderLocal(group, nextIds));

    try {
      const data: { categories?: CategoryDTO[] } = await expenseFetch("/api/expenses/categories/order", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: nextIds }),
      })
        .then((res) => res.json());
      // 用伺服器回來的那份覆蓋，順便把 order 正規化的結果同步回畫面；失敗就留著樂觀更新
      // 的結果，重新整理後會回到伺服器上真正的順序。
      if (data.categories) setCategories(data.categories);
    } catch (cause) { setCategories(categories); throw cause; }
  }

  return (
    <div className="ex-notebook-page ex-notebook-categories flex flex-col gap-4">
      {/* 篩選圖示擺在標題右邊，跟明細頁同一顆、同一個位置——兩頁問的是同一件事
          （這份清單現在只看什麼），擺在不同地方會讓人每頁重找一次。
          有設條件時圖示轉紫，一眼看得出清單是被篩過的。 */}
      <PageHeader
        flush
        title="收支分類"
        help="主分類可新增子項目、設定預設帳戶；記帳時選子項目，報表會合計至主分類"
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

      {/* 新增搬到右下角的浮動按鈕（跟首頁新增交易、帳戶類型頁同一招），標題列空出來。 */}
      {/* 等資料回來才出現：它是 fixed、不佔版面，所以不需要骨架，但資料還沒回來就先浮在
          一片灰條上面很突兀（跟首頁、帳戶總表同一個處理）。 */}
      <FloatingAddButton onClick={() => setBatchTarget({})} label="新增分類" />

      <CategoryModal
        key={modal ? modal.id : "edit-closed"}
        open={modal !== null}
        isSubcategory={!!modal?.parentId}
        parentId={modal?.parentId}
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        excludeId={modal?.id}
        initial={modal ?? undefined}
        onClose={() => setModal(null)}
        onSave={handleSave}
        // 「未分類」不給刪（見 categories.server.ts 的守門），所以連刪除鈕都不顯示。
        onDelete={modal && isSystemCategory(modal) ? undefined : handleDelete}
      />

      <CategoryBatchModal
        key={batchTarget ? (batchTarget.parentId ?? "top") : "batch-closed"}
        open={batchTarget !== null}
        isSubcategory={!!batchTarget?.parentId}
        parentId={batchTarget?.parentId}
        categories={categories}
        lockedKind={kind}
        onClose={async () => { const saved = await batchRequests.latest<{ categories?: CategoryDTO[] }>(); if (saved?.categories) setCategories(saved.categories); batchRequests.clear(); setBatchTarget(null); }}
        onSave={handleBatchSave}
      />

      {/* 兩件事分開講：子分類會跟著一起消失、既有紀錄會被改掛到「未分類」。
          兩種情況可能同時發生，所以訊息是組出來的，不是二選一。 */}
      {/* 篩選：帳戶清單 ＋「只看未指定」。點了不立刻關窗——跟明細頁的篩選一樣，
          條件即時生效，完成只關閉彈窗。 */}
      <Modal
        open={filterOpen}
        onClose={cancelFilters}
        title="篩選"
        footer={<FilterModalFooter onCancel={cancelFilters} onClose={() => setFilterOpen(false)} hasFilters={filterCount > 0} onClear={() => { setAccountFilter(""); setUnassignedOnly(false); }} />}
      >
        <div className="flex flex-col gap-1.5">
          {/* 沒設預設帳戶的分類，記帳時不會自動帶帳戶。沒有這個開關的話，要找出「哪幾個
              還沒設」只能一個一個點開看。 */}
          <FieldLabel as="p">預設帳戶</FieldLabel>
          <button
            type="button"
            onClick={() => {
              setUnassignedOnly((v) => !v);
              // 兩個條件互斥：選了「只看未指定」就不該同時卡著某個帳戶。
              setAccountFilter("");
            }}
            className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
              unassignedOnly ? softSelectedOption : "border-[#ECE4FA] bg-white text-[#4A3B7C]"
            }`}
          >
            顯示不指定的分類
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel as="p">指定帳戶</FieldLabel>
          <div className="flex flex-wrap gap-2">
            {accounts.map((a) => {
              const active = accountFilter === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    setAccountFilter(active ? "" : a.id);
                    setUnassignedOnly(false);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active ? softSelectedOption : "border-[#ECE4FA] bg-white text-[#4A3B7C]"
                  }`}
                >
                  {a.name}
                </button>
              );
            })}
            {accounts.length === 0 && <p className={text.faint}>尚未建立帳戶</p>}
          </div>
        </div>
      </Modal>

      {/* 挑預設帳戶：不顯示餘額、「不指定」改成「不設預設帳戶」——這裡問的是「這類支出
          習慣從哪個戶頭出」，跟當下餘額無關（跟分類編輯彈窗裡那個挑法一致）。 */}
      <AccountPickerModal
        open={accountPickerOpen}
        title="修改帳戶"
        accounts={accounts}
        accountTypes={accountTypes}
        showBalance={false}
        unsetLabel="不設預設帳戶"
        onClose={() => setAccountPickerOpen(false)}
        onSelect={handleAccountPicked}
      />

      <ConfirmModal
        open={deleteConfirm !== null}
        // 標題講「刪什麼、幾個」；會連帶刪掉子分類是最需要先看到的那件事，所以它優先。
        title={
          (deleteConfirm?.subCount ?? 0) > 0
            ? "會連子項目一起刪除"
            : (deleteConfirm?.ids.length ?? 0) > 1
              ? `刪除 ${deleteConfirm?.ids.length} 個分類`
              : "刪除分類"
        }
        message={[
          (deleteConfirm?.subCount ?? 0) > 0 ? `底下的 ${deleteConfirm?.subCount} 個子項目也會一起刪除；` : "",
          (deleteConfirm?.inUseCount ?? 0) > 0
            ? "原有收支會改至「未分類」，可到收支紀錄重新歸類；"
            : "原有收支會改至「未分類」並保留；",
          TRASH_RESTORE_NOTE,
        ]
          .filter(Boolean)
          .join("")}
        onConfirm={handleForceDelete}
        onClose={() => setDeleteConfirm(null)}
      />

      {/* 這一列捲動時釘在卡片頂端：清單很長，排序／選取模式的「完成」在最上面，不釘住
          的話滑到底調整完要整頁滑回去才按得到（見 StickyToolbar）。 */}
      <StickyToolbar appearance="notebook">
        <div className="flex items-center justify-between gap-2">
        <SegmentedControl
          value={kind}
          onChange={setKind}
          options={[
            { value: "支出", label: "支出" },
            { value: "收入", label: "收入" },
          ]}
        />
        {/* 排序跟選取兩個模式互斥，開一個就把另一個關掉。 */}
        <div className="flex shrink-0 items-center gap-2">
          <SortToggle
            sorting={sorting}
            onToggle={() => {
              if (!sorting) selection.exit();
              setSorting((v) => !v);
            }}
          />
          <SelectionToggle
            selecting={selection.selecting}
            onToggle={() => {
              if (!selection.selecting) setSorting(false);
              selection.toggleMode();
            }}
          />
        </div>
        </div>

      {/* 選取工具列也在釘住的區塊裡：要刪的資料在最下面時，勾完不用再滑回頂端找「刪除」。 */}
      {selection.selecting && (
        <SelectionBar
          count={selection.selectedIds.size}
          total={selection.total}
          actions={[
            {
              label: "修改帳戶",
              onClick: () => {
                // 只勾到子分類時擋在這裡講原因，而不是讓他挑完帳戶才發現什麼都沒變。
                if (selectedTopLevel().length === 0) {
                  showToast("預設帳戶設在主分類上，請勾選主分類");
                  return;
                }
                setAccountPickerOpen(true);
              },
            },
          ]}
          pending={
            pendingAccount
              ? {
                  summary: `修改帳戶：→ ${pendingAccount.accountId ? accountName(pendingAccount.accountId) : "不設預設帳戶"}`,
                  confirmLabel: "完成",
                  onConfirm: applyDefaultAccount,
                  onCancel: () => setPendingAccount(null),
                }
              : undefined
          }
          onToggleAll={selection.toggleAll}
          onDelete={handleBulkDelete}
        />
      )}
      </StickyToolbar>

      <NotebookSheet>
        {filterCount > 0 && <FilterSummary summary={unassignedOnly ? "未指定預設帳戶的分類" : (accounts.find(a => a.id === accountFilter)?.name ?? "指定帳戶")} count={parents.length} onClear={() => { setAccountFilter(""); setUnassignedOnly(false); }} />}
        {parents.length === 0 ? (
          // 篩掉之後變空的，要講清楚是「被篩掉」不是「沒有分類」——不然使用者會以為
          // 自己的分類不見了（明細頁踩過同一個坑）。
          <EmptyListCard appearance="paper">
            {filterCount > 0 ? "沒有符合篩選條件的分類" : `尚未建立${kind}分類，點右下角的＋新增`}
          </EmptyListCard>
        ) : (
          <div className={`flex flex-col ${spacing.section}`}>
            {parents.map((c) => {
              const subs = subCategoriesOf(categories, c.id);
              const sortableIndex = sortable.indexOf(c);
              const expanded = sorting || (!selection.selecting && expandedIds.has(c.id));
              return (
                // 排序／選取模式下系統分類整張淡掉：它們位置固定、也刪不掉，淡化是讓人
                // 一眼看出「這張不用管」，而不是讓他去找為什麼那一列沒有箭頭／沒有勾選圈。
                <div key={c.id} ref={(node) => {
                  if (node) categoryRows.current.set(c.id, node);
                  else categoryRows.current.delete(c.id);
                }}>
                  <ListCard
                    appearance="paper"
                    className={`${
                      (sorting || selection.selecting) && isSystemCategory(c) ? "opacity-50" : ""
                    }`}
                  >
                    <ListRow
                      appearance="paper"
                      icon={c.icon}
                      iconClassName={categoryColorClass[c.color]}
                      name={
                        isSystemCategory(c) ? (
                          <span className="flex items-center gap-1.5">
                            {c.name}
                            <Badge>系統</Badge>
                          </span>
                        ) : (
                          c.name
                        )
                      }
                      // 排序模式下右邊換成 ↑↓：筆數跟箭頭擠在一起會太滿，而且排序時在意的
                      // 是順序不是筆數。主分類只在同一個收支分頁裡面移動（parents 已經篩過 kind）。
                      right={
                        // 排序模式：能動的顯示 ↑↓，系統分類什麼都不顯示——那個「0 筆紀錄」在
                        // 這個模式下既不能按也不是重點，留著只是噪音。
                        sorting ? (
                          isSystemCategory(c) ? undefined : (
                            <SortArrows
                              onUp={() => expenseEvent(() => move(sortable, sortableIndex, -1))()}
                              onDown={() => expenseEvent(() => move(sortable, sortableIndex, 1))()}
                              canUp={sortableIndex > 0}
                              canDown={sortableIndex < sortable.length - 1}
                            />
                          )
                        ) : (
                          <span className={text.muted}>{totalCount(c.id)} 筆紀錄</span>
                        )
                      }
                      // 系統分類（未分類、手續費）一律不給勾：它們刪不掉，給打勾圓點只是讓人
                      // 勾了一輪才在刪除時被打回票（跟 selectableIds、sortable 同一條規則）。
                      // 連圓點都不畫，而不是畫了點了沒反應——看得到的勾選框按不動更讓人困惑。
                      trailing={!sorting && !selection.selecting ? (
                        <button
                          type="button"
                          aria-label={`${expanded ? "收合" : "展開"}${c.name}子項目`}
                          aria-expanded={expanded}
                          aria-controls={subs.length > 0 ? `category-items-${c.id}` : undefined}
                          onClick={() => toggleExpanded(c.id)}
                          className="grid size-8 shrink-0 place-items-center rounded-full text-[#9C94C4]"
                        >
                          <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`.trim()}>
                            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      ) : undefined}
                      leading={selection.selecting && !isSystemCategory(c) ? <SelectionDot selected={selection.selectedIds.has(c.id)} /> : undefined}
                      onClick={
                        sorting ? undefined : () => (selection.selecting ? (isSystemCategory(c) ? undefined : selection.toggle(c.id)) : setModal(c))
                      }
                    />

                    {expanded && subs.length > 0 && (
                      <div id={`category-items-${c.id}`} className="ex-paper-sublist ex-paper-sublist--detail">
                        {subs.map((sub, subIndex) => (
                          // 選取模式下子分類整列淡掉、點不動：它的勾選狀態完全跟著上面那個
                          // 主分類（見 selectableIds 的說明），自己不是一個可以單獨勾的對象。
                          // 淡化跟系統分類同一種處理——讓人一眼看出「這幾列不用管」，而不是
                          // 去找為什麼點了沒反應。
                          <div key={sub.id} ref={(node) => {
                            if (node) categoryRows.current.set(sub.id, node);
                            else categoryRows.current.delete(sub.id);
                          }} className={selection.selecting && !isSystemCategory(c) ? "opacity-55" : ""}>
                            <ListRow
                              appearance="paper"
                              compact
                              name={sub.name}
                              // 子項目的 ↑↓ 只在 subs（同一個主分類底下）裡面移動，不會跨到別的分類。
                              right={
                                sorting ? (
                                  <SortArrows
                                    onUp={() => expenseEvent(() => move(subs, subIndex, -1))()}
                                    onDown={() => expenseEvent(() => move(subs, subIndex, 1))()}
                                    canUp={subIndex > 0}
                                    canDown={subIndex < subs.length - 1}
                                  />
                                ) : (
                                  <span className="tabular-nums">{counts[sub.id] ?? 0} 筆</span>
                                )
                              }
                              // 圓點照畫，但顯示的是主分類的狀態：勾了主分類就看得到「底下這幾個
                              // 也會一起」，不用自己推敲刪除會波及什麼。
                              leading={
                                selection.selecting && !isSystemCategory(c) ? <SelectionDot selected={selection.selectedIds.has(c.id)} /> : undefined
                              }
                              onClick={sorting || selection.selecting ? undefined : () => setModal(sub)}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                  </ListCard>

                  {expanded && !selection.selecting && !sorting && (
                    <div className="ex-notebook-category__add mt-3 ml-2">
                      <button
                        type="button"
                        onClick={() => setBatchTarget({ parentId: c.id })}
                        className="text-xs text-[#9C94C4] hover:underline"
                      >
                        ＋ 新增子項目
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </NotebookSheet>
    </div>
  );
}
