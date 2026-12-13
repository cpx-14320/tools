import type { HTMLAttributes, ReactNode } from "react";
import { text } from "./theme";

/** 一般彈窗欄位及選項區的小標；字級、字重、顏色集中於text.modalLabel。 */
export function FieldLabel({ children, as: Tag = "span", tone = "default", className = "", ...props }: {
  children: ReactNode;
  as?: "span" | "p" | "legend";
  tone?: "default" | "muted";
} & HTMLAttributes<HTMLElement>) {
  return <Tag {...props} className={`${tone === "muted" ? text.modalLabelMuted : text.modalLabel} ${className}`.trim()}>{children}</Tag>;
}
