import type { NextConfig } from "next";
import expenseImages from "./lib/expenses/optimized-images.json";

const nextConfig: NextConfig = {
  async redirects() {
    // 已刪除原PNG；相容舊資料、CSV及快取中的圖片網址。
    return Object.entries(expenseImages.images).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
