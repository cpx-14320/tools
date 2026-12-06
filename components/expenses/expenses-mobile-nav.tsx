"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIcon } from "./nav-icon";
import { ICON_PATHS } from "./icon-paths";

/** `owns` 是「這個頁籤要為哪些路徑亮起來」。
 *
 *  不是每一頁都有自己的頁籤：消費紀錄頁沒有頁籤，但它只會從首頁的「查看全部」／清單
 *  列點進去，所以歸在首頁底下——進去之後底部還是亮著首頁，才知道自己是從哪一區進來的。
 *  收支分類、預算、存錢目標、固定收支同理，都歸在設定底下。 */
const tabs = [
  { href: "/tools/expenses", label: "首頁", icon: ICON_PATHS.navHome, owns: ["/tools/expenses/transactions"] },
  { href: "/tools/expenses/reports", label: "報表", icon: ICON_PATHS.navReports, owns: [] },
  { href: "/tools/expenses/assets", label: "帳戶", icon: ICON_PATHS.navAssets, owns: [] },
  { href: "/tools/expenses/pet", label: "養成", icon: ICON_PATHS.navPet, owns: [] },
  {
    href: "/tools/expenses/more",
    label: "設定",
    icon: ICON_PATHS.navSettings,
    // 帳戶類型歸在設定底下，不是資產：它現在是純管理頁（只改名稱、圖示、顏色），
    // 而且唯一的入口就是設定頁，進去之後亮資產會讓人以為自己是從資產總表點進來的。
    owns: [
      "/tools/expenses/categories",
      "/tools/expenses/goals",
      "/tools/expenses/recurring",
      "/tools/expenses/budgets",
      "/tools/expenses/account-types",
    ],
  },
];

/** 固定貼齊卡片正下方的滿版橫列，高度參考菜鳥買菜記，由共用CSS管理；不是
 *  浮動的膠囊列；圖示依記帳本規格使用 40px；文字統一600字重，選中 #665098、未選中 #9C94C4
 *  （導覽元件與色票仍由記帳本獨立維護）。外殼
 *  （ExpensesMobileShell）的卡片容器本身有 transform，fixed 子孫會以卡片為定位基準，
 *  inset-x-0 直接貼齊卡片左右邊界，理由跟搭乘車那邊一樣。
 *  圖示改走 public/expenses/ 底下的圖檔（見 icon-paths.ts），圖還沒放上去之前會用漸層
 *  佔位，不會壞版。尺寸收在 NavIcon 裡（nav-icon.tsx）——導覽列的圖跟清單列的圖是兩組
 *  各自獨立的尺寸，不要互相牽動。 */
export function ExpensesMobileNav({ notebook = false }: { notebook?: boolean }) {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 bottom-0 z-10">
      <nav
        className={`ex-mobile-nav${notebook ? " ex-notebook-nav" : ""}`}
      >
        {tabs.map((tab) => {
          // 自己的子路由（/more/export、/assets/[id]…）一律算自己；但首頁的 href 是所有
          // 頁面的前綴，不能用 startsWith，要完全相同才算。
          const self = tab.href === "/tools/expenses" ? pathname === tab.href : pathname.startsWith(tab.href);
          const active = self || tab.owns.some((p) => pathname.startsWith(p));
          return (
            <Link className="mx-0.5 px-0.5" key={tab.href} href={tab.href} aria-current={active ? "page" : undefined}>
              <NavIcon icon={tab.icon} label={tab.label} active={active} />
              <span className={`ex-mobile-nav__label text-xs font-semibold ${active ? "text-[#665098]" : "text-[#9C94C4]"}`}>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
