# 圖片轉檔

在專案根目錄執行：

```powershell
npm run assets:expenses
```

此指令從 ../小工具素材/記帳本/v2/素材/原始大圖 讀取1254×1254 PNG圖示，輸出到 public/expenses，轉為256px WebP；setting-hero、main-kv-01等比縮至860px寬。WebP品質90、alpha品質100，透明度保留，不放大、不裁切。原PNG保留在素材包；網站中已轉換的PNG移除，舊PNG網址透過next.config.ts導向WebP。若素材包搬移，請調整來源--dir，或使用通用指令指定路徑。

## 其他工具

```powershell
# 預覽，尚不寫入檔案
npm run assets:optimize -- --dir "../小工具素材/圖片未壓縮/hub" --out-dir public/hub --size 256 --source-size 1254
# 正式寫入
npm run assets:optimize -- --dir "../小工具素材/圖片未壓縮/hub" --out-dir public/hub --size 256 --source-size 1254 --write
# 如原圖是640px，調整來源尺寸條件
npm run assets:optimize -- --dir "../小工具素材/圖片未壓縮/hub" --out-dir public/hub --source-size 640 --write
```

只處理指定資料夾第一層PNG，正方形需符合source-size，避免誤縮背景或精靈圖；其他尺寸跳過。--heroes接受逗號分隔檔名，搭配--hero-width。--manifest指定輸出對照與尺寸、SHA-256、容量紀錄；通用轉檔不會自動更改其他工具程式引用。重跑相同結果不重寫檔案。

記帳本的assets:expenses會更新lib/expenses/optimized-images.json；共用圖示元件依清單將PNG網址轉成WebP，原始資料的圖示名稱與選取邏輯保持。新增不符合預設尺寸的素材需明確指定參數；不要直接把所有.png副檔名取代為.webp，以免背景或養成素材缺檔。

--dir是原圖來源，--out-dir是網站輸出位置，兩者可不同；不要將原始包當作--out-dir。腳本不刪除來源圖。
