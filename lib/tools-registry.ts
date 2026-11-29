// 目前所有小工具的靜態清單——純資料，沒有任何伺服器端依賴，client component 也能直接
// 匯入使用（例如「其他小工具」區塊要依使用者權限清單過濾、連到其他工具）。
// **這份就是工具清單的唯一來源。** lib/mongodb.ts 的 ensureIndexes 會直接 upsert 這個
// 陣列到 toolsRegistry 集合，不是另外維護一份——新增工具只要改這裡。
// （createUser 是從那個集合抓「註冊當下有哪些工具」給新帳號，所以既有帳號不會自動拿到
//   新工具的權限，要去 /admin 勾。）
export interface ToolMeta {
  toolId: string;
  name: string;
  description: string;
  icon: string;
  /** 插畫圖示的路徑。**檔案還沒放進 public/hub 也可以先填**——畫面上的圖示是
   *  「插畫疊在線條圖示上面」，圖檔 404 時就只是沒蓋住、露出底下的 faIcon，不會變破圖
   *  （見 components/ui.tsx 的 ToolIcon）。所以新工具一開始就把路徑填好，圖補上去的
   *  那一刻自動生效，不用再回來改程式。 */
  iconImage?: string;
  /** 插畫還沒放上去之前墊在底下的 Font Awesome 圖示名稱（不填就是通用的 `shapes`）。
   *  一律用線條圖示、不用 icon 那個表情符號——表情符號的長相由作業系統字型決定，
   *  跟插畫不是同一種畫風，理由見 components/ui.tsx 的 FaIcon。 */
  faIcon?: string;
  href: string;
}

export const TOOLS_REGISTRY: ToolMeta[] = [
  {
    toolId: "transit",
    name: "搭乘車查詢",
    description: "查固定通勤班次時刻表，誤點或即將到站時推播提醒。",
    icon: "🚌",
    iconImage: "/hub/transit.png",
    href: "/tools/transit",
  },
  {
    toolId: "expenses",
    name: "記帳本",
    description: "記下每一筆收支，月底回頭看看錢花在哪、目標存了多少。",
    icon: "💰",
    iconImage: "/hub/expenses.png",
    href: "/tools/expenses",
  },
  {
    toolId: "freshwise",
    name: "菜鳥買菜記",
    description: "查今天的蔬果魚肉蛋行情，順便記住你常買的那幾樣。",
    icon: "🥬",
    iconImage: "/hub/freshwise.png",
    faIcon: "carrot",
    href: "/tools/freshwise",
  },
  {
    toolId: "gamebundle",
    name: "聚會遊戲室",
    description: "聚餐、尾牙、部門活動用的多人遊戲房：輸入房號加入、分隊競賽、抽獎。",
    icon: "🎮",
    iconImage: "/hub/gamebundle.png",
    faIcon: "gamepad",
    // 真正的路由樹在 /party（玩家不一定有帳號，不能掛在一律要登入的 /tools 底下），
    // /tools/gamebundle 只是一行 redirect，見那支 page.tsx 的說明。
    href: "/tools/gamebundle",
  },
  {
    toolId: "compress",
    name: "圖片壓縮",
    description: "把照片、截圖壓到夠小再存下來，圖片不會離開你的裝置。",
    icon: "🖼️",
    iconImage: "/hub/compress.png",
    faIcon: "image",
    href: "/tools/compress",
  },
];
