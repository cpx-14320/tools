// 聚會遊戲室的素材清冊。**畫面一律從這裡拿路徑，不要在元件裡寫死 "/gamebundle/xxx.webp"**。
//
// 這份同時是「還缺哪些圖」的唯一清單：
//   - status: "ready"   → 檔案已經在 public/gamebundle/ 底下，畫面直接用
//   - status: "pending" → 還沒做，畫面會自動退回「色塊＋Font Awesome 圖示」的替代樣式
//
// gamebundle-feature-check 會兩邊都驗：ready 的檔案一定要存在（少一張就是破圖），
// pending 的檔案一定要不存在（存在就代表圖做好了卻忘了把 status 改成 ready，畫面還在
// 顯示替代色塊）。所以補完一張圖只要做兩件事：把檔案放進 public/gamebundle/、
// 把這裡的 status 改成 "ready"。
//
// **小圖示不列在這裡**：設定、返回、音量、複製、QR、鉛筆、垃圾桶這類介面圖示一律走
// Font Awesome（專案已經有 @fortawesome/fontawesome-free），不需要美術做。這份只收
// 「畫出來才有風格」的插畫類素材。

export type ArtStatus = "ready" | "pending";

export interface ArtAsset {
  key: string;
  /** public/ 底下的路徑，直接當 <img src> 用 */
  path: string;
  /** 做圖時的建議尺寸與格式 */
  spec: string;
  /** 用在哪一頁、什麼位置 */
  usage: string;
  status: ArtStatus;
  /** 還沒有圖時，替代色塊上要顯示的 Font Awesome 圖示名稱 */
  fallbackIcon: string;
}

const DIR = "/gamebundle";

function asset(key: string, file: string, spec: string, usage: string, fallbackIcon: string): ArtAsset {
  return { key, path: `${DIR}/${file}`, spec, usage, status: "pending", fallbackIcon };
}

export const ART_ASSETS: ArtAsset[] = [
  // ── 品牌 ──────────────────────────────────────────────────────────────
  asset("logo", "logo-wordmark.webp", "1024×512 透明背景", "首頁、各頁頁首、投影左上角的品牌字標", "gamepad"),
  asset("mascot-main", "mascot-main.webp", "1024×1024 透明背景", "首頁主視覺的吉祥物（戴墨鏡拿手把那隻）", "face-smile"),
  asset("mascot-slime", "mascot-slime.webp", "512×512 透明背景", "品牌第二隻角色（水藍色史萊姆），常跟字標並排", "droplet"),
  asset("bg-pattern", "bg-pattern.webp", "512×512 可平鋪", "整頁背景漸層上面那層低透明度的星星／盾牌圖樣", "star"),

  // ── 吉祥物動作（結果、等待、淘汰時換表情） ────────────────────────────
  asset("mascot-thinking", "mascot-thinking.webp", "512×512 透明背景", "作答中、等其他人作答", "face-smile"),
  asset("mascot-correct", "mascot-correct.webp", "512×512 透明背景", "答對", "face-laugh"),
  asset("mascot-wrong", "mascot-wrong.webp", "512×512 透明背景", "答錯", "face-frown"),
  asset("mascot-eliminated", "mascot-eliminated.webp", "512×512 透明背景", "被淘汰、觀戰中", "ghost"),
  asset("mascot-champion", "mascot-champion.webp", "512×512 透明背景", "最終結算的冠軍畫面", "crown"),
  asset("mascot-drawing", "mascot-drawing.webp", "512×512 透明背景", "你畫我猜的畫家提示", "pencil"),

  // ── 遊戲封面（遊戲大廳 2 欄卡片） ─────────────────────────────────────
  asset("cover-quiz", "cover-quiz.webp", "800×450", "知識大挑戰的封面", "lightbulb"),
  asset("cover-survival", "cover-survival.webp", "800×450", "生存淘汰賽的封面", "heart-crack"),
  asset("cover-drawing", "cover-drawing.webp", "800×450", "你畫我猜的封面", "pen-nib"),
  asset("cover-consensus", "cover-consensus.webp", "800×450", "默契大考驗的封面", "people-arrows"),
  asset("cover-lottery", "cover-lottery.webp", "800×450", "幸運抽獎的封面", "gift"),
  asset("cover-buzzer", "cover-buzzer.webp", "800×450", "團隊搶答王的封面", "bell"),

  // ── 底部導覽列（四格，選中態用亮藍底色不用換圖） ──────────────────────
  asset("nav-home", "nav-home.webp", "256×256 透明背景", "底部導覽：首頁", "house"),
  asset("nav-room", "nav-room.webp", "256×256 透明背景", "底部導覽：房間", "users"),
  asset("nav-bank", "nav-bank.webp", "256×256 透明背景", "底部導覽：題庫", "book"),
  asset("nav-me", "nav-me.webp", "256×256 透明背景", "底部導覽：我的", "user"),

  // ── 隊伍圖示（6 隊，對應 TEAM_PRESETS 的順序） ───────────────────────
  asset("team-yellow", "team-yellow.webp", "256×256 透明背景", "黃隊圖示（設計稿是戴耳機的客服隊）", "headset"),
  asset("team-purple", "team-purple.webp", "256×256 透明背景", "紫隊圖示（設計稿是拿大聲公的行銷隊）", "bullhorn"),
  asset("team-green", "team-green.webp", "256×256 透明背景", "綠隊圖示（設計稿是看程式碼的資訊隊）", "code"),
  asset("team-pink", "team-pink.webp", "256×256 透明背景", "紅隊圖示", "heart"),
  asset("team-blue", "team-blue.webp", "256×256 透明背景", "藍隊圖示", "star"),
  asset("team-orange", "team-orange.webp", "256×256 透明背景", "橘隊圖示", "fire"),

  // ── 玩家頭像（先做 12 個，之後再擴充到 24～40） ───────────────────────
  ...Array.from({ length: 12 }, (_, i) =>
    asset(
      `avatar-${String(i + 1).padStart(2, "0")}`,
      `avatar-${String(i + 1).padStart(2, "0")}.webp`,
      "256×256 透明背景、圓形構圖",
      "玩家頭像（加入房間時可挑、大廳與結果頁都會出現）",
      "user",
    ),
  ),

  // ── 抽獎 ──────────────────────────────────────────────────────────────
  asset("prize-giftbox", "prize-giftbox.webp", "512×512 透明背景", "抽獎卡上的禮盒", "gift"),
  asset("prize-ticket", "prize-ticket.webp", "512×512 透明背景", "兌換券類獎品的預設圖", "ticket"),
  asset("prize-default", "prize-default.webp", "512×512 透明背景", "主持人沒上傳獎品圖時的預設圖", "box-open"),
  asset("lottery-sparkle", "lottery-sparkle.webp", "512×512 透明背景", "得主揭曉時的光芒", "sparkles"),

  // ── 猜拳 ──────────────────────────────────────────────────────────────
  asset("rps-rock", "rps-rock.webp", "256×256 透明背景", "猜拳：石頭", "hand-back-fist"),
  asset("rps-paper", "rps-paper.webp", "256×256 透明背景", "猜拳：布", "hand"),
  asset("rps-scissors", "rps-scissors.webp", "256×256 透明背景", "猜拳：剪刀", "hand-scissors"),

  // ── 結算 ──────────────────────────────────────────────────────────────
  asset("trophy", "trophy.webp", "512×512 透明背景", "關卡結算與最終冠軍的獎盃", "trophy"),
  asset("medal-silver", "medal-silver.webp", "256×256 透明背景", "第二名", "medal"),
  asset("medal-bronze", "medal-bronze.webp", "256×256 透明背景", "第三名", "medal"),

  // ── 空狀態 ────────────────────────────────────────────────────────────
  asset("empty-room", "empty-room.webp", "512×512 透明背景", "房間裡還沒有人", "users-slash"),
  asset("empty-bank", "empty-bank.webp", "512×512 透明背景", "還沒有題庫", "book-open"),
  asset("empty-offline", "empty-offline.webp", "512×512 透明背景", "連線中斷", "plug-circle-xmark"),
];

const BY_KEY = new Map(ART_ASSETS.map((a) => [a.key, a]));

export function art(key: string): ArtAsset | undefined {
  return BY_KEY.get(key);
}

/** 畫面用：這個 key 現在有沒有真的圖可以顯示。沒有就讓元件走替代樣式。 */
export function artSrc(key: string): string | null {
  const found = BY_KEY.get(key);
  return found && found.status === "ready" ? found.path : null;
}

export function artFallbackIcon(key: string): string {
  return BY_KEY.get(key)?.fallbackIcon ?? "shapes";
}

export function pendingAssets(): ArtAsset[] {
  return ART_ASSETS.filter((a) => a.status === "pending");
}

export function readyAssets(): ArtAsset[] {
  return ART_ASSETS.filter((a) => a.status === "ready");
}
