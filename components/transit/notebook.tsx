import type { ComponentPropsWithRef, ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./page-art.module.css";
import { panel, paperShadow } from "./theme";
import { SectionTitle } from "./ui";
import { FaIcon } from "./fa-icon";
import { transitArtworkPath } from "./artwork";

/** Transit paper: fixed illustrated end pieces, repeatable middle and HTML content. */
export function NotebookSheet({ children, bodyClassName = "", className = "mx-0.75 mb-2" }: { children: ReactNode; bodyClassName?: string; className?: string }) {
  return (
    <div className={`${styles.sheet} ${className}`}>
      <span aria-hidden="true" className={styles.paperTop} />
      <div className={`${styles.paperBody} px-6 ${bodyClassName}`}>{children}</div>
      <span aria-hidden="true" className={styles.paperBottom} />
      <span aria-hidden="true" className={styles.rings} />
      <span aria-hidden="true" className={styles.indexes}><i /><i /><i /></span>
    </div>
  );
}

/** All notebook panels use the same border, shadow and white surface. */
export function NotebookPanel({ className = "", children, ...rest }: ComponentPropsWithRef<"div">) {
  return <div className={`${panel.base} ${paperShadow} ${className}`} {...rest}>{children}</div>;
}

/** 書籤、右側操作列與卡片分開，內容卡片沿用紙張的共用外觀。 */
export function NotebookSection({ title, action, children, className = "", ...rest }: {
  title: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"section">, "title" | "children" | "className">) {
  return (
    <section className={`min-w-0 ${className}`} {...rest}>
      <SectionTitle action={action}>{title}</SectionTitle>
      {children}
    </section>
  );
}

export const notebookRowClass = "flex min-h-[66px] w-full min-w-0 items-center gap-2.25 p-3 text-left";

/** 列表使用記帳本相同的40px底色與4px內距，圖檔呈現32px。 */
export function NotebookAvatar({ src, icon, settings = false }: { src?: string; icon?: string; settings?: boolean }) {
  const image = transitArtworkPath(src);
  return (
    <span aria-hidden="true" className={`relative grid size-10 shrink-0 place-items-center rounded-xl p-1 ${settings ? "bg-[#E8E9FF]" : "bg-[#F3EFFC]"}`}>
      {!image && icon && <FaIcon icon={icon} size={16} className="text-[#9A82C8]" />}
      {image && <span className="absolute inset-1 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${image}")` }} />}
    </span>
  );
}
