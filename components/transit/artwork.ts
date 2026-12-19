/** 圖文資料庫仍保存既有圖片選項；僅顯示時換成新版，不修改使用者資料或選取狀態。 */
const BANNER_ARTWORK: Readonly<Record<string, string>> = {
  "/transit/main-think.png": "/transit/hero-think-notebook-v1.webp",
  "/transit/main-work.png": "/transit/hero-work-notebook-v1.webp",
  "/transit/main-playgame.png": "/transit/hero-playgame-notebook-v1.webp",
  "/transit/banner-getup.png": "/transit/banner-getup-notebook-v1.webp",
  "/transit/banner-tired.png": "/transit/banner-tired-notebook-v1.webp",
};

export function transitArtworkPath(src: string | undefined): string | undefined {
  return src ? BANNER_ARTWORK[src] ?? src : src;
}

/** 僅搭乘車「其他小工具」使用；不更改全站工具清單或其他工具的圖示。 */
const TOOL_ARTWORK: Readonly<Record<string, string>> = {
  expenses: "/transit/tool-expenses-notebook-v2.webp",
  freshwise: "/transit/tool-freshwise-notebook-v2.webp",
  gamebundle: "/transit/tool-gamebundle-notebook-v2.webp",
  compress: "/transit/tool-compress-notebook-v2.webp",
};

export function transitToolArtwork(toolId: string, fallback?: string): string | undefined {
  return TOOL_ARTWORK[toolId] ?? fallback;
}
