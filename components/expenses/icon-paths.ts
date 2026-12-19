// 記帳本的圖示路徑集中管理，做法比照搭乘車的 components/transit/icon-paths.ts：同一個
// 概念在不同檔案都指向同一個路徑字串，之後把圖檔放進 public/expenses/ 就會一次全部換成
// 真圖，不用逐一改程式碼。圖還沒放進去之前 IconImg 會用漸層佔位頂著，404 也不會壞畫面。
/** 記帳本「其他小工具」專屬圖片，工具權限及路由仍由工具清單提供。 */
export const EXPENSE_TOOL_ICONS: Readonly<Record<string, string>> = {
  transit: "/expenses/tool-transit.webp",
  freshwise: "/expenses/tool-freshwise.webp",
  gamebundle: "/expenses/tool-gamebundle.webp",
  compress: "/expenses/tool-compress.webp",
};

export const ICON_PATHS = {
  // 底部導覽列：手繪紙感版，保留原本的紫／粉／淡藍配色。
  navHome: "/expenses/nav-home-handdrawn.png",
  navReports: "/expenses/nav-reports-handdrawn.png",
  navAssets: "/expenses/nav-assets-handdrawn.png",
  navPet: "/expenses/nav-pet-handdrawn.png",
  navSettings: "/expenses/nav-settings-handdrawn.png",

  // 首頁固定主視覺；摘要圖示使用 side- 小尺寸專用素材。
  homeHero: "/expenses/main-kv-01.webp",
  summaryIncome: "/expenses/side-income.png",
  summaryExpense: "/expenses/side-expense.png",
  summaryBalance: "/expenses/side-balance.png",
  summaryNetAssets: "/expenses/side-net-assets.png",
  summaryAssets: "/expenses/side-assets.png",
  summaryLiabilities: "/expenses/side-liabilities.png",

  // 帳戶之間搬錢（轉帳）——帳戶明細列表那一列的圖示。它不是「帳戶類型」，不會出現在
  // 類型選擇器裡，所以不走使用者可選的圖示那一套，固定掛在這裡。
  accountTransfer: "/expenses/account-transfer.png",

  // 養成場景右側入口：簽到、商店、背包；服裝與背景都由背包切換。
  petNavCheckin: "/expenses/pet-nav-checkin.png",
  petNavShop: "/expenses/pet-nav-shop.png",
  petNavBag: "/expenses/pet-nav-backpack.png",
  // 疊在場地下緣那排餵食鍵的按鈕框（食物圖會蓋在它上面）。
  petButtonBox: "/expenses/pet-buttonbox.png",
  // 星星幣。本來是 ⭐ emoji，但 emoji 在不同平台長得不一樣（iOS 立體、Android 扁平、
  // Windows 又是另一種），跟整頁的插畫風格對不上。
  petStar: "/expenses/pet-star.png",

  // 新版養成說明的獨立去背圖，不與動畫／商品預覽共用。
  petHelpEgg: "/expenses/pet-help-egg.webp",
  petHelpHatch: "/expenses/pet-help-hatch.webp",
  petHelpCharacter: "/expenses/pet-help-character.webp",
  petHelpBook: "/expenses/pet-help-book.webp",
  petHelpFood: "/expenses/pet-help-food.webp",
  petHelpStar: "/expenses/pet-help-star.webp",
  petHelpOutfit: "/expenses/pet-help-outfit.webp",
  // 每日簽到新版獨立素材，原本入口／寶箱圖保留。
  petSigninCalendar: "/expenses/pet-signin-calendar.webp",
  petSigninChest: "/expenses/pet-signin-chest.webp",
  petDialogShop: "/expenses/pet-dialog-shop.webp",
  petDialogBag: "/expenses/pet-dialog-bag.webp",
  petDialogRedeem: "/expenses/pet-dialog-redeem.webp",

  // 設定頁各項功能
  settingCategories: "/expenses/setting-category.png",
  settingBudgets: "/expenses/setting-budget.png",
  settingGoals: "/expenses/setting-savings.png",
  settingRecurring: "/expenses/setting-recurring.png",
  settingAssets: "/expenses/setting-assets.png",
  settingAccountTypes: "/expenses/setting-account.png",
  // AI 記帳那一區的開關列。命名跟上面那幾個設定項一致（setting-<功能>.png），
  // 圖還沒放進 public/expenses 之前 IconImg 會用漸層佔位，不會壞版。
  settingAi: "/expenses/setting-ai.png",
  // AI 相關的三張：金鑰那一列用鑰匙、設定頁「待確認」那一列用未分類（那批就是還沒歸位
  // 的紀錄）、彈窗裡每一筆解析結果用帳單。
  aiKey: "/expenses/setting-key.png",
  aiDrafts: "/expenses/setting-uncategorized.png",
  aiDraftItem: "/expenses/expenses-category-bill.png",
  settingBookManagement: "/expenses/setting-book-management.png",
  settingTrash: "/expenses/setting-delete.png",
  settingExport: "/expenses/setting-export.png",
  settingImport: "/expenses/setting-import.png",
  settingLogout: "/expenses/setting-logout.png",
} as const;
