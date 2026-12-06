import manifest from "./optimized-images.json";

const images: Readonly<Record<string, string>> = manifest.images;
/** 舊資料仍可保留PNG路徑；顯示時優先載入已轉換的WebP，不修改帳本資料。 */
export function expenseImageUrl(source: string): string {
  return images[source] ?? source;
}
