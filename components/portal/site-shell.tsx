import type { ReactNode } from "react";
import "./portal.css";

/** 工具入口、登入、註冊與管理後台專用外殼；不依賴記帳本模組。 */
export function PortalShell({ children }: { children: ReactNode }) {
  return (
    <div className="portal-shell flex min-h-dvh justify-center bg-[#EFE9FB] sm:px-4 sm:py-6">
      <div className="portal-notebook-shell relative flex h-dvh max-h-dvh w-full max-w-[430px] flex-col overflow-hidden [transform:translateZ(0)] sm:h-[850px] sm:max-h-[calc(100dvh-3rem)] sm:rounded-[2.25rem] sm:border-[6px] sm:border-white sm:shadow-2xl">
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="portal-notebook-content">{children}</div>
        </main>
      </div>
    </div>
  );
}
