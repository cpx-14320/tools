# 養成預覽圖片

商店、背包商品格與養成說明使用獨立250×250 WebP，食物仍沿用既有圖片。完整精靈圖只用在角色動畫；完整背景只用在場景與背包的實際場景預覽。

- 服裝：精靈圖第一格，原生500×500 PNG
- 孵化示意：第2列第4格，原生500×500 PNG
- 背景：依正方形框的 `top center / cover` 顯示範圍裁切，現有素材為頂端900×900 PNG
- 未縮小裁切檔：[原始大圖／養成預覽](D:/coding-project/小工具素材/記帳本/v2/素材/原始大圖/養成預覽)
- 網站使用：`public/expenses/pet-preview-*.webp`，並鏡像至「小工具素材／網站用輸出／記帳本」
- 網頁對應表：`lib/expenses/pet-previews.json`；裁切參數、原圖與輸出雜湊：素材包「生成紀錄／養成預覽裁切.json」

重新裁切：預設預覽，確認後加 `--write`，保留完整來源檔，不覆寫動畫或場景。新增服裝、背景或狀態後也要重新執行。

```powershell
npm run assets:pet -- --source-dir "D:/coding-project/小工具素材/圖片未壓縮/expenses/v2" --original-dir "D:/coding-project/小工具素材/記帳本/v2/素材/原始大圖/養成預覽" --mirror-dir "D:/coding-project/小工具素材/網站用輸出/記帳本" --asset-root "D:/coding-project/小工具素材/記帳本/v2/素材" --write
```

食物區改為兩列依欄排列、共用橫向捲動，每列約4.5格；拖曳吸附以不同欄位的水平距離計算，滑過後不觸發餵食。手機仍使用原生觸控橫滑，桌面支援拖曳與滾輪，不顯示捲軸。

尾端吸附（2026-12-13）：petFoodScrollTarget同時比較整欄與maximum捲動端點，確保最大距離不是整欄倍數時也能完整顯示最後一欄；右側與底部各留4px，避免最末數量徽章被裁切。
