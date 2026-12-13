"use client";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
const subscribe = () => () => {};
const server = () => null;
const client = () => document.body;
/** 文件獨立寬版顯示，不更動手機框及正式頁面導覽。 */
export function SpecificationViewer({ html }: { html: string }) {
  const target = useSyncExternalStore(subscribe, client, server);
  return target ? createPortal(<iframe title="菜鳥買菜記開發規格與功能流程圖" className="fixed inset-0 z-[100] h-dvh w-full border-0" sandbox="allow-scripts allow-downloads allow-modals allow-popups allow-popups-to-escape-sandbox" srcDoc={html} />, target) : null;
}
