"use client";

import { useState, type ReactNode } from "react";
import { Modal } from "./modal";
import { text } from "./theme";
import { LineIconButton } from "./line-icon-button";
import Link from "next/link";
import { NotebookIcon } from "./notebook";

export function PageHeader({
  title,
  description,
  help,
  actions,
  flush = false,
  appearance = "default",
  icon,
}: {
  title: string;
  /** 多半是一句說明文字；帳戶明細頁要在這裡放「圖示＋類型名稱」，所以也吃 JSX。
   *  純解釋性的說明請改放 help，那是收在問號裡、不佔版面的。 */
  description?: ReactNode;
  /** 頁面用法說明。給了就在標題右邊長一顆問號，點了用彈窗顯示——說明文字一直攤在標題
   *  下面會把每一頁的開頭都墊高一截，真正要看的內容被推到下面去。 */
  help?: ReactNode;
  actions?: ReactNode;
  /** 自己不要下邊距。大部分頁面的最外層沒有 gap，靠這裡的 mb-3 跟下面的內容隔開；
   *  但報表頁的最外層是 flex flex-col gap-4，兩個加起來變成 28px，標題跟下面那排分頁
   *  中間空一大截。那種頁面傳 flush，間距交給外層的 gap 統一控制。 */
  flush?: boolean;
  /** 手帳頁共用標題與返回設定入口；說明彈窗維持同一份。 */
  appearance?: "default" | "notebook";
  icon?: string;
}) {
  const [helpOpen, setHelpOpen] = useState(false);

  // 刻意不提供「釘住」：標題不是操作，捲動時跟著佔住頂端只是浪費空間。要釘的是排序／
  // 選取那一列，各頁自己用 StickyToolbar 包。
  return (
    // 左邊只有一行標題時跟右邊的控制項垂直置中（首頁、明細、報表那種「標題＋日期膠囊」
    // 的排法）；有 description 時左邊是兩行，改成靠上對齊，不然膠囊會掉到兩行的中間。
    <div className={appearance === "notebook" ? "ex-notebook-page-header pt-1 px-1.75 pb-4.5 max-[360px]:px-0.75" : `flex flex-wrap justify-between gap-3 ${description ? "items-start" : "items-center"} ${flush ? "" : "mb-3"}`}>
      {appearance === "notebook" && <Link href="/tools/expenses/more" className="ex-notebook-back text-3xl font-normal" aria-label="返回設定">‹</Link>}
      <div>
        <div className="ex-page-header__heading pl-1.5 flex items-center gap-2">
          <h1 className={`ex-page-title-outline ${appearance === "notebook" ? "ex-notebook-page-title text-3xl font-bold [.ex-notebook-data_&]:text-2xl [.ex-notebook-data_&]:max-[360px]:text-xl [.ex-notebook-categories_&]:max-[360px]:text-[27px]" : text.pageTitle}`}>{title}</h1>
          {help && (
            <LineIconButton
              icon="help"
              onClick={() => setHelpOpen(true)}
              aria-label={`${title}的說明`}
              title={`${title}的說明`}
            />
          )}
        </div>
        {description && <p className={`mt-1 ${text.muted}`}>{description}</p>}
      </div>
      {actions}
      {appearance === "notebook" && icon && <span className="ex-notebook-page-header__art"><NotebookIcon src={icon} /></span>}

      {help && (
        <Modal open={helpOpen} onClose={() => setHelpOpen(false)} title={title}>
          {/* 字串直接包成一段；要分段或放清單的頁面自己傳 JSX 進來。 */}
          {typeof help === "string" ? <p className={`${text.muted} leading-relaxed`}>{help}</p> : help}
        </Modal>
      )}
    </div>
  );
}
