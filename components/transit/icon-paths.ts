// 統一命名、集中管理的圖示路徑清單。相同概念（例如火車圖示）在不同檔案都指向同一個路徑字串，
// 之後只要把檔案放到對應路徑，所有用到的地方會一次全部換成真圖，不用逐一改程式碼。
// 檔案還沒上傳前，ImageSlot／IconImg 會自動用漸層佔位顯示，圖片 404 也不會壞掉。
// 網站使用固定檔名，舊版圖檔另存於素材包。
export const ICON_PATHS = {
  // 首頁手帳頁首插畫，使用者可在首頁主視覺彈窗內挑選，key 跟
  // components/transit/caption-image-options.ts 的 HERO_BANNER_IMAGE_OPTIONS 對應。
  heroMainThink: "/transit/main-think.webp",
  heroMainWork: "/transit/main-work.webp",
  heroMainPlaygame: "/transit/main-playgame.webp",
  // 完全沒設定過任何一組時，畫面退回的預設圖，用第一張代表。
  heroMain: "/transit/main-think.webp",
  headerTrips: "/transit/header-trips.webp",
  headerUbike: "/transit/header-ubike.webp",
  headerSettings: "/transit/header-settings.webp",
  heroGetupPaper: "/transit/banner-getup-paper.webp",
  heroGetup: "/transit/banner-getup.webp",
  heroTired: "/transit/banner-tired.webp",
  settingLogout: "/transit/setting-logout.webp",

  navHome: "/transit/nav-home.webp",
  navTrips: "/transit/nav-trips.webp",
  navUbike: "/transit/nav-ubike.webp",
  navOther: "/transit/nav-other.webp",

  modeTrain: "/transit/mode-train.webp",
  modeThsr: "/transit/mode-thsr.webp",
  modeBus: "/transit/mode-bus.webp",
  modeMetro: "/transit/mode-metro.webp",

  weatherSunny: "/transit/weather-sunny.webp",
  weatherCloudy: "/transit/weather-cloudy.webp",
  weatherPartlyCloudy: "/transit/weather-partly-cloudy.webp",
  weatherRain: "/transit/weather-rain.webp",

  // 備忘錄可選的圖示，key 跟 components/transit/memo-icons.ts 的 MEMO_ICON_OPTIONS 對應。
  memoDrinks: "/transit/memo-drinks.webp",
  memoTicket: "/transit/memo-ticket.webp",
  memoWork: "/transit/memo-work.webp",
  memoShop: "/transit/memo-shop.webp",
  memoBill: "/transit/memo-bill.webp",
  memoTime: "/transit/memo-time.webp",
  memoMap: "/transit/memo-map.webp",
  memoMeal: "/transit/memo-meal.webp",

  // 常用行程可選的圖示，key 跟 components/transit/frequent-trip-icons.ts 的
  // FREQUENT_TRIP_ICON_OPTIONS 對應。
  tripOutbound: "/transit/trip-outbound.webp",
  tripInbound: "/transit/trip-inbound.webp",
  tripGoout: "/transit/trip-goout.webp",
} as const;
