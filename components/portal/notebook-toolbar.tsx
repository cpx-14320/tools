"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** 工具入口與帳號管理長清單的共用工具列；未釘住透明，貼齊捲動區頂端後才加不透明底色。 */
export function PortalNotebookToolbar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      target.dataset.stuck = String(entry.rootBounds !== null && entry.boundingClientRect.top < entry.rootBounds.top);
    }, { root: target.closest("main"), rootMargin: "-1px 0px 0px 0px", threshold: [1] });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="portal-notebook-toolbar" data-stuck="false">{children}</div>;
}
