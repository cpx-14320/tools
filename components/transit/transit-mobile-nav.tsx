"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { IconImg } from "./icon-img";
import { ICON_PATHS } from "./icon-paths";

const tabs = [
  { href: "/tools/transit", label: "首頁", icon: ICON_PATHS.navHome },
  { href: "/tools/transit/trips", label: "我的行程", icon: ICON_PATHS.navTrips },
  { href: "/tools/transit/ubike", label: "Ubike", icon: ICON_PATHS.navUbike },
  { href: "/tools/transit/more", label: "設定", icon: ICON_PATHS.navOther },
];

// 搜尋結果頁 /tools/transit/results 本身不屬於任何一個分頁，單純比對 pathname 的話
// 三個分頁都不會亮；從首頁／我的行程搜尋時，網址帶上 from 參數記錄是從哪個分頁點進來
// 的，導覽列才知道要幫哪個分頁保持亮著，而不是進了搜尋結果頁三個分頁都暗掉。
const RESULTS_FROM_HREF: Record<string, string> = {
  home: "/tools/transit",
  trips: "/tools/transit/trips",
};

export function TransitMobileNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const resultsFrom = pathname.startsWith("/tools/transit/results") ? RESULTS_FROM_HREF[searchParams.get("from") ?? ""] : null;

  return (
    // 導覽列佔用手機外框底部實際高度，上面的 main 獨立捲動。
    <div className="relative z-10 shrink-0">
      <nav
        className="flex items-center justify-around border-t-[3px] border-[#D5C7ED] bg-white px-2 py-2"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 8px)" }}
      >
        {tabs.map((tab) => {
          const active = resultsFrom ? tab.href === resultsFrom : tab.href === "/tools/transit" ? pathname === tab.href : pathname.startsWith(tab.href);
          return (
            <Link key={tab.href} href={tab.href} aria-current={active ? "page" : undefined} className="flex flex-1 flex-col items-center gap-0 py-0.5 text-xs">
              <IconImg src={tab.icon} alt={tab.label} size={40} background={false} className={active ? "" : "opacity-50"} />
              <span className={active ? "font-semibold text-[#9A82C8]" : "text-[#9C94C4]"}>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
