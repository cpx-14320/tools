import type { ButtonHTMLAttributes, ReactNode } from "react";

/** 新增一則／明細／子項目共用原生1px邊框；圓角與虛線由同一個按鈕盒繪製，避免SVG變形。 */
export function DashedActionButton({ children, compact = false, pill = false, solid = false, padding = "default", className = "", type = "button", ...props }: {
  children: ReactNode;
  compact?: boolean;
  pill?: boolean;
  solid?: boolean;
  padding?: "default" | "none";
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} {...props} className={`inline-flex items-center justify-center gap-1.5 border border-[#ECE4FA] ${solid ? "border-solid" : "border-dashed"} ${pill ? "rounded-full text-xs font-medium" : compact ? "rounded-xl text-xs" : "rounded-xl text-sm"} ${padding === "none" ? "" : pill ? "px-3 py-1.5" : compact ? "px-4 py-2" : "px-4 py-2.5"} text-[#9C94C4] disabled:pointer-events-none disabled:opacity-50 ${className}`.trim()}>
      {children}
    </button>
  );
}
