"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { DEFAULT_POOL, type RewardPool, type WinnerRecord } from "@/lib/gamebundle/rewards";
import { defaultConfig } from "@/lib/gamebundle/game-config";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { createProgress, parseProgress, setPhase, settleRound, type SessionProgress } from "@/lib/gamebundle/session-flow";
import { settleAnswers, type RoundAnswers } from "@/lib/gamebundle/answers";
import { applyLives } from "@/lib/gamebundle/scoring";
import { createTeam, eligibleMembers, generateRoomCode, suggestUniqueNickname } from "@/lib/gamebundle/room";
import { randomNickname } from "@/lib/gamebundle/nicknames";
import { DEFAULTS, type GameConfig, type GameId, type Member, type RoomMode, type Team } from "@/lib/gamebundle/types";
import type { HostContext } from "@/lib/gamebundle/hosts";

/**
 * 一個房間的全部狀態，存在這台裝置的 localStorage。
 *
 * **這是階段 A 的替代品，不是最終架構。** 真正的房間要存在伺服器（規劃書 15：
 * 正式多人功能不得以 LocalStorage 充當跨網路伺服器），這裡這樣做只為了三件事：
 *
 * 1. 讓整條流程**真的跑得起來**——建房 → 加入 → 分隊 → 開局 → 作答 → 結算 → 抽獎，
 *    每一步會互相影響，不是各頁各自寫死的假資料。
 * 2. 先把「**重新整理要接得回去**」做對。主持人的手機當掉、不小心關掉分頁，回來還在
 *    同一題——這是現場最常發生的事。
 * 3. **同一個瀏覽器的多個分頁可以當成多個人**，所以加入、分隊、作答這些要很多人才看得
 *    出對不對的事，一台電腦就測得了（細節見下面「兩層儲存」）。
 *
 * 等接上伺服器，session-flow.ts、answers.ts、teams.ts 那些純函式原封不動搬過去，
 * 只是讀寫從 localStorage 換成 Mongo。
 *
 * ## 兩層儲存
 *
 * | 存哪裡 | 放什麼 | 為什麼 |
 * | --- | --- | --- |
 * | `localStorage` | 房間本身（成員、隊伍、設定、進度） | 整個瀏覽器共用一份，所以 A 分頁加入的人，B 分頁的大廳看得到 |
 * | `sessionStorage` | **這個分頁是誰**（席位 id） | 一個分頁一個人。否則 B 分頁加入新玩家時，A 分頁的主持人也會跟著變成那個玩家 |
 *
 * 跨分頁更新靠 `storage` 事件：別的分頁寫了同一個房間，這裡重讀一次再通知元件，
 * 大廳的玩家列表就會自己長出來（階段 B 換成 WebSocket／SSE 推播，元件不用改）。
 *
 * 實作用 `useSyncExternalStore` 而不是 useState＋useEffect：**localStorage 是外部狀態**，
 * 用 effect 去同步會在第一次算繪後多一次串聯更新（eslint 的 react-hooks/set-state-in-effect
 * 會擋），而且同一頁開兩個元件時兩份狀態會各走各的。這個 hook 天生就處理
 * 「伺服器快照 vs 客戶端快照」的 hydration 差異。
 */

/** 房間本身（會寫進 localStorage，同一個瀏覽器的所有分頁共用）。 */
export interface SharedRoomState {
  code: string;
  name: string;
  /** 個人賽還是團體賽。團體賽才需要分組管理 */
  mode: RoomMode;
  /** 房間人數上限（建房時選的） */
  capacity: number;
  /** 房間密碼。沒設就是 null，設了加入時要輸入對的才進得來 */
  password: string | null;
  /** 主持人要不要參賽（建房時選的） */
  hostCompetes: boolean;
  members: Member[];
  teams: Team[];
  hostCtx: HostContext;
  config: GameConfig;
  pool: RewardPool;
  winners: WinnerRecord[];
  bankId: string;
  /** 每個人還剩幾條命（生存淘汰賽用）。開局時依設定發，0 就是淘汰 */
  lives: Record<string, number>;
  progress: SessionProgress | null;
  /** 這一題誰按了什麼（換題時清空）。答對名單、作答進度、票數都從它算 */
  answers: RoundAnswers;
  /** 建立時間。**0 代表這個房號還沒有房間**（大廳會顯示「找不到房間」而不是空畫面） */
  createdAt: number;
}

export interface RoomState extends SharedRoomState {
  /** 這個**分頁**是誰（席位 id）。存在 sessionStorage，不寫進房間 */
  meId: string;
}

const ROOM_PREFIX = "gamebundle:room:v2:";
const ME_PREFIX = "gamebundle:me:";
const LAST_ROOM_KEY = "gamebundle:last-room";

/** 還沒建立的空房間。**不放任何假玩家**——人數、分隊、分數要測的就是真的有人加入之後的樣子。 */
function blankRoom(code: string): SharedRoomState {
  return {
    code,
    name: DEFAULTS.roomName,
    mode: DEFAULTS.mode,
    capacity: DEFAULTS.capacity,
    password: null,
    hostCompetes: DEFAULTS.hostCompetes,
    members: [],
    teams: [],
    hostCtx: { ownerMemberId: "", cohostMemberIds: [] },
    config: defaultConfig("quiz"),
    pool: { roomCode: code, ...DEFAULT_POOL, prizes: [] },
    winners: [],
    bankId: DEMO_BANKS[0].id,
    lives: {},
    progress: null,
    answers: {},
    createdAt: 0,
  };
}

function readShared(code: string): SharedRoomState {
  try {
    const raw = window.localStorage.getItem(ROOM_PREFIX + code);
    if (!raw) return blankRoom(code);
    const parsed = JSON.parse(raw) as Partial<SharedRoomState>;
    return {
      ...blankRoom(code),
      ...parsed,
      code,
      // progress 另外驗一次：半截資料會讓主持台整頁壞掉，寧可當作還沒開局
      progress: parsed.progress ? parseProgress(parsed.progress) : null,
    };
  } catch {
    return blankRoom(code);
  }
}

function readMe(code: string): string {
  try {
    return window.sessionStorage.getItem(ME_PREFIX + code) ?? "";
  } catch {
    return "";
  }
}

/** 這個分頁沒有身分時（直接貼網址進來、剛重開瀏覽器）就先當房主，不然什麼都按不了。 */
function compose(shared: SharedRoomState, meId: string): RoomState {
  const known = meId && shared.members.some((m) => m.id === meId);
  return { ...shared, meId: known ? meId : shared.hostCtx.ownerMemberId };
}

// ── 模組層的小 store ─────────────────────────────────────────────────────
// 一個房號一份，同一頁的多個元件共用同一個物件參考（useSyncExternalStore 要求
// getSnapshot 回傳穩定的值，每次 new 一個物件會無限重繪）。

interface Entry {
  state: RoomState;
  listeners: Set<() => void>;
}

const entries = new Map<string, Entry>();
const serverSeeds = new Map<string, RoomState>();
let watchingStorage = false;

/** 別的分頁改了同一個房間就重讀。階段 B 換成伺服器推播，這個函式會整支被取代。 */
function watchStorage() {
  if (watchingStorage || typeof window === "undefined") return;
  watchingStorage = true;
  window.addEventListener("storage", (event) => {
    if (!event.key || !event.key.startsWith(ROOM_PREFIX)) return;
    const code = event.key.slice(ROOM_PREFIX.length);
    const entry = entries.get(code);
    if (!entry) return;
    entry.state = compose(readShared(code), readMe(code));
    for (const listener of entry.listeners) listener();
  });
}

function entryFor(code: string): Entry {
  let entry = entries.get(code);
  if (!entry) {
    entry = { state: compose(readShared(code), readMe(code)), listeners: new Set() };
    entries.set(code, entry);
    watchStorage();
  }
  return entry;
}

/** SSR 與 hydration 當下用的快照。必須每次回同一個物件，所以另外快取一份種子。 */
function serverSeed(code: string): RoomState {
  let seed = serverSeeds.get(code);
  if (!seed) {
    seed = compose(blankRoom(code), "");
    serverSeeds.set(code, seed);
  }
  return seed;
}

function notify(entry: Entry) {
  for (const listener of entry.listeners) listener();
}

function writeShared(code: string, next: SharedRoomState) {
  const entry = entryFor(code);
  entry.state = compose(next, entry.state.meId);
  try {
    window.localStorage.setItem(ROOM_PREFIX + code, JSON.stringify(next));
    window.localStorage.setItem(LAST_ROOM_KEY, code);
  } catch {
    // 無痕模式、容量滿了都會丟例外。存不起來不該讓遊戲中斷——下一次異動再試一次。
  }
  notify(entry);
}

/** 這個分頁換成另一個人（本機試玩專用；接上伺服器後身分由席位權杖決定）。 */
export function setMe(code: string, memberId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(ME_PREFIX + code, memberId);
  } catch {
    // 存不起來就只在這次算繪生效，不影響房間本身
  }
  const entry = entryFor(code);
  entry.state = { ...entry.state, meId: memberId };
  notify(entry);
}

interface RoomStore {
  state: RoomState;
  update: (patch: Partial<SharedRoomState> | ((prev: RoomState) => Partial<SharedRoomState>)) => void;
  /** 這個分頁換成另一個人 */
  becomeMember: (memberId: string) => void;
  /** 整個房間重來（主持台的「重設這一場」） */
  reset: () => void;
  /** 還在用 SSR 快照（也就是還沒讀到 localStorage）時是 true */
  hydrating: boolean;
}

const Ctx = createContext<string | null>(null);

export function RoomStoreProvider({ code, children }: { code: string; children: ReactNode }) {
  return <Ctx.Provider value={code}>{children}</Ctx.Provider>;
}

export function useRoom(): RoomStore {
  const code = useContext(Ctx);
  if (!code) throw new Error("useRoom 要放在 <RoomStoreProvider> 底下");

  const subscribe = useCallback(
    (onChange: () => void) => {
      const entry = entryFor(code);
      entry.listeners.add(onChange);
      return () => entry.listeners.delete(onChange);
    },
    [code],
  );

  const state = useSyncExternalStore(
    subscribe,
    () => entryFor(code).state,
    () => serverSeed(code),
  );

  const hydrating = useSyncExternalStore(
    subscribe,
    () => false,
    () => true,
  );

  const update = useCallback<RoomStore["update"]>(
    (patch) => {
      const prev = entryFor(code).state;
      const { meId, ...shared } = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
      void meId;
      writeShared(code, shared);
    },
    [code],
  );

  const becomeMember = useCallback((memberId: string) => setMe(code, memberId), [code]);

  const reset = useCallback(() => {
    const prev = entryFor(code).state;
    // 房間本身留著（成員、隊伍、設定），只把這一場的進度丟掉——
    // 「重設這一場」不該讓現場十幾個人全部重新加入。
    writeShared(code, { ...prev, progress: null, answers: {}, lives: {}, winners: [] });
  }, [code]);

  return useMemo(() => ({ state, update, becomeMember, reset, hydrating }), [state, update, becomeMember, reset, hydrating]);
}

// ── 房間的生命週期（在事件處理裡呼叫，不用 effect） ──────────────────────

/** 這個房號在這台裝置上有房間嗎。加入之前要先問，不然會加入一個不存在的房間。 */
export function roomExists(code: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ROOM_PREFIX + code) !== null;
  } catch {
    return false;
  }
}

/** 這台裝置最後一個碰過的房號（「換遊戲」「套用這個遊戲」要回哪個房間）。 */
export function lastRoomCode(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LAST_ROOM_KEY);
  } catch {
    return null;
  }
}

function newMemberId(): string {
  return `m-${Date.now().toString(36)}-${Math.floor(Math.random() * 1296).toString(36)}`;
}

/** 從既有房號裡挑一個沒被用掉的 6 位數字。 */
function freeRoomCode(): string {
  for (let i = 0; i < 50; i += 1) {
    const code = generateRoomCode();
    if (!roomExists(code)) return code;
  }
  return generateRoomCode();
}

export interface CreateRoomInput {
  name: string;
  mode: RoomMode;
  capacity: number;
  password: string | null;
  hostCompetes: boolean;
  hostNickname: string;
  hostAvatarId: string;
  /** 本機試玩：先放幾位「代答玩家」進去（現場沒帶手機、由主持人代答的那種） */
  practicePlayers?: number;
}

/**
 * 建立房間。**只有房主一個人**——其他人要自己加入（或由主持人加代答玩家）。
 *
 * 階段 A 沒有伺服器，所以建房就是在這台裝置的 localStorage 開一份新的房間狀態，
 * 房號在這台裝置上保證不重複；階段 B 換成 `POST /api/gamebundle/rooms`，
 * 由伺服器產生房號並用 unique index 保證全站唯一。
 */
export function createRoom(input: CreateRoomInput): string {
  const code = freeRoomCode();
  if (typeof window === "undefined") return code;

  const hostId = newMemberId();
  const host: Member = {
    id: hostId,
    nickname: input.hostNickname.trim() || "主持人",
    avatarId: input.hostAvatarId,
    role: "host",
    teamId: null,
    competing: input.hostCompetes,
    ready: true,
    connection: "online",
  };

  const base = blankRoom(code);
  // 題數不能超過題庫有幾題（開局檢查會擋）。範例題庫只有三題，所以新房間預設三題——
  // 建完房馬上就能開局，要加題再去設定頁調。
  const bank = DEMO_BANKS.find((b) => b.id === base.bankId) ?? DEMO_BANKS[0];
  const config = { ...base.config, questionCount: Math.min(base.config.questionCount, bank.questions.length) };
  // 團體賽先開兩隊空的（至少要兩支非空隊伍才能開局），隊名與隊色之後在分組頁改
  const teams = input.mode === "team" ? [createTeam(0), createTeam(1)] : [];
  const practice = Array.from({ length: input.practicePlayers ?? 0 }, (_, i) => practiceMember(i, [host.nickname]));

  writeShared(code, {
    ...base,
    name: input.name,
    mode: input.mode,
    capacity: input.capacity,
    password: input.password,
    hostCompetes: input.hostCompetes,
    members: [host, ...practice],
    teams,
    config,
    hostCtx: { ownerMemberId: hostId, cohostMemberIds: [] },
    createdAt: Date.now(),
  });
  setMe(code, hostId);
  return code;
}

function practiceMember(index: number, taken: string[]): Member {
  return {
    id: newMemberId(),
    nickname: suggestUniqueNickname(randomNickname(), taken),
    avatarId: `avatar-${String((index % 12) + 1).padStart(2, "0")}`,
    role: "player",
    teamId: null,
    competing: true,
    ready: true,
    connection: "online",
    // 現場沒有手機、由主持人代答的玩家。本機試玩加進來的人也算這種
    manual: true,
  };
}

export interface JoinResult {
  memberId: string | null;
  error: string | null;
}

/**
 * 以玩家身分加入房間（設計稿 P03）。**這個分頁就變成那個人**。
 *
 * 擋三件現場真的會發生的事：房號不存在、房間滿了、密碼不對。
 * 同名不擋——現場兩個「小明」是常態，自動加後綴（suggestUniqueNickname）。
 *
 * 階段 B 換成 `POST /api/gamebundle/rooms/:code/join`——伺服器發席位 id 與短期 token，
 * 重連時認那個 token 回到原席位（規劃書 5.1）。
 */
export function joinRoom(code: string, who: { nickname: string; avatarId: string; password?: string }): JoinResult {
  if (typeof window === "undefined") return { memberId: null, error: "瀏覽器還沒準備好" };
  if (!roomExists(code)) {
    return { memberId: null, error: "找不到這個房間。本機試玩只能加入同一個瀏覽器上建立的房間" };
  }

  const prev = readShared(code);
  if (prev.password && who.password !== prev.password) {
    return { memberId: null, error: who.password ? "房間密碼不對" : "這個房間要密碼才能加入" };
  }
  if (eligibleMembers(prev.members).length >= prev.capacity) {
    return { memberId: null, error: `房間已經滿了（上限 ${prev.capacity} 人）` };
  }

  const member: Member = {
    id: newMemberId(),
    nickname: suggestUniqueNickname(
      who.nickname,
      prev.members.map((m) => m.nickname),
    ),
    avatarId: who.avatarId,
    role: "player",
    teamId: null,
    competing: true,
    ready: true,
    connection: "online",
  };

  writeShared(code, { ...prev, members: [...prev.members, member] });
  setMe(code, member.id);
  return { memberId: member.id, error: null };
}

/** 主持人加一位代答玩家（本機試玩要湊人數、現場有人沒帶手機都用這個）。 */
export function addPracticePlayer(code: string): JoinResult {
  if (typeof window === "undefined") return { memberId: null, error: null };
  const prev = readShared(code);
  if (eligibleMembers(prev.members).length >= prev.capacity) {
    return { memberId: null, error: `房間已經滿了（上限 ${prev.capacity} 人）` };
  }
  const member = practiceMember(
    prev.members.length,
    prev.members.map((m) => m.nickname),
  );
  writeShared(code, { ...prev, members: [...prev.members, member] });
  return { memberId: member.id, error: null };
}

/**
 * 把人移出房間。**隊伍留著、生命值與那個人的答案一起清掉**——
 * 不然分母會多一個不在場的人，「已作答 9/12」永遠不會滿。
 *
 * 房主不能被移除（否則沒人能主持）。
 */
export function removeMember(code: string, memberId: string): { error: string | null } {
  if (typeof window === "undefined") return { error: null };
  const prev = readShared(code);
  if (prev.hostCtx.ownerMemberId === memberId) return { error: "房主不能被移出房間" };

  const { [memberId]: removedLife, ...lives } = prev.lives;
  const { [memberId]: removedAnswer, ...answers } = prev.answers;
  void removedLife;
  void removedAnswer;

  writeShared(code, {
    ...prev,
    members: prev.members.filter((m) => m.id !== memberId),
    teams: prev.teams.map((t) => (t.captainMemberId === memberId ? { ...t, captainMemberId: undefined } : t)),
    hostCtx: { ...prev.hostCtx, cohostMemberIds: prev.hostCtx.cohostMemberIds.filter((id) => id !== memberId) },
    lives,
    answers,
  });
  return { error: null };
}

/**
 * 「套用這個遊戲」（遊戲目錄按的那顆）。**只換 gameId**——每題秒數、題數、計分方式
 * 是主持人自己在設定頁調過的，換個遊戲就被重設回預設值會讓人很火。
 */
export function applyGame(code: string, gameId: GameId): void {
  if (typeof window === "undefined") return;
  const prev = readShared(code);
  writeShared(code, { ...prev, config: { ...prev.config, gameId } });
}

/** 送出這一題的答案。**一人一票、送出後不能改**（規則：(roundId, memberId) 唯一）。 */
export function submitAnswer(code: string, memberId: string, optionId: string): void {
  if (typeof window === "undefined" || !memberId) return;
  const prev = readShared(code);
  if (prev.answers[memberId]) return;
  writeShared(code, { ...prev, answers: { ...prev.answers, [memberId]: { optionId, at: Date.now() } } });
}

/**
 * 公布這一題：判定答對名單、扣生命、寫進紀錄。**主持台與作答頁共用這一支**——
 * 兩邊各寫一份判定，遲早會變成「主持台說答對、玩家手機說答錯」。
 *
 * 判定規則全在 answers.ts 的 settleAnswers（沒作答算答錯、投票題比多數派），
 * 這裡只負責把結果寫回房間。階段 B 搬到伺服器時，這支換成一支 API，判定那段不動。
 */
export function revealRound(code: string, correctOptionIds: string[], majorityWins: boolean): { error: string | null } {
  if (typeof window === "undefined") return { error: null };
  const prev = readShared(code);
  if (!prev.progress) return { error: "這一場還沒開始" };

  const actor = entryFor(code).state.meId;
  const alive = aliveMembers(prev);
  const { correctMemberIds, wrongMemberIds } = settleAnswers({
    answers: prev.answers,
    eligibleIds: alive.map((m) => m.id),
    correctOptionIds,
    majorityWins,
  });

  const locked = prev.progress.phase === "OPEN" ? setPhase(prev.progress, "LOCKED", { actor }).progress : prev.progress;
  const result = settleRound(locked, { correctMemberIds, wrongMemberIds }, { actor });
  if (result.error) return { error: result.error };

  // 生存賽才扣命。**全員答錯時不扣**（applyLives 內建那條例外）。
  let lives = prev.lives;
  if (prev.config.lives > 0) {
    const applied = applyLives({
      players: alive.map((m) => ({
        memberId: m.id,
        nickname: m.nickname,
        avatarId: m.avatarId,
        teamId: m.teamId,
        lives: prev.lives[m.id] ?? prev.config.lives,
        score: 0,
        streak: 0,
        eliminatedAtRound: null,
      })),
      correctIds: correctMemberIds,
      wrongIds: wrongMemberIds,
    });
    lives = { ...prev.lives, ...applied.lives };
  }

  writeShared(code, { ...prev, progress: result.progress, lives });
  return { error: null };
}

/** 還沒被淘汰的有效參賽者（作答進度的分母、答對判定的名單都用這一份）。 */
export function aliveMembers(state: SharedRoomState): Member[] {
  const eliminated = Object.keys(state.lives).filter((id) => (state.lives[id] ?? 1) <= 0);
  return eligibleMembers(state.members, eliminated);
}

/** 開局時發的生命值。**每一場重發**——上一場被淘汰的人，下一場要能重新玩
 *  （規劃書 6.3：同房間切換新遊戲時恢復參賽者生命與場次分數）。 */
export function initialLives(state: SharedRoomState): Record<string, number> {
  if (state.config.lives <= 0) return {};
  const lives: Record<string, number> = {};
  for (const member of eligibleMembers(state.members)) lives[member.id] = state.config.lives;
  return lives;
}

/** 還沒開局時建一場新的。 */
export function startSession(state: SharedRoomState): SessionProgress {
  return createProgress({
    sessionId: `s-${Date.now().toString(36)}`,
    roomCode: state.code,
    config: state.config,
    actor: state.hostCtx.ownerMemberId,
  });
}
