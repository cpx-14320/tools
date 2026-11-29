// 小遊戲目錄（規劃書第 7 章）。遊戲大廳、遊戲介紹頁、主持台的「目前遊戲」都讀這一份，
// 不要在畫面裡各自寫一份名稱與建議人數。
//
// `status` 很重要：**畫面上一定要誠實標出哪些還沒做**。設計稿上六張封面排在一起，
// 不標的話主持人會在聚餐現場才發現點了沒反應。

import type { GameId } from "./types";

export type GameStatus =
  /** 這一期要做、可以玩 */
  | "ready"
  /** 畫面做好了但引擎還沒接（階段 A 就是全部這個狀態） */
  | "preview"
  /** 還沒做，卡片要顯示「即將推出」且不能選 */
  | "planned";

export interface GameMeta {
  id: GameId;
  name: string;
  /** 遊戲大廳卡片上的一句話 */
  tagline: string;
  /** 介紹頁的規則說明，一行一條 */
  rules: string[];
  minPlayers: number;
  maxPlayers: number;
  /** 支援哪些模式 */
  modes: ("solo" | "team")[];
  /** 分類膠囊（設計稿 04：全部／問答／團隊／派對） */
  category: "quiz" | "team" | "party";
  /** 要不要題庫 */
  needsBank: boolean;
  /** 封面圖的 art key（見 art-assets.ts） */
  coverKey: string;
  status: GameStatus;
  /** 規劃書的優先級 */
  priority: "P0" | "P1" | "P2";
}

export const GAME_CATEGORIES = [
  { id: "all", name: "全部" },
  { id: "quiz", name: "問答" },
  { id: "team", name: "團隊" },
  { id: "party", name: "派對" },
] as const;

export const GAMES: GameMeta[] = [
  {
    id: "quiz",
    name: "知識大挑戰",
    tagline: "趣味問答大挑戰，比知識也比反應",
    rules: [
      "每題四選一，時間內選出你的答案",
      "答對得分，開啟速度加成時越早交分數越高",
      "可以個人賽，也可以分隊累積團隊分數",
    ],
    minPlayers: 2,
    maxPlayers: 100,
    modes: ["solo", "team"],
    category: "quiz",
    needsBank: true,
    coverKey: "cover-quiz",
    status: "preview",
    priority: "P0",
  },
  {
    id: "survival",
    name: "生存淘汰賽",
    tagline: "答錯扣一條命，撐到最後的人獲勝",
    rules: [
      "每人有 1～5 條命，答錯或超時扣一條",
      "生命歸零就淘汰，淘汰後可以觀戰",
      "團體賽裡整隊都被淘汰就出局，只剩一隊時結算",
      "若全員都答錯，這一題不扣命",
    ],
    minPlayers: 3,
    maxPlayers: 100,
    modes: ["solo", "team"],
    category: "team",
    needsBank: true,
    coverKey: "cover-survival",
    status: "preview",
    priority: "P0",
  },
  {
    id: "drawing",
    name: "你畫我猜",
    tagline: "一個人畫，其他人猜",
    rules: [
      "輪到的畫家才看得到題目，畫家不能猜自己這一題",
      "其他人看著同步的畫布選答案",
      "猜對得分，畫家每有一人猜對也得分（有上限）",
    ],
    minPlayers: 3,
    maxPlayers: 20,
    modes: ["solo", "team"],
    category: "party",
    needsBank: true,
    coverKey: "cover-drawing",
    status: "planned",
    priority: "P0",
  },
  {
    id: "consensus",
    name: "默契大考驗",
    tagline: "沒有正確答案，跟大家想得一樣就得分",
    rules: ["匿名投票，所有人投完才公布票數", "票數最多的選項就是多數派，選中的人得分", "並列最多票時，並列的選項都算"],
    minPlayers: 3,
    maxPlayers: 100,
    modes: ["solo", "team"],
    category: "party",
    needsBank: true,
    coverKey: "cover-consensus",
    status: "preview",
    priority: "P0",
  },
  {
    id: "lottery",
    name: "幸運抽獎",
    tagline: "每關或整場結束時抽出幸運得主",
    rules: ["可以每關抽、指定關抽，或整場結束抽", "資格可選答對者、最高分、最後存活者等", "同一次抽獎不會抽到同一個人兩次"],
    minPlayers: 2,
    maxPlayers: 100,
    modes: ["solo", "team"],
    category: "party",
    needsBank: false,
    coverKey: "cover-lottery",
    status: "preview",
    priority: "P0",
  },
  {
    id: "buzzer",
    name: "團隊搶答王",
    tagline: "搶到答題權的人才能作答",
    rules: ["伺服器依收到順序決定誰搶到", "答錯會開放給下一位", "速度玩法會受網路延遲影響，現場要先講清楚"],
    minPlayers: 2,
    maxPlayers: 20,
    modes: ["solo", "team"],
    category: "quiz",
    needsBank: true,
    coverKey: "cover-buzzer",
    status: "planned",
    priority: "P1",
  },
];

export function findGame(id: GameId): GameMeta | undefined {
  return GAMES.find((g) => g.id === id);
}

export function gamesInCategory(category: string): GameMeta[] {
  return category === "all" ? GAMES : GAMES.filter((g) => g.category === category);
}

/** 這款遊戲在這個人數、這個模式下能不能選。能選不代表引擎做好了，status 要另外看。 */
export function gameFitsRoom(game: GameMeta, playerCount: number, mode: "solo" | "team"): string | null {
  if (!game.modes.includes(mode)) return `${game.name}不支援${mode === "team" ? "團體賽" : "個人賽"}`;
  if (playerCount < game.minPlayers) return `${game.name}至少要 ${game.minPlayers} 人`;
  if (playerCount > game.maxPlayers) return `${game.name}最多 ${game.maxPlayers} 人`;
  return null;
}

export const GAME_STATUS_LABELS: Record<GameStatus, string> = {
  ready: "可以玩",
  preview: "版面試玩",
  planned: "即將推出",
};
