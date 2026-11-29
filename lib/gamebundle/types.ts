// 聚會遊戲室的共用型別與常數。**這份檔案不碰 mongodb、不碰任何金鑰**，client component
// 與測試腳本都可以直接 import（規則見 docs/README.md 第 3 條）。
//
// 命名跟規劃書第 16 章的邏輯模型對齊，但不是一張表一個型別：Mongo 把「永遠一起讀」的
// 東西內嵌在同一份文件裡（房間內嵌成員與隊伍、回合內嵌答案），所以這裡也這樣定義。

/** 房間狀態（規劃書 4.1）。房間關閉不刪歷史紀錄。 */
export type RoomStatus = "LOBBY" | "IN_GAME" | "CLOSED";

/** 場次狀態 */
export type SessionStatus = "DRAFT" | "READY" | "RUNNING" | "FINISHED" | "CANCELLED";

/** 回合階段。REWARD_PENDING 是「這關要抽獎或要加賽，沒處理完不能進下一關」。 */
export type RoundPhase = "PREPARE" | "OPEN" | "PAUSED" | "LOCKED" | "REVEALED" | "REWARD_PENDING" | "COMPLETE";

/** 角色。跟連線狀態、參賽狀態是三個獨立維度，不要混成一個 enum（規劃書 4.1）。 */
export type MemberRole = "host" | "cohost" | "player" | "spectator" | "display";
export type ConnectionState = "online" | "offline";
export type Participation = "ready" | "active" | "eliminated";
export type AnswerState = "unanswered" | "submitted" | "correct" | "wrong" | "timeout";

/** 比賽模式 */
export type RoomMode = "solo" | "team";

/** 小遊戲 ID。P0 只做前四款＋抽獎，其餘先留型別、畫面上標「即將推出」。 */
export type GameId =
  | "quiz"
  | "survival"
  | "drawing"
  | "consensus"
  | "lottery"
  | "buzzer"
  | "image_guess"
  | "wheel"
  | "team_consensus";

/** 題型。P0 單選／是非／投票／繪圖，多選與文字是 P1。 */
export type QuestionType = "single" | "boolean" | "vote" | "drawing";

export interface QuestionOption {
  /** 穩定的選項 ID，**比對正解一律用這個不用索引**——選項順序可以隨機打亂 */
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options: QuestionOption[];
  /** 投票題沒有正解，陣列是空的 */
  correctOptionIds: string[];
  /** 自由輸入模式用的可接受別名（P1） */
  aliases?: string[];
  explanation?: string;
  durationSeconds: number;
  points: number;
  mediaPath?: string;
  tags?: string[];
  enabled?: boolean;
}

export interface QuestionBank {
  id: string;
  name: string;
  description?: string;
  category: string;
  /** 擁有者。訪客的本機草稿沒有 ownerId */
  ownerId?: string;
  visibility: "private" | "link" | "public";
  schemaVersion: number;
  questions: Question[];
  updatedAt?: string;
}

export interface Member {
  id: string;
  nickname: string;
  avatarId: string;
  role: MemberRole;
  teamId: string | null;
  /** 主持人要不要參賽（規劃書 3）。純主持人不占名額、不計分 */
  competing: boolean;
  ready: boolean;
  connection: ConnectionState;
  /** 現場沒有手機、由主持人代答的玩家 */
  manual?: boolean;
  /** 已登入的玩家會帶，訪客沒有 */
  userId?: string;
}

export interface Team {
  id: string;
  name: string;
  colorId: string;
  iconId?: string;
  captainMemberId?: string;
  order: number;
}

export interface GameConfig {
  gameId: GameId;
  /** 題數。不能超過可用題數，除非允許重複 */
  questionCount: number;
  /** 每題秒數，可被單題覆寫 */
  durationSeconds: number;
  /** 生存賽的生命值，一般積分賽是 0（不扣命） */
  lives: number;
  /** 速度加成 */
  speedBonus: boolean;
  /** 題目順序隨機 */
  shuffleQuestions: boolean;
  /** 選項順序隨機 */
  shuffleOptions: boolean;
  /** 每題結束就公布，或全部跑完才公布 */
  revealEachRound: boolean;
  /** 同分決勝方式 */
  tieBreak: "share" | "rps";
  /** 團體賽的比較方式：原型相容（先比存活再比總分）或比例制 */
  teamScoring: "legacy" | "ratio";
}

export interface RoomSettings {
  name: string;
  mode: RoomMode;
  capacity: number;
  password?: string;
  /** 主持人要不要參賽，建房時選、開局後鎖定 */
  hostCompetes: boolean;
  /** 比賽中可不可以加入 */
  joinLocked: boolean;
}

/** 一個玩家在某一回合的作答 */
export interface Answer {
  memberId: string;
  optionIds: string[];
  /** 伺服器收件時間（epoch ms），**不採信客戶端自報時間** */
  submittedAt: number;
  state: AnswerState;
  points: number;
  /** 主持人代答時記下是誰代的 */
  submittedBy?: string;
}

/** 場次裡每個玩家的即時狀態 */
export interface PlayerState {
  memberId: string;
  nickname: string;
  avatarId: string;
  teamId: string | null;
  lives: number;
  score: number;
  streak: number;
  eliminatedAtRound: number | null;
}

export interface TeamState {
  teamId: string;
  name: string;
  colorId: string;
  /** 開局時的參賽人數。**比例制的分母固定用這個**，不因淘汰或斷線縮減 */
  initialMembers: number;
  alive: number;
  score: number;
}

/** 隊伍的預設 id 與名稱，順序就是新增隊伍時的配色順序。色碼在
 *  components/gamebundle/theme.ts 的 teamColorHex，用這裡的 id 當 key 對接
 *  （lib 不 import components，所以是兩份、靠測試鎖住一致性）。 */
export const TEAM_PRESETS = [
  { colorId: "yellow", name: "黃隊" },
  { colorId: "purple", name: "紫隊" },
  { colorId: "green", name: "綠隊" },
  { colorId: "pink", name: "紅隊" },
  { colorId: "blue", name: "藍隊" },
  { colorId: "orange", name: "橘隊" },
] as const;

// ── 不能寫死在畫面裡的數字 ─────────────────────────────────────────────
// 測試腳本一律從這裡讀，不要在測試裡抄一份數字（docs/README.md：調一個常數卻紅了七條
// 測試，那種失敗沒有資訊量）。

export const LIMITS = {
  /** 房間代碼固定 6 位數字（設計稿裡的 A7F9K3 是示意，不採用） */
  roomCodeLength: 6,
  /** 房間人數：2～100。規劃書寫 2–30、50 列 P1，這裡依實際需求放寬到 100，
   *  但超過 30 人時畫面要提示「超過 30 人尚未實測」 */
  minCapacity: 2,
  maxCapacity: 100,
  /** 超過這個人數就提示還沒實測過 */
  testedCapacity: 30,
  minTeams: 2,
  maxTeams: 6,
  /** 房間密碼：4～6 位數字（依設計稿），選填 */
  passwordMinLength: 4,
  passwordMaxLength: 6,
  nicknameMinLength: 1,
  nicknameMaxLength: 24,
  roomNameMinLength: 1,
  roomNameMaxLength: 40,
  minDurationSeconds: 5,
  maxDurationSeconds: 120,
  minQuestionCount: 1,
  maxQuestionCount: 50,
  minLives: 1,
  maxLives: 5,
  minOptions: 2,
  maxOptions: 6,
  /** 開始前的 3-2-1 */
  startCountdownSeconds: 3,
  /** 猜拳最多重賽幾次，到上限由主持人決定再賽或並列 */
  maxTieRounds: 10,
} as const;

export const DEFAULTS = {
  roomName: "週五聚餐大挑戰",
  capacity: 8,
  mode: "solo" as RoomMode,
  hostCompetes: false,
  questionCount: 10,
  durationSeconds: 20,
  lives: 1,
  /** 答對基礎分 */
  correctPoints: 1000,
  /** 開啟速度加成時：500 + 最多 500 的速度分 */
  speedBase: 500,
  speedBonusMax: 500,
  /** 你畫我猜：每位猜對者給畫家的分，上限 1000 */
  drawerPointsPerCorrect: 100,
  drawerPointsMax: 1000,
  /** 默契大考驗：多數派固定分 */
  consensusPoints: 500,
} as const;
