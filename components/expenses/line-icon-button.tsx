"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { controlHover, controlSurface } from "./theme";

/** 線條風格的圓形圖示按鈕——跟首頁那顆「遮金額」的眼睛（hidden-amounts.tsx）同一組視覺：
 *  size-8 的圓、淡紫灰線條，外框與白底沿用日期膠囊的 controlSurface。
 *
 *  跟 icon-button.tsx 的 IconButton 是兩種東西，不要混用：
 *  - IconButton 走 Font Awesome 的 `fa-solid`（實心），字型本身沒有線條版可以選，所以
 *    縮到 14px 看起來又黑又重。它適合「鉛筆」「＋」「－」這種小到只剩輪廓、要夠實才
 *    看得見的操作鈕。
 *  - 這一顆走手寫的 SVG，stroke-width 固定 1.8，筆畫粗細跟眼睛、跟整頁的插畫一致。
 *    放在日期膠囊那種淡邊框旁邊時，實心圖會比旁邊所有東西都重一階，線條才壓得住。
 *
 *  圖示自己畫在下面的 LINE_ICONS 裡，用到再加——不另外裝一套線條圖示字型，為了兩三顆
 *  圖多拉一份 webfont 進來不划算，而且字型版的粗細跟這裡的 1.8 也對不起來。 */
const LINE_ICONS: Record<string, ReactNode> = {
  /** 月曆：外框加上面兩根掛環、底下一條分隔線。 */
  calendar: (
    <>
      <rect x="3.2" y="5" width="17.6" height="15.5" rx="3.2" />
      <path d="M8 3v4M16 3v4M3.2 9.8h17.6" />
    </>
  ),
  /** 說明問號：不加內圈，直接沿用共用按鈕外框與1.8線寬。 */
  help: (
    <>
      <path d="M8.7 8.4a3.4 3.4 0 0 1 6.6 1.1c0 2.3-3.3 2.7-3.3 5" />
      <path d="M12 18h.01" />
    </>
  ),
  /** 漏斗：上寬下窄收到中線（x=12），再掛一截手把。 */
  filter: <path d="M3.5 5.5h17L14 13.2v5.4L10 16.6v-3.4L3.5 5.5Z" />,
  /** 轉帳：上下兩根反方向的箭頭（錢從一個帳戶搬到另一個）。上面那根往右、下面那根
   *  往左，兩根各自帶一個箭頭——只畫一根雙箭頭的線看起來像「交換排序」，兩根才讀得出
   *  是兩筆相反方向的流動。 */
  transfer: <path d="M3.8 9.2h15.4M16 6l3.2 3.2L16 12.4M20.2 14.8H4.8M8 11.6l-3.2 3.2L8 18" />,
  /** 鉛筆：筆身斜著一條、筆尖在左下，右上多一道短線當筆頭的接縫。 */
  pen: (
    <>
      <path d="M4.5 19.5h4L19 9a2.12 2.12 0 0 0-3-3L5.5 16.5l-1 3Z" />
      <path d="M14.3 7.7l3 3" />
    </>
  ),
  /** 暫停：兩根直線。線條風格下用兩條 1.8 的線就夠讀，畫成兩個空心長方形反而像欄位。 */
  pause: <path d="M9.3 5.8v12.4M14.7 5.8v12.4" />,
  /** 播放（恢復）：空心三角形，跟暫停同一個視覺重量。 */
  play: <path d="M8.2 5.8 18.6 12 8.2 18.2V5.8Z" />,
};

export type LineIconName = keyof typeof LINE_ICONS;

export function LineIcon({ name, className = "size-5" }: { name: LineIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {LINE_ICONS[name]}
    </svg>
  );
}

export function LineIconButton({
  icon,
  active = false,
  className = "",
  ...rest
}: {
  icon: LineIconName;
  /** 這顆按鈕代表的東西正在生效（例如篩選有設條件）——線條維持紫色。 */
  active?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "className">) {
  return (
    <button
      type="button"
      // 與日期膠囊共用白底與淡紫細框，尺寸仍由這顆圖示按鈕自己決定。
      // controlHover 排除 disabled，停用時只保留淡色線條。
      className={(`grid ${icon === "help" ? "size-6" : "size-8"} shrink-0 place-items-center ${controlSurface} ${controlHover} transition-colors disabled:text-[#C7BFE6] ${
        active ? "text-[#9A82C8]" : "text-[#9C94C4]"
      } ${className}`).trim()}
      {...rest}
    >
      <LineIcon name={icon} className={icon === "help" ? "size-4" : "size-5"} />
    </button>
  );
}
