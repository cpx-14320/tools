import { expenseImageUrl } from "@/lib/expenses/image-url";
import type { ReactNode } from "react";

/** 圖片只提供紙張與外框，標題、內容與操作維持 HTML。
 *  橫向標籤與直向紙張都保留固定端點，只延伸中段。 */
export function NotebookIcon({ src }: { src: string }) {
  return <span aria-hidden="true" className="ex-notebook-icon" style={{ backgroundImage: `url("${expenseImageUrl(src)}")` }} />;
}

/** 設定與首頁共用的手帳頁首，標題與對話保留 HTML，插畫獨立替換。 */
export function NotebookHeader({ title, image = "/expenses/setting-hero.webp", children, actions, scene = false, className = "" }: {
  title: string;
  image?: string;
  children?: ReactNode;
  actions?: ReactNode;
  scene?: boolean;
  className?: string;
}) {
  return (
    <header className={(`ex-settings__header pt-2 px-2${scene ? " ex-notebook-header--scene pb-6 [.ex-settings_&]:pb-0" : " pb-5"} ${className}`).trim()}>
      <div className="ex-notebook-header__row">
        <h1 className="ex-settings__title text-3xl font-bold ex-page-title-outline">{title}</h1>
        {actions && <div className="ex-notebook-header__actions">{actions}</div>}
      </div>
      {children}
      {image && <span aria-hidden="true" className="ex-settings__hero" style={{ backgroundImage: `url("${image}")` }} />}
    </header>
  );
}

export function NotebookSheet({ children }: { children: ReactNode }) {
  return (
    <div className="ex-notebook-sheet mx-0.75 mb-2">
      <span aria-hidden="true" className="ex-notebook-sheet__top" />
      <div className="ex-notebook-sheet__body gap-6 px-6">{children}</div>
      <span aria-hidden="true" className="ex-notebook-sheet__bottom" />
      <span aria-hidden="true" className="ex-notebook-sheet__rings" />
      <span aria-hidden="true" className="ex-notebook-sheet__indexes"><i /><i /><i /></span>
    </div>
  );
}

export function NotebookLabel({ children, icon, plain = false, appearance = "default" }: { children: ReactNode; icon?: string; plain?: boolean; appearance?: "default" | "bookmark" }) {
  return (
    <span className={`${appearance === "bookmark" ? "text-sm font-medium" : plain ? "text-xs font-normal" : "text-base  font-bold [.ex-settings_&]:text-xs [.ex-settings_&]:font-normal"} ex-notebook-label${appearance === "bookmark" ? " ex-notebook-label--bookmark" : plain ? " ex-notebook-label--plain" : ""}`}>
      <span aria-hidden="true" className="ex-notebook-label__left" />
      <span className="ex-notebook-label__middle">
        {icon && appearance !== "bookmark" && <NotebookIcon src={icon} />}
        <span>{children}</span>
      </span>
      <span aria-hidden="true" className="ex-notebook-label__right" />
    </span>
  );
}

/** 分組標題共用 HTML 標籤，可選直線紙標籤或右端 V 形剪口書籤。 */
export function NotebookHeading({ children, icon, plain = false, appearance = "default" }: { children: ReactNode; icon?: string; plain?: boolean; appearance?: "default" | "bookmark" }) {
  return <h2 className={`ex-notebook-section__heading${appearance === "bookmark" ? " ex-notebook-section__heading--bookmark" : ""}`}><NotebookLabel icon={icon} plain={plain} appearance={appearance}>{children}</NotebookLabel></h2>;
}

export function NotebookSection({ title, icon, children, danger = false, appearance = "default", action }: {
  title: string;
  icon?: string;
  children: ReactNode;
  /** 標題右側的次要操作，沿用首頁分組標題排列。 */
  action?: ReactNode;
  danger?: boolean;
  appearance?: "default" | "bookmark";
}) {
  return (
    <section className={`ex-notebook-section${danger ? " ex-notebook-section--danger" : ""}`}>
      {action ? <div className="flex items-center justify-between"><NotebookHeading icon={icon} appearance={appearance}>{title}</NotebookHeading>{action}</div> : <NotebookHeading icon={icon} appearance={appearance}>{title}</NotebookHeading>}
      <div className="ex-notebook-list">{children}</div>
    </section>
  );
}
