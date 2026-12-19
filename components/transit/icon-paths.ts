// 統一命名、集中管理的圖示路徑清單。相同概念（例如火車圖示）在不同檔案都指向同一個路徑字串，
// 之後只要把檔案放到對應路徑，所有用到的地方會一次全部換成真圖，不用逐一改程式碼。
// 檔案還沒上傳前，ImageSlot／IconImg 會自動用漸層佔位顯示，圖片 404 也不會壞掉。
// 紙感版圖示使用獨立WebP檔名；舊原圖保留於public及素材包。
export const ICON_PATHS = {
  // 首頁手帳頁首插畫，使用者在「設定」頁編輯時從這幾張裡挑一張，key 跟
  // components/transit/caption-image-options.ts 的 HERO_BANNER_IMAGE_OPTIONS 對應。
  heroMainThink: "/transit/main-think.png",
  heroMainWork: "/transit/main-work.png",
  heroMainPlaygame: "/transit/main-playgame.png",
  // 完全沒設定過任何一組時，畫面退回的預設圖，用第一張代表。
  heroMain: "/transit/main-think.png",
  headerTrips: "/transit/header-trips-notebook-v1.webp",
  headerUbike: "/transit/header-ubike-notebook-v1.webp",
  headerSettings: "/transit/header-settings-notebook-v1.webp",
  settingLogout: "/transit/setting-logout-notebook-v1.webp",

  // 首頁「週末小旅行」區塊可選的右側插畫，key 跟
  // components/transit/caption-image-options.ts 的 WEEKEND_TRIP_IMAGE_OPTIONS 對應。
  weekendTripBannerGetup: "/transit/banner-getup.png",
  weekendTripBannerTired: "/transit/banner-tired.png",
  // 完全沒設定過任何一組時，畫面退回的預設圖，用第一張代表。
  weekendTripBanner: "/transit/banner-getup.png",

  navHome: "/transit/nav-home-notebook-v1.webp",
  navTrips: "/transit/nav-trips-notebook-v2.webp",
  navUbike: "/transit/nav-ubike-notebook-v1.webp",
  navOther: "/transit/nav-other-notebook-v2.webp",

  modeTrain: "/transit/mode-train-notebook-v3.webp",
  modeThsr: "/transit/mode-thsr-notebook-v3.webp",
  modeBus: "/transit/mode-bus-notebook-v3.webp",
  modeMetro: "/transit/mode-metro-notebook-v3.webp",

  weatherSunny: "/transit/weather-sunny-notebook-v1.webp",
  weatherCloudy: "/transit/weather-cloudy-notebook-v1.webp",
  weatherPartlyCloudy: "/transit/weather-partly-cloudy-notebook-v1.webp",
  weatherRain: "/transit/weather-rain-notebook-v1.webp",

  // 備忘錄可選的圖示，key 跟 components/transit/memo-icons.ts 的 MEMO_ICON_OPTIONS 對應。
  memoDrinks: "/transit/memo-drinks-notebook-v1.webp",
  memoTicket: "/transit/memo-ticket-notebook-v1.webp",
  memoWork: "/transit/memo-work-notebook-v1.webp",
  memoShop: "/transit/memo-shop-notebook-v1.webp",
  memoBill: "/transit/memo-bill-notebook-v1.webp",
  memoTime: "/transit/memo-time-notebook-v1.webp",
  memoMap: "/transit/memo-map-notebook-v1.webp",
  memoMeal: "/transit/memo-meal-notebook-v1.webp",

  // 常用行程可選的圖示，key 跟 components/transit/frequent-trip-icons.ts 的
  // FREQUENT_TRIP_ICON_OPTIONS 對應。
  tripOutbound: "/transit/trip-outbound-notebook-v1.webp",
  tripInbound: "/transit/trip-inbound-notebook-v1.webp",
  tripGoout: "/transit/trip-goout-notebook-v1.webp",
} as const;
