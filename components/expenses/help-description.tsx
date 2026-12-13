import type { ReactNode } from "react";
import { text } from "./theme";

/** 點問號後顯示的功能說明；字級、顏色與行高只由text.helpDescription管理。 */
export function HelpDescription({ children }: { children: ReactNode }) {
  return typeof children === "string"
    ? <p className={text.helpDescription}>{children}</p>
    : <div className={text.helpDescription}>{children}</div>;
}
