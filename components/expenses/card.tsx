import type { ReactNode } from "react";
import { cardShadow, colors, notebookTheme } from "./theme";

/** 記帳本共用卡片——白底、rounded-2xl、搭乘車那套淡紫陰影＋邊框，原本只有總覽頁
 *  （dashboard-view.tsx）自己定義了一份，現在搬出來給其他頁面一起用。Card 本身不帶
 *  padding（只負責外觀），內容的留白交給 CardBody，比照 components/ui.tsx 原本
 *  Card／CardBody 的分工，換頁面時版面结構不用跟著大改。 */
export function Card({ children, className = "", appearance = "default" }: { children: ReactNode; className?: string; appearance?: "default" | "notebook" | "paper" }) {
  return (
    <div
      className={(`${appearance === "notebook" ? "ex-notebook-card" : appearance === "paper" ? "ex-paper-surface" : `overflow-hidden rounded-2xl bg-white ${cardShadow}`} ${className}`).trim()}
      style={appearance === "paper" ? notebookTheme : appearance === "notebook" ? undefined : { border: `1px solid ${colors.border}` }}
    >
      {children}
    </div>
  );
}

export function CardBody({ children, className = "", padding = "default" }: { children: ReactNode; className?: string; padding?: "default" | "compact" }) {
  return <div className={(`${padding === "compact" ? "p-3" : "p-4"} ${className}`).trim()}>{children}</div>;
}
