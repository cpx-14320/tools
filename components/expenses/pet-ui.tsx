"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "./button";
import { petIllustrated } from "./pet-help-theme";

/** 養成頁彈窗（PetModal）裡面共用的那幾種零件。
 *
 *  **為什麼不直接用記帳本那套**：養成頁是一整張插畫遊戲畫面，彈窗的框是畫出來的
 *  （見 pet-modal.tsx）。把記帳本的白底卡片、淡紫膠囊原封不動放進那個框裡，看起來就像
 *  在遊戲畫面上開了一張表單——商店、背包以前就是那樣（整個白色 Modal 蓋上來），跟隔壁的
 *  簽到、說明完全是兩個 App。格子與說明文字保留插畫色票；頁籤沿用共用SegmentedControl的養成專用外觀。
 *
 *  色票（跟 pet-signin-modal.tsx 的內容一致）：
 *    #5B3B8C  標題／格子名稱
 *    #8A6BBE  次要說明
 *    #9C7FC0  更淡的註腳
 *    #EFC14F / #FDF2DA  金色強調（簽到的大獎那一條）
 *    #9B7BD6 / #F1E7FD  選取、使用中 */

/** 商店與背包共用頁籤：白底、紫色選中、白字且無陰影；不修改一般彈窗外觀。 */
export function PetTabs<T extends string>({
  value,
  onChange,
  options,
  className = "",
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
  className?: string;
}) {
  return <SegmentedControl appearance="pet" fullWidth size="xs" value={value} onChange={onChange} options={options} className={className} />;
}

/** 商品與背包物品固定三欄；服裝、背景、狀態均沿用同一配置。 */
export function PetItemGrid({ children }: { children: ReactNode }) {
  return <div className={petIllustrated.catalogGrid}>{children}</div>;
}

/** 格狀清單裡的一格（商店的商品、背包的服裝／背景）。
 *  selected ＝ 選取中或使用中；locked ＝ 等級不夠，點不動但仍然看得到。 */
export function petTileClass({ selected = false, locked = false }: { selected?: boolean; locked?: boolean } = {}): string {
  return `${petIllustrated.tile} ${selected ? petIllustrated.tileSelected : petIllustrated.tileDefault} ${locked ? "opacity-55" : ""}`;
}

/** 格子裡的名稱。 */
export const petTileLabelClass = petIllustrated.tileLabel;

/** 格子裡的價格／狀態那一行。 */
export const petTileNoteClass = petIllustrated.tileNote;

/** 縮圖外框（背景、服裝那種整張圖的縮圖）。 */
export const petThumbClass = petIllustrated.thumbnail;
