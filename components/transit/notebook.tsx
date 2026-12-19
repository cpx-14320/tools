import type { ComponentPropsWithRef, ReactNode } from "react";
import styles from "./page-art.module.css";
import { panel } from "./theme";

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

/** All homepage panels and every trip group use the same border and white surface. */
export function NotebookPanel({ className = "", children, ...rest }: ComponentPropsWithRef<"div">) {
  return <div className={`${panel.base} ${styles.panel} ${className}`} {...rest}>{children}</div>;
}
