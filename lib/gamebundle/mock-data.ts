// 階段 A 的假資料。**這份只服務「本機試玩」的版面**，真正的房間與場次接上資料庫之後
// 就只剩題庫範例會留下（規劃書 19 階段 A：保留可操作的試玩邏輯，但介面要清楚標示
// 「本機試玩／模擬玩家」）。
//
// 放在 lib/ 而不是元件裡，是因為同一份資料要同時餵給手機、主持台與投影三個畫面——
// 三邊各自捏一份假資料，版面對不起來的時候會分不清是元件錯還是資料錯。

import { DEFAULTS, type GameConfig, type Member, type PlayerState, type Question, type QuestionBank, type Team } from "./types";

export const DEMO_ROOM_CODE = "123456";

export const DEMO_TEAMS: Team[] = [
  { id: "team-1", name: "客服隊", colorId: "yellow", order: 0 },
  { id: "team-2", name: "行銷隊", colorId: "purple", order: 1 },
  { id: "team-3", name: "資訊隊", colorId: "green", order: 2 },
];

const NAMES: [string, string, string | null][] = [
  // 暱稱、頭像 key、隊伍
  ["小妍", "avatar-01", "team-1"],
  ["阿哲", "avatar-02", "team-1"],
  ["琪琪", "avatar-03", "team-1"],
  ["怡君", "avatar-04", "team-2"],
  ["大宇", "avatar-05", "team-2"],
  ["美玲", "avatar-06", "team-2"],
  ["志明", "avatar-07", "team-3"],
  ["阿凱", "avatar-08", "team-3"],
  ["瑞恩", "avatar-09", "team-3"],
];

export const DEMO_MEMBERS: Member[] = [
  {
    id: "member-host",
    nickname: "主持人",
    avatarId: "avatar-10",
    role: "host",
    teamId: null,
    competing: false,
    ready: true,
    connection: "online",
  },
  ...NAMES.map(([nickname, avatarId, teamId], index) => ({
    id: `member-${index + 1}`,
    nickname,
    avatarId,
    role: "player" as const,
    teamId,
    competing: true,
    ready: index % 4 !== 3,
    connection: (index === 7 ? "offline" : "online") as "online" | "offline",
  })),
];

export const DEMO_CONFIG: GameConfig = {
  gameId: "quiz",
  questionCount: DEFAULTS.questionCount,
  durationSeconds: DEFAULTS.durationSeconds,
  lives: 2,
  speedBonus: true,
  shuffleQuestions: false,
  shuffleOptions: false,
  revealEachRound: true,
  tieBreak: "rps",
  teamScoring: "legacy",
};

/** 設計稿上出現過的那幾題，順序照稿：答題頁是富士山、投影是玉山、結果頁是長頸鹿。 */
export const DEMO_QUESTIONS: Question[] = [
  {
    id: "q001",
    type: "single",
    prompt: "下列哪個國家以富士山聞名？",
    options: [
      { id: "a", text: "日本" },
      { id: "b", text: "韓國" },
      { id: "c", text: "泰國" },
      { id: "d", text: "越南" },
    ],
    correctOptionIds: ["a"],
    explanation: "富士山是日本的最高峰，也是日本的象徵之一。",
    durationSeconds: 20,
    points: 1000,
    tags: ["地理"],
  },
  {
    id: "q002",
    type: "single",
    prompt: "台灣最高的山是哪一座？",
    options: [
      { id: "a", text: "玉山" },
      { id: "b", text: "雪山" },
      { id: "c", text: "阿里山" },
      { id: "d", text: "合歡山" },
    ],
    correctOptionIds: ["a"],
    explanation: "玉山主峰海拔 3,952 公尺，是台灣最高峰。",
    durationSeconds: 20,
    points: 1000,
    tags: ["台灣", "地理"],
  },
  {
    id: "q003",
    type: "single",
    prompt: "世界上脖子最長的動物是？",
    options: [
      { id: "a", text: "長頸鹿" },
      { id: "b", text: "駱駝" },
      { id: "c", text: "鴕鳥" },
      { id: "d", text: "天鵝" },
    ],
    correctOptionIds: ["a"],
    explanation: "長頸鹿的脖子可以長到 2 公尺以上。",
    durationSeconds: 20,
    points: 1000,
    tags: ["動物"],
  },
];

/** 題庫編輯頁（設計稿 05）用的範例題庫。 */
export const DEMO_BANKS: QuestionBank[] = [
  {
    id: "bank-warmup",
    name: "聚餐暖場題庫",
    description: "開場前先玩幾題，炒熱氣氛用。",
    category: "聚餐趣味",
    visibility: "private",
    schemaVersion: 1,
    questions: [
      {
        id: "w001",
        type: "single",
        prompt: "聚餐最適合玩哪種遊戲？",
        options: [
          { id: "a", text: "桌遊" },
          { id: "b", text: "唱歌" },
          { id: "c", text: "團體問答" },
          { id: "d", text: "猜拳" },
        ],
        correctOptionIds: ["c"],
        durationSeconds: 20,
        points: 1000,
      },
      {
        id: "w002",
        type: "single",
        prompt: "大家覺得聚餐最重要的是？",
        options: [
          { id: "a", text: "餐點好吃" },
          { id: "b", text: "氣氛熱鬧" },
          { id: "c", text: "交通方便" },
          { id: "d", text: "價格便宜" },
        ],
        correctOptionIds: ["b"],
        durationSeconds: 20,
        points: 1000,
      },
      {
        id: "w003",
        type: "single",
        prompt: "聚餐時你最期待的環節是？",
        options: [
          { id: "a", text: "抽獎" },
          { id: "b", text: "致詞" },
          { id: "c", text: "拍合照" },
          { id: "d", text: "散場" },
        ],
        correctOptionIds: ["a"],
        durationSeconds: 20,
        points: 1000,
      },
    ],
  },
  {
    id: "bank-taiwan",
    name: "台灣知識大考驗",
    description: "地理、歷史、小吃都有。",
    category: "台灣知識",
    visibility: "private",
    schemaVersion: 1,
    questions: DEMO_QUESTIONS,
  },
];

/** 答題中的畫面狀態（設計稿 06）：第 3 題、剩 18 秒、12 人裡 8 人已作答。 */
export const DEMO_PLAY = {
  roundIndex: 3,
  totalRounds: 10,
  remainingSeconds: 18,
  answered: 8,
  eligible: 12,
  aliveInTeam: { alive: 5, total: 6 },
  teamScores: [
    { teamId: "team-1", name: "藍隊", colorId: "blue", score: 2380 },
    { teamId: "team-2", name: "紅隊", colorId: "pink", score: 2120 },
    { teamId: "team-3", name: "綠隊", colorId: "green", score: 1980 },
  ],
  /** 已經公布過的前幾題，給進度點用（true = 答對） */
  history: [true, true, true, true, true, true, true, true, false, false, false, false],
};

/** 關卡結算（設計稿 07）。 */
export const DEMO_RESULT = {
  roundIndex: 3,
  question: DEMO_QUESTIONS[2],
  correctPlayers: [
    { memberId: "member-8", nickname: "阿凱", avatarId: "avatar-08" },
    { memberId: "member-2", nickname: "小兔", avatarId: "avatar-02" },
    { memberId: "member-3", nickname: "波波", avatarId: "avatar-03" },
    { memberId: "member-4", nickname: "喵喵", avatarId: "avatar-04" },
  ],
  wrongPlayers: [
    { memberId: "member-5", nickname: "大熊", avatarId: "avatar-05" },
    { memberId: "member-6", nickname: "企鵝", avatarId: "avatar-06" },
  ],
  prize: { id: "prize-drink", name: "飲料兌換券", quantityTotal: 5, quantityRemaining: 4 },
  winner: { memberId: "member-2", nickname: "小兔", avatarId: "avatar-02" },
  teamVs: [
    { teamId: "team-1", name: "藍隊", colorId: "blue", score: 12 },
    { teamId: "team-2", name: "紅隊", colorId: "pink", score: 8 },
  ],
};

/** 投影畫面（設計稿 08）。 */
export const DEMO_DISPLAY = {
  eventName: "2026 部門聚餐大對抗",
  roundIndex: 5,
  totalRounds: 10,
  sessionRound: 2,
  remainingSeconds: 30,
  question: DEMO_QUESTIONS[1],
  answered: 9,
  eligible: 12,
  gameName: "知識大挑戰",
  teams: [
    { teamId: "team-1", name: "閃電隊", colorId: "yellow", score: 1250, alive: 6, total: 6 },
    { teamId: "team-2", name: "智慧隊", colorId: "purple", score: 980, alive: 5, total: 6 },
    { teamId: "team-3", name: "歡樂隊", colorId: "green", score: 1080, alive: 6, total: 6 },
  ],
};

export const DEMO_PLAYER_STATES: PlayerState[] = NAMES.map(([nickname, avatarId, teamId], index) => ({
  memberId: `member-${index + 1}`,
  nickname,
  avatarId,
  teamId,
  lives: index === 4 ? 0 : 2,
  score: 1200 - index * 90,
  streak: index % 3,
  eliminatedAtRound: index === 4 ? 2 : null,
}));
