"use client";

import pageArt from "@/components/transit/page-art.module.css";
import { NotebookAvatar, NotebookSection, NotebookSheet, notebookRowClass } from "@/components/transit/notebook";
import { ICON_PATHS } from "@/components/transit/icon-paths";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";
import { transitToolArtwork } from "@/components/transit/artwork";
import { DividedRowsSkeleton } from "@/components/transit/skeleton";
import { loadSkeletonCount, saveSkeletonCount } from "@/components/transit/skeleton-count";
import { DividedCard, Hint } from "@/components/transit/ui";
import { EditablePageTitle } from "@/components/transit/editable-page-title";
import { copy, text } from "@/components/transit/theme";

const CURRENT_TOOL_ID = "transit";

// 「其他小工具」雖然不是使用者自己增減、是依帳號權限決定的清單，但一樣可能最後只有
// 「目前沒有其他小工具的使用權限」這一段文字，不是真的清單——同一套骨架筆數猜測機制，
// 不要在權限還沒讀出來前先顯示一排看起來「有東西」的假骨架。
const OTHER_TOOLS_COUNT_KEY = "cpx-tools:transit:other-tools-count";

export function MoreView() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  // 「其他小工具」只列使用者真的有權限、而且不是目前這個工具（搭乘車查詢）的項目。
  const otherTools = TOOLS_REGISTRY.filter((t) => t.toolId !== CURRENT_TOOL_ID && (user?.tools ?? []).includes(t.toolId));
  const [otherToolsSkeletonCount, setOtherToolsSkeletonCount] = useState(0);

  useEffect(() => {
    // 跟首頁套用 localStorage 存的預設值同一種例外：掛載後才讀得到 localStorage，讀到就要
    // 立刻套用這組猜測值，不是在訂閱外部事件、也不會連鎖觸發其他 effect。
    /* eslint-disable react-hooks/set-state-in-effect */
    setOtherToolsSkeletonCount(loadSkeletonCount(OTHER_TOOLS_COUNT_KEY, 0));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // useAuth() 的 user/loading 不是這個元件自己發的 fetch，沒有地方可以在「拿到結果那一刻」
  // 順手存筆數，只能用 effect 盯著 loading 變成 false 那一刻存一次。
  useEffect(() => {
    if (!loading) saveSkeletonCount(OTHER_TOOLS_COUNT_KEY, otherTools.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <div className={`flex flex-col px-4 pb-6 pt-6 ${pageArt.pageBackground}`}>
      <EditablePageTitle page="settings" title="設定" defaultImage={ICON_PATHS.headerSettings} defaultDialogue={["整理設定，出門更順手。"]} />
      <NotebookSheet bodyClassName="gap-6">
        <NotebookSection title="其他小工具" action={<a href="https://tools-orpin-seven.vercel.app/" className="text-xs text-[#9C94C4]">工具總覽</a>}>
          <DividedCard>
            {loading ? (
              otherToolsSkeletonCount === 0 ? (
                <Hint className="px-4 py-3">{copy.loading}</Hint>
              ) : (
                <DividedRowsSkeleton count={otherToolsSkeletonCount} iconSize={40} lines={1} />
              )
            ) : otherTools.length === 0 ? (
              <Hint className="px-4 py-3">目前沒有其他小工具的使用權限</Hint>
            ) : (
              otherTools.map((tool) => (
                <Link key={tool.toolId} href={tool.href} className={notebookRowClass}>
                  <NotebookAvatar src={transitToolArtwork(tool.toolId, tool.iconImage)} icon={tool.faIcon ?? "shapes"} settings />
                  <span className={`flex-1 ${text.cardTitle}`}>{tool.name}</span>
                  <span aria-hidden className="shrink-0 text-2xl font-normal text-[#9C94C4]">
                    ›
                  </span>
                </Link>
              ))
            )}
          </DividedCard>
        </NotebookSection>

        <NotebookSection title="帳號" action={<span className="text-xs text-[#9C94C4]" title={user ? `登入帳號：${user.username}` : undefined}>{user?.username}</span>}>
          <DividedCard>
            <button type="button" onClick={handleLogout} className={notebookRowClass}>
              <NotebookAvatar src={ICON_PATHS.settingLogout} settings />
              <span className={`flex-1 ${text.cardTitle}`}>登出</span>
              <span aria-hidden="true" className="shrink-0 text-2xl font-normal text-[#9C94C4]">›</span>
            </button>
          </DividedCard>
        </NotebookSection>

      </NotebookSheet>

    </div>
  );
}
