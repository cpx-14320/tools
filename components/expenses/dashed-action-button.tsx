import type { ButtonHTMLAttributes, ReactNode } from "react";
import { colors } from "./theme";

/** 新增一則／明細／子項目共用；SVG固定10px線段與8px間距，不依瀏覽器猜測虛線長度。 */
export function DashedActionButton({ children, compact = false, pill = false, padding = "default", className = "", type = "button", ...props }: {
  children: ReactNode;
  compact?: boolean;
  pill?: boolean;
  padding?: "default" | "none";
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} {...props} className={`relative inline-flex items-center justify-center gap-1.5 ${pill ? "rounded-full text-xs font-medium" : compact ? "rounded-xl text-xs" : "rounded-xl text-sm"} ${padding === "none" ? "" : pill ? "px-3 py-1.5" : compact ? "px-4 py-2" : "px-4 py-2.5"} text-[#9C94C4] disabled:pointer-events-none disabled:opacity-50 ${className}`.trim()}>
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none">
        <rect x="0.5" y="0.5" width="calc(100% - 1px)" height="calc(100% - 1px)" rx={pill ? 999 : 12} stroke={colors.border} strokeWidth="1" strokeDasharray="10 8" />
      </svg>
      {children}
    </button>
  );
}
