/** 圖文資料庫仍保存既有圖片選項；僅顯示時換成新版，不修改使用者資料或選取狀態。 */
const BANNER_ARTWORK: Readonly<Record<string, string>> = {
  "/transit/main-think.png": "/transit/main-think-paper-v2.webp",
  "/transit/main-work.png": "/transit/main-work-paper-v2.webp",
  "/transit/main-playgame.png": "/transit/main-playgame-paper-v2.webp",
  "/transit/banner-getup.png": "/transit/banner-getup-paper-v2.webp",
  "/transit/banner-tired.png": "/transit/banner-tired-paper-v2.webp",
};

export function transitArtworkPath(src: string | undefined): string | undefined {
  return src ? BANNER_ARTWORK[src] ?? src : src;
}

/** 僅搭乘車「其他小工具」使用；不更改全站工具清單或其他工具的圖示。 */
const TOOL_ARTWORK: Readonly<Record<string, string>> = {
  expenses: "/transit/tool-expenses-cohesive-v1.webp",
  freshwise: "/transit/tool-freshwise-cohesive-v1.webp",
  gamebundle: "/transit/tool-gamebundle-cohesive-v1.webp",
  compress: "/transit/tool-compress-cohesive-v1.webp",
};

export function transitToolArtwork(toolId: string, fallback?: string): string | undefined {
  return TOOL_ARTWORK[toolId] ?? fallback;
}
