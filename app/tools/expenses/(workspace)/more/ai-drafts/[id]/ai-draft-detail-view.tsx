"use client";

import { expenseFetch } from "@/lib/expenses/request";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NotebookSheet } from "@/components/expenses/notebook";
import { PageHeader } from "@/components/expenses/page-header";
import { StickyToolbar } from "@/components/expenses/sticky-toolbar";
import { BackLink } from "@/components/expenses/back-link";
import { TransactionModal, type TransactionModalDraft } from "@/components/expenses/transaction-modal";
import { AiDraftList } from "@/components/expenses/ai/ai-draft-list";
import { useToast } from "@/components/expenses/toast";
import { text } from "@/components/expenses/theme";
import { pendingItems, unclassifiedItems, type AiDraftDTO, type AiDraftItemDTO } from "@/lib/expenses/ai-drafts";
import type { CategoryDTO } from "@/lib/expenses/categories";
import type { AccountDTO } from "@/lib/expenses/accounts";
import type { AccountTypeDTO } from "@/lib/expenses/account-types";
import type { TransactionDTO } from "@/lib/expenses/transactions";
import type { TransferDTO } from "@/lib/expenses/transfers";

/** 一批解析結果的詳情——看、調整、略過其中的每一筆。
 *
 *  **寫入不在這一頁**：統一在上一層（勾選批次 → 確認）。本來這裡有一顆「寫入 N 筆」，
 *  跟上一層的確認是同一件事卻用不同的字、放在不同的地方，使用者得記兩套；而且一批一批
 *  點進去寫，重跑過好幾次的時候要點很多輪。 */
export function AiDraftDetailView({
  initialDraft,
  initialCategories,
  accounts,
  accountTypes,
  transactions,
  transfers,
}: {
  initialDraft: AiDraftDTO;
  initialCategories: CategoryDTO[];
  accounts: AccountDTO[];
  accountTypes: AccountTypeDTO[];
  transactions: TransactionDTO[];
  transfers: TransferDTO[];
}) {
  const router = useRouter();
  const showToast = useToast();
  const [draft, setDraft] = useState(initialDraft);
  // 分類可能在編輯彈窗裡被當場新增（CategoryGridPicker 有「＋ 新增」），所以要能就地更新。
  const [categories, setCategories] = useState(initialCategories);
  const [editing, setEditing] = useState<AiDraftItemDTO | null>(null);

  const unclassified = unclassifiedItems(draft);

  async function patchItem(key: string, patch: Record<string, unknown>) {
    const data: { draft?: AiDraftDTO } = await expenseFetch("/api/expenses/ai/drafts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ draftId: draft.id, key, ...patch }),
    })
      .then((r) => r.json());
    if (!data.draft) return;
    setDraft(data.draft);

    // **全部略過＝這一批沒有任何東西要記**：直接刪掉那一批，然後自己退回清單。
    //
    // 本來略過最後一筆之後會停在一張寫著「這一批都處理完了」的空白詳情頁，使用者得自己
    // 按返回；而那一批既沒寫進消費紀錄、也不再有待處理項目，待確認清單的篩選條件會把它
    // 濾掉——畫面上永遠看不到，文件卻一直留在資料庫裡。
    //
    // 刪掉而不是標成 discarded：跟清單上那顆「刪除」同一個判斷——標記只是讓它在畫面上
    // 消失，使用者以為刪掉了其實沒有。這一批什麼都沒寫出去，留著查不到任何東西。
    if (pendingItems(data.draft).length === 0) {
      await expenseFetch("/api/expenses/ai/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", draftId: draft.id }),
      });
      showToast("這一批都處理完了");
      // replace 不是 push：這一頁已經不存在了，留在歷史紀錄裡會讓返回鍵跳回一個 404。
      router.replace("/tools/expenses/more/ai-drafts");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 這是第二層頁面，底部導覽的「設定」只回得到設定頁，回不到上一層的批次清單，
          所以標題列補一顆返回（跟帳戶明細頁同一顆 BackLink）。 */}
      <StickyToolbar appearance="notebook">
        <PageHeader
          flush
          title="待確認"
          actions={<BackLink href="/tools/expenses/more/ai-drafts" label="返回待確認清單" />}
        />
      </StickyToolbar>

      {/* 小標就是當初打進去的那句話——使用者認得的是自己寫的字，不是日期或模型名稱。 */}
      <NotebookSheet>
        <div className="flex flex-col gap-4">
          <p className={`${text.muted} break-words`}>「{draft.inputSummary}」</p>

          <AiDraftList
            groupByDate
            draft={draft}
            categories={categories}
            onEdit={setEditing}
            onSkip={(item) => patchItem(item.key, { state: "skipped" })}
          />

          {unclassified.length > 0 && (
            <p className="rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]">
              有 {unclassified.length} 筆待補分類，請點該筆選擇分類或按「略過」
            </p>
          )}
        </div>
      </NotebookSheet>

      {/* 編輯用的是記帳本原本那個新增／編輯彈窗（跟 AI 記帳彈窗裡同一個），分類、
          名稱、日期、金額、帳戶全都能改，而且值已經帶好。 */}
      <TransactionModal
        key={editing ? editing.key : "closed"}
        open={editing !== null}
        title="確認這一筆"
        confirmLabel="改好了"
        categories={categories}
        accounts={accounts}
        accountTypes={accountTypes}
        transactions={transactions}
        transfers={transfers}
        defaultKind="支出"
        initial={
          editing
            ? {
                // 沒分類就帶 AI 判到的大分類（見 ai-mock 的 hint）：CategoryGridPicker 會
                // 自動展開那一類的「項目」那一排，使用者點一下就好。
                categoryId: editing.categoryId ?? editing.categoryHintId ?? "",
                amount: editing.amount,
                date: editing.date,
                note: editing.note,
                accountId: editing.accountId,
              }
            : undefined
        }
        onClose={() => setEditing(null)}
        onSave={async (next: TransactionModalDraft) => {
          if (editing) {
            await patchItem(editing.key, {
              categoryId: next.categoryId,
              amount: next.amount,
              date: next.date,
              note: next.note ?? null,
              accountId: next.accountId ?? null,
            });
          }
          setEditing(null);
        }}
        onCategoriesChange={setCategories}
      />
    </div>
  );
}
