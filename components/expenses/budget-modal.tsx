"use client";

import { useState } from "react";
import { Modal, Field, ModalFooter } from "./modal";
import { SegmentedControl } from "./button";
import { DateField } from "./date-field";
import { AmountKeypad, evaluateExpr } from "./amount-keypad";
import { text } from "./theme";
import { formatYearMonth } from "@/lib/format";
import type { CategoryDTO } from "@/lib/expenses/categories";

/** 設定某個分類「從某個月起」的預算。
 *
 *  生效月份在這裡選，不是在頁面最上面選一個全域的月份再回頭套用到每個分類——預算本來
 *  就是一個分類一個分類決定的（「餐飲從三月起多編一點」跟交通無關），全域月份會讓人
 *  以為那是「在看哪個月」而不是「要從哪個月開始改」。
 *
 *  這個分類已經設過的那幾筆列在頁面上分類名稱的下方（見 BudgetsView），不在這裡重複。 */
export function BudgetModal({
  open,
  category,
  initialYearMonth,
  currentAmount,
  onClose,
  earliestYearMonth = null,
  onSave,
  onDelete,
  notBudgeted = false,
}: {
  open: boolean;
  earliestYearMonth?: string | null;
  category: CategoryDTO | null;
  /** 生效月份的預設值；編輯既有的那一筆時帶它自己的月份。 */
  initialYearMonth: string;
  /** 金額輸入框的預設值。 */
  currentAmount: number;
  onClose: () => void;
  onDelete?: () => void | Promise<unknown>;
  notBudgeted?: boolean;
  onSave: (yearMonth: string, amount: number) => void | Promise<unknown>;
}) {
  const [yearMonth, setYearMonth] = useState(initialYearMonth);
  const [expr, setExpr] = useState(currentAmount > 0 ? String(currentAmount) : "");
  const [mode, setMode] = useState<"budget" | "none">(notBudgeted ? "none" : "budget");
  const amount = mode === "none" ? 0 : evaluateExpr(expr);
  const [error, setError] = useState("");

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={category ? `編輯預算 ${category.name}` : "設定預算"}
      stickyBottom={mode === "budget" ? <AmountKeypad expr={expr} onExprChange={setExpr} label="每月預算" /> : undefined}
      footer={
        <ModalFooter
          onClose={onClose}
          onDelete={onDelete}
          deleteLabel="刪除這次設定"
          deleteConfirm={{
            title: "刪除這次預算設定？",
            message: "這次設定將永久刪除，無法還原；各月份會依其他既有設定計算預算，可能重新沿用先前金額。收支紀錄會保留。",
          }}
          // return 不能省：onSave 是非同步的，把 Promise 交回 ModalFooter 才會在送出
          // 期間鎖住儲存鍵（見 category-batch-modal.tsx 同一個坑）。
          onConfirm={async () => {
            setError("");
            try {
              await onSave(yearMonth, amount);
            } catch (cause) {
              setError(cause instanceof Error ? cause.message : "儲存預算失敗，請稍後再試");
            }
          }}
          confirmDisabled={mode === "budget" && (!Number.isFinite(amount) || amount <= 0)}
          disabledHint={mode === "budget" && amount === 0 ? "不需預算可選擇「不編預算」" : undefined}
        />
      }
    >
      {error && <p role="alert" className="text-xs text-[#D1517E]">{error}</p>}
      <div role="group" aria-label="預算方式" className="flex flex-col gap-1.5">
        <p className={text.label}>預算方式</p>
        <SegmentedControl appearance="modal" className="self-start" value={mode} onChange={setMode} options={[
          { value: "budget", label: "編列預算" },
          { value: "none", label: "不編預算" },
        ]} />
      </div>
      <Field label="從哪個月開始">
        <DateField value={yearMonth} onChange={setYearMonth} granularity="month" earliestRecordDate={earliestYearMonth ? earliestYearMonth + "-01" : null} earliestRecordLabel="最早預算設定" emptyRecordLabel="目前尚無預算設定" />
      </Field>

      <p className={`${text.muted} leading-relaxed`}>
        從 <span className="font-bold text-[#4A3B7C]">{formatYearMonth(yearMonth)}</span> 起{mode === "none" ? "不編預算" : "每個月沿用這個金額"}，直到下一次設定
        {mode === "none" && <span className="mt-1 block">先前月份的預算會保留；這與刪除設定不同</span>}
      </p>
    </Modal>
  );
}
