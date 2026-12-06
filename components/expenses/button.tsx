import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { tabActiveSolid, softSelectedOption, controlHover, controlBackgroundHover, controlSurface, segmentedControlSurface, modalTabs, modalAccent, gradient } from "./theme";

type Variant = "primary" | "confirm" | "secondary" | "ghost" | "dashed";

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "rounded-full text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
  confirm: "rounded-full bg-[#8A7CEE] text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
  secondary: `${controlSurface} ${controlHover} text-sm font-bold text-[#9A82C8]`,
  ghost: "rounded-full text-sm  text-[#9C94C4] hover:text-[#9A82C8]",
  dashed: "rounded-xl border border-dashed border-[#9C94C4] text-sm text-[#9C94C4]",
};

const VARIANT_PADDING: Record<Variant, string> = {
  primary: "px-5 py-2.5",
  confirm: "px-4 py-2",
  secondary: "px-5 py-2.5",
  ghost: "px-4 py-2",
  dashed: "px-4 py-2.5",
};

/** 記帳本共用按鈕：primary＝頁面漸層實心、confirm＝彈窗儲存純色#8A7CEE，
 *  secondary＝白底紫框（次要操作），ghost＝純文字（取消；要做成刪除這種警示動作時
 *  另外傳 `className="text-[#D1517E]"` 蓋色就好，不用再開一個 variant），
 *  dashed＝虛線框（新增一列這類附加動作）。 */
export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  padding = "default",
  pressEffect = variant !== "confirm",
  style,
  ...rest
}: {
  children: ReactNode;
  variant?: Variant;
  /** 無內距文字操作，例如彈窗清除條件。 */
  padding?: "default" | "none";
  pressEffect?: boolean;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-1.5 transition-colors ${pressEffect ? "active:scale-[0.97]" : ""} disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASS[variant]} ${padding === "none" ? "" : VARIANT_PADDING[variant]} ${className}`}
      style={variant === "primary" ? { background: gradient.primary, ...style } : style}
      {...rest}
    >
      {children}
    </button>
  );
}

/** 長得像按鈕的 <Link>——Button 本身是 <button>，HTML 規則不允許把 <button> 塞進 <a> 裡，
 *  真的要連去別頁時（不是觸發動作）用這個。 */
export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
  pressEffect = variant !== "confirm",
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
  pressEffect?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-1.5 transition-colors ${pressEffect ? "active:scale-[0.97]" : ""} ${VARIANT_CLASS[variant]} ${VARIANT_PADDING[variant]} ${className}`}
      style={variant === "primary" ? { background: gradient.primary } : undefined}
    >
      {children}
    </Link>
  );
}

// 圓形的圖示按鈕搬到 components/expenses/icon-button.tsx（IconButton／IconLink）：
// 那一份走 Font Awesome、而且跟搭乘車的 IconButton 同一組規格（plain/soft/white 三種
// 底色）。這裡原本那一份是吃 children 的 emoji 版，已經沒有人用。

type BadgeTone = "positive" | "negative" | "neutral";

const BADGE_TONE_CLASS: Record<BadgeTone, string> = {
  positive: "bg-[#E3F6EC] text-[#2FAE82]",
  negative: "bg-[#FDEEF0] text-[#D1517E]",
  neutral: "bg-[#F3EFFC] text-[#9A82C8]",
};

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: BadgeTone }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs  ${BADGE_TONE_CLASS[tone]}`}>{children}</span>
  );
}

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

/** 分頁式切換（支出/收入、加項/扣項、vs上月/vs去年同月/自訂…）：
 *  頁面外框與選取按鈕共用白底及淡紫細框，選中項目使用tabActiveSolid實心紫底白字。
 *  彈窗使用appearance="modal"，沿用modalTabs淡紫底、白底選中與陰影。 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className = "",
  fullWidth = false,
  size = "sm",
  appearance = "default",
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  /** 容器改用 flex＋每個選項 flex-1，選項會平均等分寬度，不是跟著文字內容走。 */
  fullWidth?: boolean;
  /** "xs" 比預設左右再收窄一點，給「要跟旁邊的東西擠在同一列」的情況用。原本還有一階
   *  "lg"（報表頁那組主分頁），但那組已經改回預設尺寸跟消費紀錄頁對齊，沒人用了就拿掉
   *  ——留著一個沒有呼叫端的尺寸，下次有人要調大小時會先猜錯該改哪裡。 */
  size?: "xs" | "sm";
  appearance?: "default" | "notebook" | "sheet" | "modal";
}) {
  const sizeClass = size === "xs" ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-1.5 text-xs";
  return (
    <div className={appearance === "modal" ? `${fullWidth ? "flex" : "inline-flex"} items-center gap-0.5 ${modalTabs.surface} ${className}` : appearance === "sheet" ? `inline-flex items-stretch gap-1 ${className}` : appearance === "notebook" ? `ex-notebook-tabs p-0.75 ${fullWidth ? "ex-notebook-tabs--full" : ""} ${className}` : `${fullWidth ? "flex" : "inline-flex"} items-center gap-0.5 ${segmentedControlSurface} ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={appearance === "modal" ? `${fullWidth ? "flex-1" : ""} rounded-full font-medium transition-colors ${sizeClass} ${value === o.value ? modalTabs.active : modalTabs.inactive}` : appearance === "sheet" ? `min-w-20 rounded-t-xl px-5 py-2 text-sm font-medium transition-colors ${value === o.value ? "bg-[var(--ex-paper-solid,#FCFBFE)] text-[#9A82C8]" : "bg-[#F3EFFC] text-[#9C94C4]"}` : appearance === "notebook" ? `ex-notebook-tabs__option py-1.75 px-3.25  text-sm font-bold ${value === o.value ? tabActiveSolid : ""}` : `${fullWidth ? "flex-1" : ""} rounded-full  transition-colors ${sizeClass} ${
            value === o.value ? tabActiveSolid : "text-[#9C94C4]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** 「一排裡挑一個」的小膠囊——報表的近 3／6／12／24 月、年度對照的年份都是同一種。
 *
 *  本來三個地方各自手刻一次同樣的 class，而且其中兩處的選中色還停在舊的 #9A82C8，
 *  跟其他「選中」狀態（分頁、篩選膠囊、月曆選到的那天）用的 tabActiveSolid #6F5ED4 差一階
 *  ——同一頁兩種紫，看得出來但說不上哪裡怪。收斂成這一顆之後只有一個色。 */
/** 有外框的選項膠囊——新增收支紀錄彈窗裡「項目」那一排（子分類）、報表選擇年份彈窗
 *  都用這一顆。
 *
 *  跟 ChoiceChip 的差別在用途不同，不是裝飾上的隨意選擇：ChoiceChip 是「切換檢視」
 *  （報表的近 3／6／12 期），一排固定幾顆、永遠有一顆是選中的，所以沒選到的那幾顆
 *  用淡底淡字往後退就好；這一顆是「從一份清單裡挑」，數量不固定、可能一顆都沒挑，
 *  沒挑中的也要看得清楚讀得到，所以是白底＋外框、字也維持深色。
 *
 *  `dashed` 給「＋ 新增」那一顆用：虛線框看得出它不是另一個可以選的項目。 */
export function OptionChip({
  children,
  active = false,
  dashed = false,
  appearance = "solid",
  onClick,
}: {
  children: ReactNode;
  active?: boolean;
  dashed?: boolean;
  appearance?: "solid" | "soft";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      // justify-center ＋ 由外層決定寬度：放在 flex 裡時寬度跟著文字走（子分類那一排），
      // 放在 grid 裡時會被欄寬撐滿（年份那兩排），同一顆兩種排法都對得齊。
      className={`flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium tabular-nums transition-colors ${
        dashed
          ? "border-dashed border-[#9C94C4] text-[#9C94C4]"
          : active
            ? appearance === "soft" ? softSelectedOption : modalAccent.solid
            : "border-[#ECE4FA] bg-white text-[#4A3B7C]"
      }`}
    >
      {children}
    </button>
  );
}

export function ChoiceChip({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs  tabular-nums transition-colors ${
        active ? tabActiveSolid : "bg-[#F3EFFC] text-[#9C94C4]"
      }`}
    >
      {children}
    </button>
  );
}

/** 跟 SegmentedControl（size="sm"）等高（36px）的獨立膠囊按鈕——要跟分頁切換並排在
 *  同一列時用（消費紀錄的「篩選」、比較基準、分類頁的「選取」…）。SegmentedControl 是
 *  「一定會有一個選中」的互斥切換，這個則是單獨一顆可開可關的按鈕。
 *  未選中時與日期膠囊共用白底淡紫細框，選中時維持實心紫底。 */
export function PillButton({
  children,
  onClick,
  active = false,
  className = "",
  ...rest
}: {
  children: ReactNode;
  onClick: () => void;
  /** 選中／篩選生效時反白成實心紫底，一眼看得出目前是被套用的狀態。 */
  active?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "onClick" | "className">) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-9 shrink-0 items-center gap-1 px-3.5 text-xs  transition-colors ${
        active
          ? `rounded-full border border-transparent ${tabActiveSolid}`
          : `${controlSurface} ${controlBackgroundHover} text-[#9C94C4]`
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** 滑動開關。
 *
 *  底下是一顆真的 `<input type="checkbox">`（sr-only，只是看不到），外觀用 peer- 的狀態
 *  畫出來——所以鍵盤（Tab／空白鍵）、讀螢幕軟體、表單語意全部照原生的來，不是用 div
 *  自己模擬一顆開關。呼叫端把它放在 <label> 裡，整列文字就都能點。 */
export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  /** 給讀螢幕軟體用的名稱——開關旁邊的那行字是另一個元素，不會自動變成它的名字。 */
  label: string;
}) {
  return (
    <span className="relative inline-flex shrink-0">
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer size-0 appearance-none opacity-0"
      />
      <span
        aria-hidden
        className="pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#8A7CEE] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5"
      />
    </span>
  );
}
