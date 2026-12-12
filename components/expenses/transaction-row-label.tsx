import type { ReactNode } from "react";
import { IconAvatar } from "./icon-avatar";
import { formatCurrency } from "@/lib/format";
import { text, paperListTitle } from "./theme";

/** 交易列的「圖示＋標題＋副標」文字區塊——首頁最近消費（標題＝備註/分類名稱，副標＝
 *  日期）、消費紀錄列表、帳戶明細列表（標題＝備註/分類名稱，副標＝分類路徑）都是同一套
 *  長相，本來三個地方各自複製一份幾乎一樣的 JSX，字重／顏色很容易改了一處忘了改另外
 *  兩處（就是「最近消費」字重跟「收入來源」對不齊那次）。統一成這一個，標題固定用
 *  `text.body`、副標固定用 `text.muted`，之後要調整文字樣式只要改一個地方。
 *
 *  只回傳內容（圖示＋文字區塊），不包外層容器——呼叫端有的要包 `<li>`（首頁），有的要包
 *  `<button>`（可以點開編輯），外層容器交給呼叫端自己決定，跟 ListProgressRow 同一個
 *  做法。 */
export function TransactionRowLabel({
  icon,
  iconClassName,
  title,
  subtitle,
  appearance = "default",
  demoSource,
}: {
  icon: string;
  /** IconAvatar 的底色/字色 class（例如 categoryColorClass[color]）；不傳就用預設淡紫底。 */
  iconClassName?: string;
  title: ReactNode;
  subtitle: ReactNode;
  appearance?: "default" | "paper";
  demoSource?: "system" | "user" | "legacy-unclassified";
}) {
  return (
    <>
      <IconAvatar icon={icon} className={iconClassName} />
      <div className="min-w-0 flex-1">
        <p className={appearance === "paper" ? paperListTitle : `truncate ${text.rowTitle}`}>{title}</p>
        <p className={appearance === "paper" ? "ex-notebook-row__description mt-1 text-xs font-normal" : `mt-1 truncate ${text.muted}`}>{subtitle}{demoSource && <span className="ml-2 text-[10px] text-[#9C94C4]">{demoSource === "system" ? "系統範例" : demoSource === "user" ? "自行新增" : "舊版資料"}</span>}</p>
      </div>
    </>
  );
}


/** 帳戶流水的收支與轉帳共用金額方向及顏色。 */
export function TransactionAmount({ amount, positive }: { amount: number; positive: boolean }) {
  return <span className={`tabular-nums font-bold ${positive ? "text-[#2FAE82]" : "text-[#4A3B7C]"}`}>{positive ? "＋" : "－"}{formatCurrency(amount)}</span>;
}
