// 統一命名、集中管理的圖示路徑清單。相同概念（例如火車圖示）在不同檔案都指向同一個路徑字串，
// 之後只要把檔案放到對應路徑，所有用到的地方會一次全部換成真圖，不用逐一改程式碼。
// 檔案還沒上傳前，ImageSlot／IconImg 會自動用漸層佔位顯示，圖片 404 也不會壞掉。
// 紙感版圖示使用獨立WebP檔名；舊原圖保留於public及素材包。
export const ICON_PATHS = {
  // 首頁最上方的大張插畫 Banner，使用者在「其他」頁編輯時從這幾張裡挑一張，key 跟
  // components/transit/caption-image-options.ts 的 HERO_BANNER_IMAGE_OPTIONS 對應。
  heroMainThink: "/transit/main-think.png",
  heroMainWork: "/transit/main-work.png",
  heroMainPlaygame: "/transit/main-playgame.png",
  // 完全沒設定過任何一組時，畫面退回的預設圖，用第一張代表。
  heroMain: "/transit/main-think.png",

  // 首頁「週末小旅行」區塊可選的背景圖（整個卡片背景，不是小圖示），key 跟
  // components/transit/caption-image-options.ts 的 WEEKEND_TRIP_IMAGE_OPTIONS 對應。
  weekendTripBannerGetup: "/transit/banner-getup.png",
  weekendTripBannerTired: "/transit/banner-tired.png",
  // 完全沒設定過任何一組時，畫面退回的預設圖，用第一張代表。
  weekendTripBanner: "/transit/banner-getup.png",

  navHome: "/transit/nav-home-paper-v3.webp",
  navTrips: "/transit/nav-trips-paper-v3.webp",
  navUbike: "/transit/nav-ubike-paper-v3.webp",
  navOther: "/transit/nav-other-paper-v3.webp",

  modeTrain: "/transit/mode-train-paper-v3.webp",
  modeThsr: "/transit/mode-thsr-paper-v3.webp",
  modeBus: "/transit/mode-bus-paper-v3.webp",
  modeMetro: "/transit/mode-metro-paper-v3.webp",

  weatherSunny: "/transit/weather-sunny-paper-v3.webp",
  weatherCloudy: "/transit/weather-cloudy-paper-v3.webp",
  weatherPartlyCloudy: "/transit/weather-partly-cloudy-paper-v3.webp",
  weatherRain: "/transit/weather-rain-paper-v3.webp",

  // 備忘錄可選的圖示，key 跟 components/transit/memo-icons.ts 的 MEMO_ICON_OPTIONS 對應。
  memoDrinks: "/transit/memo-drinks-cohesive-v1.webp",
  memoTicket: "/transit/memo-ticket-cohesive-v1.webp",
  memoWork: "/transit/memo-work-cohesive-v1.webp",
  memoShop: "/transit/memo-shop-cohesive-v1.webp",
  memoBill: "/transit/memo-bill-cohesive-v1.webp",
  memoTime: "/transit/memo-time-cohesive-v1.webp",
  memoMap: "/transit/memo-map-cohesive-v1.webp",
  memoMeal: "/transit/memo-meal-cohesive-v1.webp",

  // 常用行程可選的圖示，key 跟 components/transit/frequent-trip-icons.ts 的
  // FREQUENT_TRIP_ICON_OPTIONS 對應。
  tripOutbound: "/transit/trip-outbound-cohesive-v1.webp",
  tripInbound: "/transit/trip-inbound-cohesive-v1.webp",
  tripGoout: "/transit/trip-goout-cohesive-v1.webp",
} as const;
