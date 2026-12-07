import type { AriaAttributes, AriaRole, ReactNode } from "react";
import Link from "next/link";
import { IconAvatar } from "./icon-avatar";
import { cardShadow, notebookTheme, text, paperListTitle } from "./theme";

/** 清單卡片外框——白底、圓角、細框，列與列之間一條淡淡的分隔線。預算設定、資產總表、
 *  帳戶類型、消費分類這幾頁的清單都是同一個外框，本來每頁各自複製一次這串 class。 */
export function ListCard({ children, className = "", appearance = "default", embedded = false }: { children: ReactNode; className?: string; appearance?: "default" | "notebook" | "paper"; embedded?: boolean }) {
  return (
    <div className={(`${appearance === "notebook" ? "ex-notebook-category" : appearance === "paper" ? `ex-paper-surface ex-paper-list${embedded ? " ex-paper-list--embedded" : ""}` : `flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white ${cardShadow}`} ${className}`).trim()} style={appearance === "paper" ? notebookTheme : undefined}>
      {children}
    </div>
  );
}

/** 清單還沒有資料時擺在原地的那張卡——外框跟 ListCard 一模一樣，只是裡面放一行說明。
 *  空的時候整塊消失的話，版面會上下跳動，而且看不出「這裡本來有東西」。 */
export function EmptyListCard({ children, appearance = "default" }: { children: ReactNode; appearance?: "default" | "paper" }) {
  return (
    <ListCard appearance={appearance}>
      <div className="p-4 py-6 text-center text-xs text-[#9C94C4]">{children}</div>
    </ListCard>
  );
}

/** 主列展開／收合箭頭，報表分類與帳戶類型共用。 */
export function ListExpandIcon({ expanded }: { expanded: boolean }) {
  return <span aria-hidden className={`text-[10px] text-[#C7BFE6] transition-transform ${expanded ? "rotate-180" : ""}`.trim()}>▼</span>;
}

/** 共用清單列容器：一般文字列、進度列與交易列共用間距、互動與外觀。 */
export function ListItem({ children, href, onClick, disabled, appearance = "default", nested = false, chevron = false, trailing, compact = false, role, "aria-checked": ariaChecked, "aria-expanded": ariaExpanded }: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  appearance?: "default" | "notebook" | "paper";
  nested?: boolean;
  chevron?: boolean;
  /** 列右側的獨立操作，例如拆帳展開鈕；不放進主按鈕，避免巢狀互動。 */
  trailing?: ReactNode;
  /** 短資訊列縮小高度，不增加左側縮排。 */
  compact?: boolean;
  role?: AriaRole;
  "aria-checked"?: AriaAttributes["aria-checked"];
  "aria-expanded"?: AriaAttributes["aria-expanded"];
}) {
  const className = appearance === "notebook"
    ? `ex-notebook-item py-2${nested ? " ex-notebook-item--nested px-4 py-3" : ""}`
    : appearance === "paper" ? `ex-notebook-row ex-paper-list__row ${compact && trailing ? "gap-3" : compact ? "gap-1.5" : "gap-2.25"}${nested ? " ex-paper-list__row--nested p-0 pl-4" : compact ? " px-3 py-0  [.ex-paper-sublist--connected_&]:p-0" : " p-3  [.ex-paper-sublist--connected_&]:p-0"} [.ex-paper-sublist--connected_&]:gap-2${compact ? " ex-paper-list__row--compact" : ""}`
    : `flex w-full items-center gap-3 py-3.5 text-left ${nested ? "bg-[#F9F7FE] pl-[68px] pr-4" : "px-4"}`;
  const content = <>{children}{chevron && <span aria-hidden className={appearance === "paper" ? "ex-notebook-row__chevron text-2xl font-normal" : "shrink-0 text-[#C7BFE6]"}>›</span>}</>;
  if (href) return <Link href={href} className={className}>{content}</Link>;
  if (onClick && trailing) return (
    <div className={(`${className} ex-paper-list__row--actions`).trim()}>
      <button type="button" disabled={disabled} role={role} aria-checked={ariaChecked} aria-expanded={ariaExpanded} onClick={onClick} className="ex-paper-list__main gap-3 disabled:opacity-40">{content}</button>
      {trailing}
    </div>
  );
  if (onClick) return <button type="button" disabled={disabled} role={role} aria-checked={ariaChecked} aria-expanded={ariaExpanded} onClick={onClick} className={(`${className} disabled:opacity-40`).trim()}>{content}</button>;
  return <div className={className}>{content}</div>;
}

/** 清單裡的一列：左邊圖示、中間名稱、右邊附註文字（金額／筆數／狀態），可選的右端箭頭。
 *
 *  把金額、進度條那些各頁不同的東西拿掉之後，預算設定的分類列、資產總表的負債列、
 *  帳戶類型的類型列、消費分類的分類列長得完全一樣，所以收斂成這一個元件。需要進度條的
 *  列仍然用 ListProgressRow（那是另一種「兩行、帶進度條」的列）。
 *
 *  外層容器依用途給 `href`（整列是連結）或 `onClick`（整列是按鈕）；兩個都不給就是
 *  純展示的一列。 */
export function ListRow({
  icon,
  iconClassName,
  name,
  description,
  right,
  leading,
  trailing,
  compact = false,
  titleClassName,
  chevron = false,
  nested = false,
  href,
  onClick,
  appearance = "default",
  disabled,
}: {
  icon?: string;
  /** IconAvatar 的底色/字色 class（例如 categoryColorClass[color]）；不傳就用預設淡紫底。 */
  iconClassName?: string;
  name: ReactNode;
  /** 特定清單可選一般字重，沿用相同外框與排列。 */
  titleClassName?: string;
  /** 選用的第二行說明，沿用清單外觀的共用文字樣式。 */
  description?: ReactNode;
  /** 右邊的附註：金額、「3 筆紀錄」、「未編預算」這類文字。 */
  right?: ReactNode;
  /** 名稱左邊、圖示更左邊的位置——目前只有多選模式的打勾圓點會用到。 */
  leading?: ReactNode;
  /** 列尾獨立操作，沿用ListItem的兄弟按鈕結構。 */
  trailing?: ReactNode;
  compact?: boolean;
  /** 右端的「›」，表示點了會進到另一個畫面或彈窗。 */
  chevron?: boolean;
  /** 上一層底下的子項目（資產總表「帳戶類型」底下的那幾個帳戶）：淡紫底＋往右縮排。
   *  子項目本來是裝在自己一張卡裡才看得出層級，整段併成一張卡之後靠這兩個記號區分。
   *  68px ＝ px-4 的 16 ＋ IconAvatar 的 40 ＋ gap-3 的 12，剛好讓子項目的
   *  名稱對齊上一層的名稱，而不是對齊上一層的圖示。 */
  nested?: boolean;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  appearance?: "default" | "notebook" | "paper";
}) {
  const content = (
    <>
      {leading}
      {icon !== undefined && <IconAvatar icon={icon} className={iconClassName} />}
      <span className={appearance === "notebook" ? `ex-notebook-item__name ${text.rowTitle}` : appearance === "paper" ? `${titleClassName ? `ex-paper-list__title ${titleClassName}` : paperListTitle} min-w-0 flex-1` : `min-w-0 flex-1 truncate ${text.rowTitle}`}>{name}{description !== undefined && <span className={appearance === "default" ? `mt-1 block font-normal ${text.muted}` : "ex-notebook-row__description mt-1 text-xs font-normal"}>{description}</span>}</span>
      {right !== undefined && <span className={appearance === "notebook" ? "ex-notebook-item__meta text-xs [&>span]:text-xs" : appearance === "paper" ? "ex-paper-list__meta text-sm [.ex-paper-sublist--connected_&]:text-xs [.ex-paper-sublist--detail_&]:text-xs" : "shrink-0"}>{right}</span>}

    </>
  );

  return <ListItem href={href} onClick={onClick} disabled={disabled} appearance={appearance} nested={nested} chevron={chevron} trailing={trailing} compact={compact}>{content}</ListItem>;
}
