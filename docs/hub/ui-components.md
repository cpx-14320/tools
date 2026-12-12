# 工具入口與帳號介面共用元件

更新：2026-12-12

## 使用範圍

工具首頁 `/`、登入 `/login`、註冊 `/register` 與管理後台 `/admin` 統一使用 `components/portal/`。
記帳本維持 `components/expenses/`，不引用入口元件；入口元件也不引用記帳本元件、theme 或 CSS。

## 結構

- `site-shell.tsx`：430px App 外殼與專用 CSS 入口。
- `paper-sheet.tsx`：獨立紙張、正圓孔洞與側邊索引；不使用通用 `PaperSheet`。
- `ui.tsx`：主標、紙張區塊、書籤標籤、卡片、資料列、按鈕與搜尋欄。
- `auth-panel.tsx`：登入／註冊表單與欄位。
- `notebook-toolbar.tsx`：後台搜尋／選取固定工具列。
- `portal.css`：僅使用 `portal-*` 類別與 `--portal-*` 紙張變數；通用色票在 `.portal-shell` 內設值。

## 與記帳本對齊的外觀數值

| 項目 | 數值 |
| --- | --- |
| 主標 | text-3xl／font-bold、白描邊 5px、陰影 `0 3px 1px #A58CC54D` |
| 分組標籤 | text-sm／font-medium，最小高度 30px |
| 標籤內距 | 上下 5px、左 12px、右 22px（含 10px V 形剪口） |
| 標籤顏色 | 字 `#4A3B7C`、底 `#FBF3DE`、邊 `#D5C7ED` |
| 標籤位置 | x -20px、y -2px；底部間距 8px |
| 搜尋列 | gap-2、px-4、py-2.5，字 text-sm，文字 `#4A3B7C`、提示 `#9C94C4` |
| 搜尋細框 | 1px `#D5C7ED`、圓角 `12px 13px 14px 12px` |
| 搜尋底／陰影 | `#FFFFFFA6`，`0 3px 0 #DED1F1, 0 7px 14px -9px #7E659C4D` |
| 紙張內容 | 左右 24px、區塊間距 24px |

靜態插畫可使用相同檔案；元件、樣式命名與變數各自獨立，調整記帳本不會連動帳號介面。
搜尋清除按鈕提供明確名稱，輸入欄保留鍵盤與原生 search 語意；不更動登入、權限或刪除規則。
