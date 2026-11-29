"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { DEFAULT_POOL, type RewardPool, type WinnerRecord } from "@/lib/gamebundle/rewards";
import { defaultConfig } from "@/lib/gamebundle/game-config";
import { DEMO_BANKS, DEMO_MEMBERS, DEMO_TEAMS } from "@/lib/gamebundle/mock-data";
import { createProgress, parseProgress, type SessionProgress } from "@/lib/gamebundle/session-flow";
import { suggestUniqueNickname } from "@/lib/gamebundle/room";
import type { GameConfig, Member, RoomMode, Team } from "@/lib/gamebundle/types";
import type { HostContext } from "@/lib/gamebundle/hosts";

/**
 * 一個房間的全部狀態，存在這台裝置的 localStorage。
 *
 * **這是階段 A 的替代品，不是最終架構。** 真正的房間要存在伺服器（規劃書 15：
 * 正式多人功能不得以 LocalStorage 充當跨網路伺服器），這裡這樣做只為了兩件事：
 *
 * 1. 讓整條流程**真的跑得起來**——建房 → 設定 → 開局 → 作答 → 結算 → 抽獎 → 最終排名，
 *    每一步會互相影響，不是各頁各自寫死的假資料。
 * 2. 先把「**重新整理要接得回去**」做對。主持人的手機當掉、不小心關掉分頁，回來還在
 *    同一題——這是現場最常發生的事。等接上伺服器，session-flow.ts 那些純函式原封不動
 *    搬過去，只是讀寫從 localStorage 換成 Mongo。
 *
 * 實作用 `useSyncExternalStore` 而不是 useState＋useEffect：**localStorage 是外部狀態**，
 * 用 effect 去同步會在第一次算繪後多一次串聯更新（eslint 的 react-hooks/set-state-in-effect
 * 會擋），而且同一頁開兩個元件時兩份狀態會各走各的。這個 hook 天生就處理
 * 「伺服器快照 vs 客戶端快照」的 hydration 差異。
 */

export interface RoomState {
  code: string;
  name: string;
  /** 個人賽還是團體賽。團體賽才需要分組管理 */
  mode: RoomMode;
  /** 房間人數上限（建房時選的） */
  capacity: number;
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
  /** 這台裝置是誰（示範用，之後換成伺服器發的席位 id） */
  meId: string;
}

const STORAGE_PREFIX = "gamebundle:room:";

function seedRoom(code: string): RoomState {
  return {
    code,
    name: "2026 部門聚餐大挑戰",
    mode: "team",
    capacity: 12,
    members: DEMO_MEMBERS,
    teams: DEMO_TEAMS,
    hostCtx: { ownerMemberId: "member-host", cohostMemberIds: [] },
    config: defaultConfig("quiz"),
    pool: {
      roomCode: code,
      ...DEFAULT_POOL,
      prizes: [
        { id: "prize-1", name: "飲料兌換券", tier: "normal", quantityTotal: 5, quantityRemaining: 5, eligibleRounds: [] },
        { id: "prize-2", name: "超商禮券 $100", tier: "third", quantityTotal: 3, quantityRemaining: 3, eligibleRounds: [] },
        { id: "prize-3", name: "無線耳機", tier: "grand", quantityTotal: 1, quantityRemaining: 1, eligibleRounds: [] },
      ],
    },
    winners: [],
    bankId: DEMO_BANKS[0].id,
    lives: {},
    progress: null,
    meId: "member-host",
  };
}

function readStorage(code: string): RoomState {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + code);
    if (!raw) return seedRoom(code);
    const parsed = JSON.parse(raw) as Partial<RoomState>;
    return {
      ...seedRoom(code),
      ...parsed,
      code,
      // progress 另外驗一次：半截資料會讓主持台整頁壞掉，寧可當作還沒開局
      progress: parsed.progress ? parseProgress(parsed.progress) : null,
    };
  } catch {
    return seedRoom(code);
  }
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

function entryFor(code: string): Entry {
  let entry = entries.get(code);
  if (!entry) {
    entry = { state: readStorage(code), listeners: new Set() };
    entries.set(code, entry);
  }
  return entry;
}

/** SSR 與 hydration 當下用的快照。必須每次回同一個物件，所以另外快取一份種子。 */
function serverSeed(code: string): RoomState {
  let seed = serverSeeds.get(code);
  if (!seed) {
    seed = seedRoom(code);
    serverSeeds.set(code, seed);
  }
  return seed;
}

function writeStore(code: string, next: RoomState) {
  const entry = entryFor(code);
  entry.state = next;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + code, JSON.stringify(next));
  } catch {
    // 無痕模式、容量滿了都會丟例外。存不起來不該讓遊戲中斷——下一次異動再試一次。
  }
  for (const listener of entry.listeners) listener();
}

interface RoomStore {
  state: RoomState;
  update: (patch: Partial<RoomState> | ((prev: RoomState) => Partial<RoomState>)) => void;
  /** 整個房間重來（示範用的「重設這一場」） */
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
      writeStore(code, { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) });
    },
    [code],
  );

  const reset = useCallback(() => writeStore(code, seedRoom(code)), [code]);

  return useMemo(() => ({ state, update, reset, hydrating }), [state, update, reset, hydrating]);
}

/**
 * 建房時把初始設定直接寫進這個房間（事件處理裡呼叫，不用 effect）。
 *
 * 階段 A 沒有伺服器，所以「建立房間」就是在這台裝置的 localStorage 開一份新的房間狀態；
 * 階段 B 會換成 POST /api/gamebundle/rooms 拿伺服器產生的房號。
 */
export function initRoom(code: string, init: Partial<RoomState>): void {
  if (typeof window === "undefined") return;
  writeStore(code, { ...seedRoom(code), ...init, code });
}

/**
 * 以玩家身分加入房間（設計稿 P03）。回傳這個人的 member id。
 *
 * 階段 A 直接寫進這台裝置的房間狀態；階段 B 換成
 * `POST /api/gamebundle/rooms/:code/join` —— 伺服器發席位 id 與短期 token，
 * 重連時認那個 token 回到原席位（規劃書 5.1）。
 *
 * 同名會自動加後綴（suggestUniqueNickname），不擋——現場兩個「小明」是常態。
 */
export function joinRoom(code: string, who: { nickname: string; avatarId: string }): string {
  if (typeof window === "undefined") return "";
  const prev = entryFor(code).state;
  const nickname = suggestUniqueNickname(
    who.nickname,
    prev.members.map((m) => m.nickname),
  );
  const member: Member = {
    id: `member-${Date.now().toString(36)}`,
    nickname,
    avatarId: who.avatarId,
    role: "player",
    teamId: null,
    competing: true,
    ready: true,
    connection: "online",
  };
  writeStore(code, { ...prev, members: [...prev.members, member], meId: member.id });
  return member.id;
}

/** 開局時發的生命值。**每一場重發**——上一場被淘汰的人，下一場要能重新玩
 *  （規劃書 6.3：同房間切換新遊戲時恢復參賽者生命與場次分數）。 */
export function initialLives(state: RoomState): Record<string, number> {
  if (state.config.lives <= 0) return {};
  const lives: Record<string, number> = {};
  for (const member of state.members) {
    if (member.role === "player" || member.competing) lives[member.id] = state.config.lives;
  }
  return lives;
}

/** 還沒開局時建一場新的。 */
export function startSession(state: RoomState): SessionProgress {
  return createProgress({
    sessionId: `s-${Date.now().toString(36)}`,
    roomCode: state.code,
    config: state.config,
    actor: state.hostCtx.ownerMemberId,
  });
}
