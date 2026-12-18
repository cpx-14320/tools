"use client";

import pageArt from "@/components/transit/page-art.module.css";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";
import { FaIcon } from "@/components/transit/fa-icon";
import { ImageSlot } from "@/components/transit/image-slot";
import { transitToolArtwork } from "@/components/transit/artwork";
import { DividedRowsSkeleton } from "@/components/transit/skeleton";
import { loadSkeletonCount, saveSkeletonCount } from "@/components/transit/skeleton-count";
import { DividedCard, FieldLabel, Hint, IconButton, PageTitle } from "@/components/transit/ui";
import { copy, text } from "@/components/transit/theme";
import { HERO_BANNER_IMAGE_OPTIONS, WEEKEND_TRIP_IMAGE_OPTIONS } from "@/components/transit/caption-image-options";
import { CaptionImageEditorModal, type CaptionImageDraft, type CaptionImageInitial } from "@/components/transit/caption-image-editor-modal";
import { CenterToast } from "@/components/transit/center-toast";

const CURRENT_TOOL_ID = "transit";

// 主視覺／橫幅都是使用者自己增減的清單，跟我的行程的分類／行程同一套做法：骨架列數
// 照這個使用者上次實際存的筆數猜，不要固定寫死；完全沒存過（包含剛建立的新帳號）才
// 退回 0——退回 0 時 Array.from 會是空陣列、畫面上顯示不出骨架，交給下面的「載入中」
// 文字頂著，不要誤猜成「至少有 2 組」害畫面跳動。
const HERO_COUNT_KEY = "cpx-tools:transit:hero-banners-count";
const WEEKEND_COUNT_KEY = "cpx-tools:transit:weekend-trips-count";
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

  // 首頁「橫幅」每次進頁面隨機顯示的那幾組文案＋背景圖，在這頁統一編輯。
  const [weekendTrips, setWeekendTrips] = useState<CaptionImageInitial[]>([]);
  const [weekendReady, setWeekendReady] = useState(false);
  const [weekendEditorOpen, setWeekendEditorOpen] = useState(false);
  // 骨架列數的初始值只能先給固定的 0（伺服器端渲染那一次沒有 localStorage，跟瀏覽器端
  // 算出來的結果要一致才不會 hydration 不匹配），掛載後才用下面那個 effect 翻成真的
  // 猜測值，理由跟首頁 weatherReady 那段完全一樣。
  const [weekendSkeletonCount, setWeekendSkeletonCount] = useState(0);

  // 首頁最上方「主視覺」每次進頁面隨機顯示的文案＋背景圖，邏輯跟橫幅一樣。
  const [heroBanners, setHeroBanners] = useState<CaptionImageInitial[]>([]);
  const [heroReady, setHeroReady] = useState(false);
  const [heroEditorOpen, setHeroEditorOpen] = useState(false);
  const [heroSkeletonCount, setHeroSkeletonCount] = useState(0);

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    // 跟首頁套用 localStorage 存的預設值同一種例外：掛載後才讀得到 localStorage，讀到就要
    // 立刻套用這組猜測值，不是在訂閱外部事件、也不會連鎖觸發其他 effect。
    /* eslint-disable react-hooks/set-state-in-effect */
    setHeroSkeletonCount(loadSkeletonCount(HERO_COUNT_KEY, 0));
    setWeekendSkeletonCount(loadSkeletonCount(WEEKEND_COUNT_KEY, 0));
    setOtherToolsSkeletonCount(loadSkeletonCount(OTHER_TOOLS_COUNT_KEY, 0));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // useAuth() 的 user/loading 不是這個元件自己發的 fetch，沒有地方可以在「拿到結果那一刻」
  // 順手存筆數，只能用 effect 盯著 loading 變成 false 那一刻存一次。
  useEffect(() => {
    if (!loading) saveSkeletonCount(OTHER_TOOLS_COUNT_KEY, otherTools.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/transit/weekend-trips")
      .then((res) => res.json())
      .then((data: { items?: CaptionImageInitial[] }) => {
        if (cancelled) return;
        const items = data.items ?? [];
        setWeekendTrips(items);
        setWeekendReady(true);
        saveSkeletonCount(WEEKEND_COUNT_KEY, items.length);
      })
      .catch(() => {
        if (!cancelled) setWeekendReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/transit/hero-banners")
      .then((res) => res.json())
      .then((data: { items?: CaptionImageInitial[] }) => {
        if (cancelled) return;
        const items = data.items ?? [];
        setHeroBanners(items);
        setHeroReady(true);
        saveSkeletonCount(HERO_COUNT_KEY, items.length);
      })
      .catch(() => {
        if (!cancelled) setHeroReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function saveWeekendTrips(drafts: CaptionImageDraft[]) {
    const res = await fetch("/api/transit/weekend-trips", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: drafts }),
    });
    if (!res.ok) throw Error("Save failed");
    const data: { items?: CaptionImageInitial[] } = await res.json();
    if (!Array.isArray(data.items)) throw Error("Invalid response");
    setWeekendTrips(data.items);
    saveSkeletonCount(WEEKEND_COUNT_KEY, data.items.length);
    setToast(copy.saved);
    setWeekendEditorOpen(false);
  }

  async function saveHeroBanners(drafts: CaptionImageDraft[]) {
    const res = await fetch("/api/transit/hero-banners", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: drafts }),
    });
    if (!res.ok) throw Error("Save failed");
    const data: { items?: CaptionImageInitial[] } = await res.json();
    if (!Array.isArray(data.items)) throw Error("Invalid response");
    setHeroBanners(data.items);
    saveSkeletonCount(HERO_COUNT_KEY, data.items.length);
    setToast(copy.saved);
    setHeroEditorOpen(false);
  }

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <div className={`flex flex-col px-5 pb-6 pt-6 ${pageArt.pageBackground}`}>
      <div className="flex items-center justify-between gap-3"><PageTitle>設定</PageTitle></div>

      <div className="mt-5 flex flex-col gap-5">
        <div>
          <div className="mb-2 flex items-center justify-between px-1">
            <FieldLabel>主視覺</FieldLabel>
            <IconButton icon="pen" size={24} iconSize={12} onClick={() => setHeroEditorOpen(true)} aria-label="編輯主視覺" />
          </div>
          <DividedCard>
            {!heroReady ? (
              heroSkeletonCount === 0 ? (
                // 沒有上次記住的筆數可以猜（新帳號、或從來沒存過）時骨架列數是 0，畫面上
                // 什麼都不會顯示，額外補一個「載入中」文字。
                <Hint className="px-4 py-3">{copy.loading}</Hint>
              ) : (
                <DividedRowsSkeleton count={heroSkeletonCount} />
              )
            ) : heroBanners.length === 0 ? (
              <Hint className="px-4 py-3">還沒設定，首頁目前顯示預設的文案跟背景圖</Hint>
            ) : (
              heroBanners.map((b) => (
                <div key={b.id} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                  <ImageSlot src={b.image} alt={b.title || "主視覺"} className="size-10 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    {b.title && <p className={`truncate ${text.bodyStrong}`}>{b.title}</p>}
                    {b.caption && <p className={`truncate ${text.meta}`}>{b.caption}</p>}
                  </div>
                </div>
              ))
            )}
          </DividedCard>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between px-1">
            <FieldLabel>橫幅</FieldLabel>
            <IconButton icon="pen" size={24} iconSize={12} onClick={() => setWeekendEditorOpen(true)} aria-label="編輯橫幅" />
          </div>
          <DividedCard>
            {!weekendReady ? (
              weekendSkeletonCount === 0 ? (
                <Hint className="px-4 py-3">{copy.loading}</Hint>
              ) : (
                <DividedRowsSkeleton count={weekendSkeletonCount} />
              )
            ) : weekendTrips.length === 0 ? (
              <Hint className="px-4 py-3">還沒設定，首頁目前顯示預設的文案跟背景圖</Hint>
            ) : (
              weekendTrips.map((t) => (
                <div key={t.id} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                  <ImageSlot src={t.image} alt={t.title || "橫幅"} className="size-10 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    {t.title && <p className={`truncate ${text.bodyStrong}`}>{t.title}</p>}
                    {t.caption && <p className={`truncate ${text.meta}`}>{t.caption}</p>}
                  </div>
                </div>
              ))
            )}
          </DividedCard>
        </div>

        <div>
          <div className="mb-2 px-1">
            <FieldLabel>其他小工具</FieldLabel>
          </div>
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
                <Link key={tool.toolId} href={tool.href} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                  {/* 插畫疊在線條圖示上面：tools-registry 的 iconImage 允許「路徑先填好、
                      圖之後再補」，所以圖檔可能還不存在。CSS background 404 時什麼都不畫、
                      露出底下那顆線條圖示，不像 <img> 會留一個破圖。不直接印 tool.icon
                      那個表情符號——它的長相由作業系統字型決定，跟旁邊幾列的插畫不同調。 */}
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-xl">
                    <FaIcon icon={tool.faIcon ?? "shapes"} size={16} className="text-[#6F5FD6]" />
                    {tool.iconImage && (
                      <span
                        aria-hidden
                        className="absolute inset-1 bg-contain bg-center bg-no-repeat"
                        style={{ backgroundImage: `url("${transitToolArtwork(tool.toolId, tool.iconImage)}")` }}
                      />
                    )}
                  </span>
                  <span className={`flex-1 ${text.body}`}>{tool.name}</span>
                  <span aria-hidden className="text-[#C7BFE6]">
                    ›
                  </span>
                </Link>
              ))
            )}
          </DividedCard>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-medium text-[#D1517E] shadow-[0_6px_20px_-8px_rgba(111,95,214,0.2)]"
        >
          登出
        </button>
      </div>

      <CaptionImageEditorModal
        key={heroEditorOpen ? "hero-open" : "hero-closed"}
        open={heroEditorOpen}
        heading="編輯主視覺"
        description="首頁最上方的大張插畫 Banner，每次進頁面或重新整理時隨機顯示一組背景圖，標題及文案皆可留空"
        itemLabel="組"
        imageOptions={HERO_BANNER_IMAGE_OPTIONS}
        initial={heroBanners}
        onClose={() => setHeroEditorOpen(false)}
        onSave={saveHeroBanners}
      />

      <CaptionImageEditorModal
        key={weekendEditorOpen ? "weekend-open" : "weekend-closed"}
        open={weekendEditorOpen}
        heading="編輯橫幅"
        description="首頁「橫幅」每次進頁面或重新整理時隨機顯示一組背景圖，標題及文案皆可留空"
        itemLabel="組"
        imageOptions={WEEKEND_TRIP_IMAGE_OPTIONS}
        initial={weekendTrips}
        onClose={() => setWeekendEditorOpen(false)}
        onSave={saveWeekendTrips}
      />

      {toast && <CenterToast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
