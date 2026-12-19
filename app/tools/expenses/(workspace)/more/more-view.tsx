"use client";

import { expenseFetch, expenseEvent } from "@/lib/expenses/request";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { EXPENSE_TOOL_ICONS, ICON_PATHS } from "@/components/expenses/icon-paths";
import { DataManagementModal } from "@/components/expenses/data-management-modal";
import { ConfirmModal } from "@/components/expenses/confirm-modal";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";
import { AiSettingsSection } from "@/components/expenses/ai/ai-settings-section";
import { IconAvatar } from "@/components/expenses/icon-avatar";
import { text } from "@/components/expenses/theme";
import { PetOsBubble } from "@/components/expenses/pet-os-bubble";
import { NotebookHeader, NotebookSection, NotebookSheet } from "@/components/expenses/notebook";

interface SettingItem {
  href: string;
  label: string;
  desc: string;
  icon: string;
}

/** 設定頁依用途分成幾個小區，比照搭乘車設定頁的「小標題＋一張分隔卡片」排法，不要像
 *  之前那樣九個項目擠成一長條、看不出哪些是同一類的東西。 */
const GROUPS: { heading: string; items: SettingItem[] }[] = [
  {
    // 這一區是「記帳之前要先定義好的東西」：分類、預算、帳戶類型。資產總表不放這裡——
    // 設定頁只處理設定，看餘額跟淨資產是資產頁的事，底部導覽列本來就有入口。
    heading: "分類、預算與帳戶",
    items: [
      { href: "/tools/expenses/categories", label: "收支分類", desc: "管理支出與收入的分類、子項目", icon: ICON_PATHS.settingCategories },
      { href: "/tools/expenses/budgets", label: "預算設定", desc: "依月份設定各分類的預算", icon: ICON_PATHS.settingBudgets },
      { href: "/tools/expenses/account-types", label: "帳戶類型", desc: "管理資產、負債帳戶類型", icon: ICON_PATHS.settingAccountTypes },
    ],
  },
  {
    heading: "目標與排程",
    items: [
      { href: "/tools/expenses/goals", label: "存錢目標", desc: "設定目標、追蹤進度", icon: ICON_PATHS.settingGoals },
      { href: "/tools/expenses/recurring", label: "固定收支", desc: "設定重複收支，到期後再確認入帳", icon: ICON_PATHS.settingRecurring },
    ],
  },
];

type ResetScope = "records" | "all" | "demo-added" | "demo-restore";

/** 這一頁所屬的工具，用來把自己從「其他小工具」的清單裡排除。 */
const CURRENT_TOOL_ID = "expenses";

export function MoreView({
  bookMode,
  personalStarted,
  /** 固定收支有幾期到期還沒確認——只拿來在那一列右邊掛一顆數字徽章。到期的那幾期現在
   *  不會自動入帳（見 recurring-rules.server.ts 的 listPendingOccurrences），不在這裡提示
   *  的話，使用者要自己想到去固定收支頁才看得到。
   *
   *  由 page.tsx 在伺服器上算好傳進來。清除資料後的 router.refresh() 會重跑那一頁，
   *  這個數字跟著歸零，不用自己再打一次 API。 */
  pendingCount,
  aiEnabled,
  aiDraftCount,
  trashCount,
}: {
  bookMode: "personal" | "demo";
  personalStarted: boolean;
  pendingCount: number;
  /** AI 記帳整區的狀態。整個功能在這一頁的接觸點只有下面那一行 <AiSettingsSection />，
   *  不要的話刪那一行＋刪 components/expenses/ai/ 資料夾就乾淨了。 */
  aiEnabled: boolean;
  /** 還沒處理完的解析批次有幾批——只拿來掛在那一列右邊的徽章，清單本身在
   *  /more/ai-drafts 那一頁自己讀。 */
  aiDraftCount: number;
  /** 垃圾桶裡有幾項。空的時候那一區整個不顯示（見下面）；清單本身在 /more/trash
   *  那一頁自己讀。 */
  trashCount: number;
}) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const otherTools = TOOLS_REGISTRY.filter((t) => t.toolId !== CURRENT_TOOL_ID && (user?.tools ?? []).includes(t.toolId));
  const [managementOpen, setManagementOpen] = useState(false);
  const [resetScope, setResetScope] = useState<ResetScope | null>(null);
  // 預設不勾：清資料多半是想重新記帳，不是想放棄養成進度。
  const [resetPet, setResetPet] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  async function handleReset(scope: ResetScope) {
    const response = await expenseFetch("/api/expenses/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scope, expectedBook: bookMode, includePet: scope === "all" && resetPet }),
    });
    const data: { total?: number; error?: string } = await response.json().catch(() => {
      throw new Error("清除失敗，伺服器回應異常，請稍後再試");
    });
    if (!response.ok || typeof data.total !== "number") {
      throw new Error(data.error || "清除失敗，請稍後再試");
    }
    setResult(scope === "demo-restore" ? `已恢復 ${data.total} 筆系統範例` : `已清除 ${data.total} 筆資料`);
    router.refresh();
  }

  return (
    <div className="ex-settings">
      <NotebookHeader scene title="設定"><PetOsBubble lines={["整理設定，記帳更順手"]} className="ex-settings-header__bubble" /></NotebookHeader>

      <NotebookSheet>
        {GROUPS.map((group) => (
          <NotebookSection appearance="bookmark" key={group.heading} title={group.heading}>
            {group.items.map((item) => (
              <Link key={item.href} href={item.href} className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3">
                <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={item.icon} />
                <span className="ex-notebook-row__copy">
                  <span className={`ex-notebook-row__title ${text.rowTitle}`}>{item.label}</span>
                  <span className="ex-notebook-row__description mt-1 text-xs font-normal">{item.desc}</span>
                </span>
                {item.href === "/tools/expenses/recurring" && pendingCount > 0 && (
                  <span aria-label={String(pendingCount) + " 筆待確認"} className="ex-notebook-count py-0.75 px-1.75 text-xs font-normal">{pendingCount}</span>
                )}
                <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
              </Link>
            ))}
          </NotebookSection>
        ))}

        <AiSettingsSection initialEnabled={aiEnabled} draftCount={aiDraftCount} />

        <NotebookSection appearance="bookmark" title="資料管理">
          <Link href="/tools/expenses/more/data" className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3">
            <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.settingExport} />
            <span className="ex-notebook-row__copy">
              <span className={`ex-notebook-row__title ${text.rowTitle}`}>匯出／匯入資料</span>
              <span className="ex-notebook-row__description mt-1 text-xs font-normal">收支紀錄、分類、預算設定的 CSV</span>
            </span>
            <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
          </Link>
          <button type="button" onClick={()=>setManagementOpen(true)} className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3">
            <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.settingBookManagement} />
            <span className="ex-notebook-row__copy"><span className={`ex-notebook-row__title ${text.rowTitle}`}>帳本切換／資料清除</span><span className="ex-notebook-row__description mt-1 text-xs font-normal">切換範例與個人帳本，清除資料或恢復系統範例</span></span><span aria-hidden="true" className="ex-notebook-row__chevron text-2xl">›</span>
          </button>

          {trashCount > 0 && (
            <Link href="/tools/expenses/more/trash" className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3">
              <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.settingTrash} />
              <span className="ex-notebook-row__copy">
                <span className={`ex-notebook-row__title ${text.rowTitle}`}>最近刪除</span>
                <span className="ex-notebook-row__description mt-1 text-xs font-normal">還原誤刪的紀錄，或永久刪除</span>
              </span>
              <span className="ex-notebook-count py-0.75 px-1.75 [.ex-notebook-row__copy_>_&]:mt-1.5 text-xs font-normal">{trashCount}</span>
              <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
            </Link>
          )}
        </NotebookSection>

        {otherTools.length > 0 && (
          <NotebookSection appearance="bookmark" title="其他小工具" action={<a href="https://tools-orpin-seven.vercel.app/" className="text-xs text-[#9C94C4]">工具總覽</a>}>
            {otherTools.map((tool) => (
              <Link key={tool.toolId} href={tool.href} className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3">
                <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={EXPENSE_TOOL_ICONS[tool.toolId] ?? ICON_PATHS.navSettings} />
                <span className="ex-notebook-row__copy">
                  <span className={`ex-notebook-row__title ${text.rowTitle}`}>{tool.name}</span>
                </span>
                <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
              </Link>
            ))}
          </NotebookSection>
        )}

        <NotebookSection appearance="bookmark" title="帳號" action={<span className="text-xs text-[#9C94C4]" title={user ? `登入帳號：${user.username}` : undefined}>{user?.username}</span>}>
          <button type="button" onClick={() => expenseEvent(handleLogout)()} className="ex-notebook-row gap-[var(--ex-row-gap,9px)] p-3">
            <IconAvatar className="bg-cat-a-bg text-cat-a-fg" icon={ICON_PATHS.settingLogout} />
            <span className="ex-notebook-row__copy">
              <span className={`ex-notebook-row__title ${text.rowTitle}`}>登出</span>
            </span>
            <span aria-hidden="true" className="ex-notebook-row__chevron text-2xl font-normal">›</span>
          </button>
        </NotebookSection>


      </NotebookSheet>

      {managementOpen && <DataManagementModal personalStarted={personalStarted} activeBook={bookMode} onClose={()=>setManagementOpen(false)} onContinue={(scope, pet)=>{setManagementOpen(false);setResetPet(pet);setResetScope(scope);}} />}
      <ConfirmModal
        open={resetScope !== null}
        title={resetScope === "demo-restore" ? "恢復原始範例" : resetScope === "demo-added" ? "清除自行新增資料" : resetScope === "all" ? "清除全部資料" : "清除所有收支與帳戶轉帳"}
        message={
          resetScope === "demo-restore" ? "將還原被修改或刪除的系統範例；自行新增資料、個人帳本與養成進度皆保留" : resetScope === "demo-added" ? "將永久清除範例帳本自行新增的收支、轉帳、預算、目標、固定收支、解析草稿及最近刪除；系統範例、分類、帳戶、個人帳本與養成進度皆保留" : resetScope === "all"
            ? "將永久清除收支、帳戶轉帳、自訂分類、帳戶與類型、目標、固定收支、預算、待確認解析及最近刪除；保留系統預設分類、帳戶與類型，期初餘額歸零"
            : "將永久清除所有收支與帳戶轉帳；分類、帳戶、預算、目標、固定收支與養成進度皆保留"
        }
        option={
          resetScope === "all"
            ? { label: "一併清除帳號共用養成（影響範例與個人模式的星星、等級、物品及簽到）", checked: resetPet, onChange: setResetPet }
            : undefined
        }
        confirmLabel={resetScope === "demo-restore" ? "確定恢復" : "確定清除"}
        requireText={resetScope === "demo-restore" ? "恢復範例" : resetScope === "all" ? "清除全部" : "清除紀錄"}
        onConfirm={async () => {
          if (resetScope) await handleReset(resetScope);
        }}
        onClose={() => {
          setResetScope(null);
          // 關掉就把勾選歸零——下次打開不該留著上次的選擇，那是會多刪東西的方向。
          setResetPet(false);
        }}
      />

      <ConfirmModal open={result !== null} title="清除完成" message={result ?? ""} onlyAcknowledge onClose={() => setResult(null)} />
    </div>
  );
}
