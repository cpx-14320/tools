import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";

/** 一般工具與無權限畫面的外殼；入口、登入、註冊與後台使用 components/portal/site-shell。 */
export function SiteShell({
  children,
  /** 左上角的返回鍵。給了就取代品牌標記，帶使用者回上一層。標籤要寫目的地的名字，不要只放一個「‹」——一個箭頭看不出
   *  按下去會到哪裡。 */
  back,
  /** 頁首右邊的小字，用來說明現在在哪一頁（搭配 back 用）。 */
  title,
}: {
  children: ReactNode;
  back?: { href: string; label: string };
  title?: string;
}) {
  return (
    // 這一層是整個視窗的底色；卡片本身是固定高度，視窗更高時下面不要露出 body 的白。
    <div className="flex min-h-dvh justify-center bg-[#EFE9FB] px-0 py-0 sm:px-4 sm:py-6">
      <div
        // h-dvh（不是 min-h-screen）＋ max-h-dvh：卡片要有確定的高度，裡面的 main 才能
        // 自己捲動，而不是把卡片撐到比螢幕高；筆電（高度 < 850px）時也不會長到畫面外。
        // 理由跟記帳本／搭乘車外殼那兩份註解一樣，這裡比照辦理。
        className={`relative flex h-dvh max-h-dvh sm:max-h-[calc(100dvh-3rem)] w-full max-w-[430px] flex-col overflow-hidden sm:h-[850px] sm:rounded-[2.25rem] sm:border-[6px] sm:border-white sm:shadow-2xl`}
        style={{ background: "linear-gradient(180deg, #EDE6FB 0%, #F3E7F3 45%, #E7DEF9 100%)", transform: "translateZ(0)" }}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/70 bg-white/70 px-5 py-3 backdrop-blur-sm">
          {back ? (
            <Link
              href={back.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE4FA] bg-white px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-surface-2"
            >
              <i aria-hidden className="fa-solid fa-chevron-left text-[10px]" />
              {back.label}
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2.5">
              <BrandMark size={30} />
              <span className="text-base font-bold tracking-tight text-ink">cpx-tools</span>
            </Link>
          )}
          {title && <span className="truncate text-xs font-semibold text-muted">{title}</span>}
        </header>

        {/* min-h-full：內容不夠長時也撐滿捲動區，底下才不會露出外殼的紫色漸層。 */}
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex min-h-full flex-col px-5 pb-8 pt-5">{children}</div>
        </main>
      </div>
    </div>
  );
}
