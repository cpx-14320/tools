// 狀態機（規劃書 4.1）。**只允許合法轉移**——重複點擊、封包重送、斷線重連都不可以
// 重複結算、重複扣生命、重複加分、重複扣庫存。
//
// 伺服器端每一個動作都先問這支「現在這個狀態能不能做這件事」，不能就回 code 讓前端
// 顯示；不要靠前端把按鈕 disable 掉當作保護（手機上連點兩下、網路慢時重送都會穿過去）。

import type { RoomStatus, RoundPhase, SessionStatus } from "./types";

export const ROOM_TRANSITIONS: Record<RoomStatus, RoomStatus[]> = {
  LOBBY: ["IN_GAME", "CLOSED"],
  IN_GAME: ["LOBBY", "CLOSED"],
  CLOSED: [],
};

export const SESSION_TRANSITIONS: Record<SessionStatus, SessionStatus[]> = {
  DRAFT: ["READY", "CANCELLED"],
  READY: ["RUNNING", "CANCELLED"],
  RUNNING: ["FINISHED", "CANCELLED"],
  FINISHED: [],
  CANCELLED: [],
};

/**
 * 回合階段。
 *
 * PREPARE →（3-2-1）→ OPEN ⇄ PAUSED → LOCKED → REVEALED →（要抽獎或加賽）→
 * REWARD_PENDING → COMPLETE
 *
 * 幾個刻意的限制：
 * - `LOCKED` 不能回 `OPEN`：截止了就是截止了，要重開只能作廢這一關、開一個新的 round ID。
 * - `REVEALED` 能直接到 `COMPLETE`，但只有在「這關沒有獎勵待處理」時；有待處理的獎勵
 *   一定要先經過 `REWARD_PENDING`（規劃書 12.1：必須解決或明確跳過才能下一關）。
 * - `PAUSED` 只能從 `OPEN` 進、也只能回 `OPEN`，暫停期間不收正式答案。
 */
export const ROUND_TRANSITIONS: Record<RoundPhase, RoundPhase[]> = {
  PREPARE: ["OPEN", "COMPLETE"],
  OPEN: ["PAUSED", "LOCKED"],
  PAUSED: ["OPEN", "LOCKED"],
  LOCKED: ["REVEALED"],
  REVEALED: ["REWARD_PENDING", "COMPLETE"],
  REWARD_PENDING: ["COMPLETE"],
  COMPLETE: [],
};

export function canTransitionRoom(from: RoomStatus, to: RoomStatus): boolean {
  return ROOM_TRANSITIONS[from].includes(to);
}

export function canTransitionSession(from: SessionStatus, to: SessionStatus): boolean {
  return SESSION_TRANSITIONS[from].includes(to);
}

export function canTransitionRound(from: RoundPhase, to: RoundPhase): boolean {
  return ROUND_TRANSITIONS[from].includes(to);
}

/** 這個階段收不收答案。PAUSED 不收是重點：暫停時手機上的倒數停了，
 *  但沒有這條的話，在暫停前就按下送出、因為網路慢才剛到的封包會被收下。 */
export function acceptsAnswers(phase: RoundPhase): boolean {
  return phase === "OPEN";
}

/** 投影／玩家看得到正解了沒。REVEALED 之後才算公開。 */
export function isRevealed(phase: RoundPhase): boolean {
  return phase === "REVEALED" || phase === "REWARD_PENDING" || phase === "COMPLETE";
}

/** 錯誤碼（規劃書 17.2）。前端照這個 code 顯示對應的中文，不要讓伺服器回中文句子
 *  ——同一個狀況在三種介面要講不同的話（玩家「這題已經結束了」、主持台「回合已截止」）。 */
export const ERROR_CODES = {
  ROOM_NOT_FOUND: "ROOM_NOT_FOUND",
  ROOM_FULL: "ROOM_FULL",
  ROOM_LOCKED: "ROOM_LOCKED",
  INVALID_PASSWORD: "INVALID_PASSWORD",
  FORBIDDEN: "FORBIDDEN",
  ROUND_CLOSED: "ROUND_CLOSED",
  ALREADY_SUBMITTED: "ALREADY_SUBMITTED",
  NOT_ELIGIBLE: "NOT_ELIGIBLE",
  STALE_VERSION: "STALE_VERSION",
  NO_PRIZE_STOCK: "NO_PRIZE_STOCK",
  RATE_LIMITED: "RATE_LIMITED",
  INVALID_TRANSITION: "INVALID_TRANSITION",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

/** 玩家手機上看到的句子。主持台與投影另有自己的文案，不共用這一份。 */
export const PLAYER_ERROR_TEXT: Record<ErrorCode, string> = {
  ROOM_NOT_FOUND: "找不到這個房間，確認一下代碼",
  ROOM_FULL: "房間人數已滿",
  ROOM_LOCKED: "房主暫時鎖住了房間",
  INVALID_PASSWORD: "密碼不對",
  FORBIDDEN: "你沒有這個操作的權限",
  ROUND_CLOSED: "這一題已經結束了",
  ALREADY_SUBMITTED: "你已經作答過了",
  NOT_ELIGIBLE: "你這一關不能作答",
  STALE_VERSION: "畫面不是最新的，重新整理一下",
  NO_PRIZE_STOCK: "獎品已經發完了",
  RATE_LIMITED: "太快了，慢一點再試",
  INVALID_TRANSITION: "現在不能做這個動作",
};
