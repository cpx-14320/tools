import type { ReactNode } from "react";

/** 入口與帳號專用紙張幾何，不依賴記帳本的元件、類別或變數。 */
export function PortalPaperSheet({ children, className, classPrefix, bodyClassName = "" }: {
  children: ReactNode;
  className: string;
  classPrefix: string;
  bodyClassName?: string;
}) {
  const part = (name: string) => `portal-paper__${name} ${classPrefix}__${name}`;
  return (
    <div className={`portal-paper ${className}`.trim()}>
      <span aria-hidden="true" className={part("top")} />
      <div className={`${part("body")} ${bodyClassName}`.trim()}>{children}</div>
      <span aria-hidden="true" className={part("bottom")} />
      <span aria-hidden="true" className={part("rings")} />
      <span aria-hidden="true" className={part("indexes")}><i /><i /><i /></span>
    </div>
  );
}
