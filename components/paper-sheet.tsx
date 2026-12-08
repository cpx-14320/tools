import type { ReactNode } from "react";

/** 共用紙張幾何，不依賴任何工具的色票或資料。保留既有類別供各頁配置內距。 */
export function PaperSheet({ children, className, classPrefix, bodyClassName = "" }: {
  children: ReactNode;
  className: string;
  classPrefix: string;
  bodyClassName?: string;
}) {
  const part = (name: string) => `notebook-paper__${name} ${classPrefix}__${name}`;
  return (
    <div className={`notebook-paper ${className}`.trim()}>
      <span aria-hidden="true" className={part("top")} />
      <div className={`${part("body")} ${bodyClassName}`.trim()}>{children}</div>
      <span aria-hidden="true" className={part("bottom")} />
      <span aria-hidden="true" className={part("rings")} />
      <span aria-hidden="true" className={part("indexes")}><i /><i /><i /></span>
    </div>
  );
}
