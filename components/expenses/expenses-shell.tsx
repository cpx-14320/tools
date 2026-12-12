"use client";

import type { ReactNode } from "react";
import { AiKeyScopeProvider } from "@/components/expenses/ai/use-ai-key";
import { DateFilterProvider } from "@/components/expenses/date-filter-context";
import { ExpensesMobileShell } from "@/components/expenses/expenses-mobile-shell";
import { ToastProvider } from "@/components/expenses/toast";
import { BusyProvider } from "@/components/expenses/busy";

/** 記帳本工具的外殼。只有手機版版面——記帳本整套畫面（底部導覽列、浮動新增按鈕、
 *  底部彈出的彈窗）都是照手機操作設計的，原本那個切到電腦版的按鈕只會把同一批元件
 *  塞進一個側邊欄版面，兩邊維護成本翻倍、實際上也沒在用，所以連同電腦版外殼一起移除。
 *  （共用的 LayoutModeProvider 還在，hub 跟搭乘車仍然有自己的電腦版。）
 *
 *  userId 是給 AiKeyScopeProvider 用的：OpenAI 金鑰存在 localStorage，要照帳號分格才
 *  不會在換帳號時被下一個人繼承（見 ai/use-ai-key.tsx）。沒登入時傳空字串，底下就一律
 *  當作「沒有金鑰」。 */
export function ExpensesShell({ userId, bookId, children, earliestRecordDate = null }: { userId: string; bookId?: string; children: ReactNode; earliestRecordDate?: string | null }) {
  return (
    <AiKeyScopeProvider userId={userId}>
      <DateFilterProvider earliestRecordDate={earliestRecordDate}>
        <ToastProvider>
          {/* 「處理中」遮罩擺在外殼這一層，每一頁才不用各自配一份 busy state（見 busy.tsx）。
              包在 ToastProvider 裡面：遮罩收掉時常常緊接著跳一個提示，提示要蓋在遮罩之上。 */}
          <BusyProvider>
            <div className="contents" data-expense-book-id={bookId}><ExpensesMobileShell>{children}</ExpensesMobileShell></div>
          </BusyProvider>
        </ToastProvider>
      </DateFilterProvider>
    </AiKeyScopeProvider>
  );
}
