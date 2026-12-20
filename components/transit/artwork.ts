/** 圖文資料庫仍保存既有圖片選項；僅顯示時換成新版，不修改使用者資料或選取狀態。 */
const BANNER_ARTWORK: Readonly<Record<string, string>> = {
  "/transit/main-think.png": "/transit/main-think.webp",
  "/transit/main-think-paper-v2.webp": "/transit/main-think.webp",
  "/transit/hero-think-notebook-v1.webp": "/transit/main-think.webp",
  "/transit/main-work.png": "/transit/main-work.webp",
  "/transit/main-work-paper-v2.webp": "/transit/main-work.webp",
  "/transit/hero-work-notebook-v1.webp": "/transit/main-work.webp",
  "/transit/main-playgame.png": "/transit/main-playgame.webp",
  "/transit/main-playgame-paper-v2.webp": "/transit/main-playgame.webp",
  "/transit/hero-playgame-notebook-v1.webp": "/transit/main-playgame.webp",
  "/transit/header-trips-notebook-v1.webp": "/transit/header-trips.webp",
  "/transit/header-ubike-notebook-v1.webp": "/transit/header-ubike.webp",
  "/transit/header-settings-notebook-v1.webp": "/transit/header-settings.webp",
  "/transit/banner-getup.png": "/transit/banner-getup.webp",
  "/transit/banner-getup-notebook-v1.webp": "/transit/banner-getup.webp",
  "/transit/banner-getup-paper-v2.webp": "/transit/banner-getup-paper.webp",
  "/transit/banner-tired.png": "/transit/banner-tired.webp",
  "/transit/banner-tired-notebook-v1.webp": "/transit/banner-tired.webp",
  "/transit/banner-tired-paper-v2.webp": "/transit/banner-tired.webp",
};

export function transitArtworkPath(src: string | undefined): string | undefined {
  return src ? BANNER_ARTWORK[src] ?? src : src;
}

/** 角色方向決定對話框所在側；歷史路徑先解析為現用圖檔。 */
const LEFT_CHARACTER_ARTWORK = new Set([
  "/transit/main-think.webp",
  "/transit/main-work.webp",
  "/transit/main-playgame.webp",
  "/transit/header-ubike.webp",
  "/transit/banner-getup-paper.webp",
  "/transit/banner-getup.webp",
  "/transit/banner-tired.webp",
]);

export function heroCharacterSide(src: string | undefined): "left" | "right" {
  return LEFT_CHARACTER_ARTWORK.has(transitArtworkPath(src) ?? "") ? "left" : "right";
}

/** 僅搭乘車「其他小工具」使用；不更改全站工具清單或其他工具的圖示。 */
const TOOL_ARTWORK: Readonly<Record<string, string>> = {
  expenses: "/transit/tool-expenses.webp",
  freshwise: "/transit/tool-freshwise.webp",
  gamebundle: "/transit/tool-gamebundle.webp",
  compress: "/transit/tool-compress.webp",
};

export function transitToolArtwork(toolId: string, fallback?: string): string | undefined {
  return TOOL_ARTWORK[toolId] ?? fallback;
}
