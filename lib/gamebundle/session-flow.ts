// 一場遊戲的「進行到哪裡」。
//
// 這支解決兩件現場一定會遇到的事：
//
// 1. **主持人要能跳到指定題數**——有人遲到、題目出錯、現場想重玩第 3 題。
// 2. **畫面重新整理之後要接得回去**——主持人的手機當掉、不小心上滑關掉分頁。
//
// 做法是把「進度」做成一份可以整包存下來、整包讀回來的資料（SessionProgress），
// 每個動作都寫一筆事件（events）。階段 A 先存在 localStorage（見
// components/gamebundle/use-session-progress.ts 的說明），階段 B 換成伺服器的
// 房間快照——**這支純函式不會變**，只是資料來源從瀏覽器換成 Mongo。
//
// 設計上的兩個刻意決定：
// - `version` 每次異動 +1。之後接伺服器時，它就是樂觀鎖的 expectedVersion，
//   兩台主持裝置同時按「下一關」只會有一台成功。
// - 跳題**不刪掉已經結算的紀錄**。回頭重玩第 3 題會另外寫一筆 replay 紀錄，
//   原本那一筆留著——不然「這一場到底發生過什麼」就永遠查不回來了。

import type { GameConfig, RoundPhase } from "./types";
import { canTransitionRound } from "./state-machine";

export interface RoundRecord {
  roundIndex: number;
  questionId: string;
  phase: RoundPhase;
  /** 第幾次玩這一題（跳回來重玩時 +1） */
  attempt: number;
  answeredCount: number;
  correctMemberIds: string[];
  wrongMemberIds: string[];
  /** 這一關抽出的得主（沒抽就是 null） */
  lotteryWinnerId: string | null;
  settledAt: number | null;
}

export type FlowEventType =
  | "session-start"
  | "round-open"
  | "round-pause"
  | "round-resume"
  | "round-lock"
  | "round-reveal"
  | "round-next"
  | "round-jump"
  | "round-cancel"
  | "lottery-draw"
  | "host-change"
  | "session-finish";

export interface FlowEvent {
  at: number;
  /** 誰做的（member id）。系統自動的寫 "system" */
  actor: string;
  type: FlowEventType;
  /** 給紀錄畫面看的一句話 */
  note: string;
}

export interface SessionProgress {
  sessionId: string;
  roomCode: string;
  config: GameConfig;
  /** 1-based。0 代表還沒開始 */
  roundIndex: number;
  phase: RoundPhase;
  records: RoundRecord[];
  events: FlowEvent[];
  startedAt: number;
  updatedAt: number;
  version: number;
  finished: boolean;
}

export function createProgress(params: {
  sessionId: string;
  roomCode: string;
  config: GameConfig;
  now?: number;
  actor?: string;
}): SessionProgress {
  const now = params.now ?? Date.now();
  return {
    sessionId: params.sessionId,
    roomCode: params.roomCode,
    config: params.config,
    roundIndex: 0,
    phase: "PREPARE",
    records: [],
    events: [{ at: now, actor: params.actor ?? "system", type: "session-start", note: "建立場次" }],
    startedAt: now,
    updatedAt: now,
    version: 1,
    finished: false,
  };
}

function bump(progress: SessionProgress, event: Omit<FlowEvent, "at">, now: number): SessionProgress {
  return {
    ...progress,
    events: [...progress.events, { ...event, at: now }],
    updatedAt: now,
    version: progress.version + 1,
  };
}

export interface FlowResult {
  progress: SessionProgress;
  /** 不能做的時候回一句話，畫面直接顯示 */
  error: string | null;
}

/** 換階段（開始作答、暫停、截止、公布…）。**先問狀態機能不能轉**。 */
export function setPhase(
  progress: SessionProgress,
  nextPhase: RoundPhase,
  options: { actor: string; now?: number },
): FlowResult {
  const now = options.now ?? Date.now();
  if (progress.finished) return { progress, error: "這一場已經結束了" };
  if (!canTransitionRound(progress.phase, nextPhase)) {
    return { progress, error: `現在是「${progress.phase}」，不能直接變成「${nextPhase}」` };
  }

  const typeByPhase: Partial<Record<RoundPhase, FlowEventType>> = {
    OPEN: progress.phase === "PAUSED" ? "round-resume" : "round-open",
    PAUSED: "round-pause",
    LOCKED: "round-lock",
    REVEALED: "round-reveal",
  };

  const updated = bump(
    { ...progress, phase: nextPhase },
    { actor: options.actor, type: typeByPhase[nextPhase] ?? "round-next", note: `第 ${progress.roundIndex} 題 → ${nextPhase}` },
    now,
  );
  return { progress: updated, error: null };
}

/** 進下一題。跑完最後一題就把 finished 打開（結算頁才有東西可顯示）。 */
export function nextRound(
  progress: SessionProgress,
  questionIds: string[],
  options: { actor: string; now?: number },
): FlowResult {
  const now = options.now ?? Date.now();
  if (progress.finished) return { progress, error: "這一場已經結束了" };

  const target = progress.roundIndex + 1;
  if (target > progress.config.questionCount || target > questionIds.length) {
    const finished = bump(
      { ...progress, finished: true, phase: "COMPLETE" },
      { actor: options.actor, type: "session-finish", note: "題目跑完，進入最終結算" },
      now,
    );
    return { progress: finished, error: null };
  }

  return { progress: openRound(progress, target, questionIds, options.actor, now, "round-next"), error: null };
}

/**
 * 跳到指定題數。主持人用的「救場鍵」。
 *
 * 規則：
 * - 只能跳到 1 ～ 題庫快照的題數之間。
 * - **跳到已經玩過的題會新增一筆 attempt+1 的紀錄，舊紀錄留著**（紀錄頁看得到
 *   「第 3 題玩了兩次」）。
 * - 跳題本身一定要留事件，而且要標是誰跳的——現場有人會問「分數怎麼變了」。
 */
export function jumpToRound(
  progress: SessionProgress,
  target: number,
  questionIds: string[],
  options: { actor: string; now?: number },
): FlowResult {
  const now = options.now ?? Date.now();
  const max = Math.min(progress.config.questionCount, questionIds.length);

  if (!Number.isInteger(target)) return { progress, error: "題號要是整數" };
  if (target < 1 || target > max) return { progress, error: `只能跳到第 1 ～ ${max} 題` };
  if (target === progress.roundIndex && progress.phase === "OPEN") {
    return { progress, error: "已經在這一題了" };
  }

  return { progress: openRound(progress, target, questionIds, options.actor, now, "round-jump"), error: null };
}

function openRound(
  progress: SessionProgress,
  target: number,
  questionIds: string[],
  actor: string,
  now: number,
  type: FlowEventType,
): SessionProgress {
  const previousAttempts = progress.records.filter((r) => r.roundIndex === target).length;
  const record: RoundRecord = {
    roundIndex: target,
    questionId: questionIds[target - 1] ?? `q${target}`,
    phase: "OPEN",
    attempt: previousAttempts + 1,
    answeredCount: 0,
    correctMemberIds: [],
    wrongMemberIds: [],
    lotteryWinnerId: null,
    settledAt: null,
  };

  const note =
    type === "round-jump"
      ? `跳到第 ${target} 題${previousAttempts > 0 ? `（第 ${previousAttempts + 1} 次）` : ""}`
      : `開始第 ${target} 題`;

  return bump(
    {
      ...progress,
      roundIndex: target,
      phase: "OPEN",
      // 舊紀錄留著，新的接在後面
      records: [...progress.records, record],
    },
    { actor, type, note },
    now,
  );
}

/** 結算這一關：寫進最後一筆紀錄。 */
export function settleRound(
  progress: SessionProgress,
  result: { correctMemberIds: string[]; wrongMemberIds: string[] },
  options: { actor: string; now?: number },
): FlowResult {
  const now = options.now ?? Date.now();
  const index = progress.records.length - 1;
  if (index < 0) return { progress, error: "還沒有開始任何一題" };

  const records = [...progress.records];
  records[index] = {
    ...records[index],
    phase: "REVEALED",
    answeredCount: result.correctMemberIds.length + result.wrongMemberIds.length,
    correctMemberIds: result.correctMemberIds,
    wrongMemberIds: result.wrongMemberIds,
    settledAt: now,
  };

  return {
    progress: bump(
      { ...progress, records, phase: "REVEALED" },
      { actor: options.actor, type: "round-reveal", note: `第 ${records[index].roundIndex} 題公布答案` },
      now,
    ),
    error: null,
  };
}

/** 這一關抽出得主，記進紀錄（庫存扣除在 rewards.ts，這裡只記「誰中了」）。 */
export function recordLotteryWinner(
  progress: SessionProgress,
  winnerMemberId: string,
  options: { actor: string; now?: number },
): FlowResult {
  const now = options.now ?? Date.now();
  const index = progress.records.length - 1;
  if (index < 0) return { progress, error: "還沒有開始任何一題" };
  if (progress.records[index].lotteryWinnerId) return { progress, error: "這一關已經抽過了" };

  const records = [...progress.records];
  records[index] = { ...records[index], lotteryWinnerId: winnerMemberId };

  return {
    progress: bump(
      { ...progress, records },
      { actor: options.actor, type: "lottery-draw", note: `第 ${records[index].roundIndex} 題抽出得主` },
      now,
    ),
    error: null,
  };
}

/** 紀錄頁要的摘要。 */
export function summarizeProgress(progress: SessionProgress): {
  playedRounds: number;
  replayedRounds: number;
  totalCorrect: number;
  totalWrong: number;
  prizesGiven: number;
} {
  const byIndex = new Map<number, number>();
  for (const record of progress.records) byIndex.set(record.roundIndex, (byIndex.get(record.roundIndex) ?? 0) + 1);

  return {
    playedRounds: byIndex.size,
    replayedRounds: [...byIndex.values()].filter((count) => count > 1).length,
    totalCorrect: progress.records.reduce((sum, r) => sum + r.correctMemberIds.length, 0),
    totalWrong: progress.records.reduce((sum, r) => sum + r.wrongMemberIds.length, 0),
    prizesGiven: progress.records.filter((r) => r.lotteryWinnerId).length,
  };
}

/** 每一題現在的狀態（主持台那排可以點的圓點）。 */
export type RoundDotState = "done-correct" | "done-wrong" | "current" | "pending" | "replayed";

export function roundDots(progress: SessionProgress, total: number): RoundDotState[] {
  return Array.from({ length: total }, (_, i) => {
    const index = i + 1;
    const attempts = progress.records.filter((r) => r.roundIndex === index);
    if (index === progress.roundIndex) return "current";
    if (attempts.length === 0) return "pending";
    if (attempts.length > 1) return "replayed";
    const last = attempts[attempts.length - 1];
    return last.correctMemberIds.length >= last.wrongMemberIds.length ? "done-correct" : "done-wrong";
  });
}

/** 從存下來的 JSON 還原。欄位缺或型別不對一律回 null（讓呼叫端重新開一場，
 *  不要讓半截資料把畫面弄成四不像）。 */
export function parseProgress(raw: unknown): SessionProgress | null {
  if (typeof raw !== "object" || raw === null) return null;
  const value = raw as Partial<SessionProgress>;
  if (typeof value.sessionId !== "string" || typeof value.roomCode !== "string") return null;
  if (!Array.isArray(value.records) || !Array.isArray(value.events)) return null;
  if (typeof value.roundIndex !== "number" || typeof value.version !== "number") return null;
  if (!value.config || typeof value.config !== "object") return null;
  return value as SessionProgress;
}
