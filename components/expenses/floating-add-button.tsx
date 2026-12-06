"use client";

import type { ReactNode } from "react";
import { InlineIcon } from "./icon-avatar";
import { ICON_PATHS } from "./icon-paths";

/** 共用44px浮動新增鈕；紙感PNG以32px顯示，點擊範圍與底部安全距離維持。 */
export function FloatingAddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="fixed right-5 z-20 grid size-11 place-items-center rounded-full bg-transparent"
      style={{ bottom: FLOATING_BOTTOM }}
    >
      <InlineIcon icon={ICON_PATHS.floatingAdd} className="size-8" />
    </button>
  );
}

/** 主浮動鈕離底部多高（避開導覽列）。疊在它上面的次要鈕要照這個往上推。 */
const FLOATING_BOTTOM = "calc(env(safe-area-inset-bottom) + 5.5rem)";

/** 疊在主浮動鈕正上方的次要動作鈕（資產總表的「轉帳」）。
 *
 *  跟主鈕同一條垂直線、同樣 44px，但走白底細框而不是漸層實心——它是次要動作，
 *  兩顆都做成實心紫的話會分不出哪一顆是主要的「新增」。
 *  位置＝主鈕的高度（44px）再加 12px 間距，所以兩顆之間永遠等距，不用各自寫死數字。 */
export function FloatingSecondaryButton({
  icon,
  onClick,
  label,
  disabled = false,
  appearance = "default",
}: {
  icon: ReactNode;
  onClick: () => void;
  label: string;
  disabled?: boolean;
  /** 圖片包含圓底時，不再增加白底與邊線。 */
  appearance?: "default" | "art";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`fixed right-5 z-20 grid size-11 place-items-center rounded-full disabled:opacity-60 ${appearance === "art" ? "bg-transparent" : "border border-[#ECE4FA] bg-white text-[#9A82C8] shadow-[0_8px_20px_-6px_rgba(154,130,200,0.35)] transition-opacity hover:opacity-90 disabled:text-[#C7BFE6]"}`}
      style={{ bottom: `calc(${FLOATING_BOTTOM} + 2.75rem + 0.75rem)` }}
    >
      {icon}
    </button>
  );
}
