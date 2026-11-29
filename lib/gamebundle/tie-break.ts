// 同分決勝：剪刀石頭布（規劃書第 9 章）。
//
// 兩種現場做法共用同一套判定：線下（主持人登記每個人實際出的拳）與線上（候選人手機
// 私密提交，全部交了或截止才一起揭曉）。**不可以用模擬隨機結果代替現場真的出拳**——
// 那是「系統幫你們猜拳」，不是猜拳。

import { LIMITS } from "./types";

export type Hand = "rock" | "paper" | "scissors";

export const HAND_LABELS: Record<Hand, string> = {
  rock: "石頭",
  paper: "布",
  scissors: "剪刀",
};

/** 誰贏誰：石頭勝剪刀、剪刀勝布、布勝石頭。 */
const BEATS: Record<Hand, Hand> = {
  rock: "scissors",
  scissors: "paper",
  paper: "rock",
};

export interface TieCandidate {
  /** 參賽者或隊伍代表的 member id */
  id: string;
  name: string;
  /** 還沒出拳是 null */
  hand: Hand | null;
  /** 超時沒出拳 */
  timedOut?: boolean;
}

export interface TieOutcome {
  /** 這一輪晉級的人。只剩一位就是決出勝負 */
  winnerIds: string[];
  /** 要不要重賽 */
  replay: boolean;
  /** 給主持人與投影看的一句話 */
  message: string;
}

/**
 * 判定一輪猜拳。
 *
 * - 只出現**兩種**手勢：勝出手勢的所有人晉級，其餘淘汰。
 * - 只出現**一種**手勢（全員同拳）：重賽。
 * - 出現**三種**手勢：互相克制沒有贏家，重賽。
 * - **超時者預設失去本輪加賽資格**；若全員超時 → 重賽（由主持人決定要不要繼續）。
 * - 剩下一位就結束。
 */
export function resolveTieRound(candidates: TieCandidate[]): TieOutcome {
  const played = candidates.filter((c) => c.hand !== null && !c.timedOut);

  if (played.length === 0) {
    return { winnerIds: [], replay: true, message: "沒有人出拳，重來一次" };
  }
  if (played.length === 1) {
    return { winnerIds: [played[0].id], replay: false, message: `只有 ${played[0].name} 出拳，直接晉級` };
  }

  const hands = new Set(played.map((c) => c.hand as Hand));

  if (hands.size === 1) {
    return { winnerIds: played.map((c) => c.id), replay: true, message: "全部出一樣，重來一次" };
  }
  if (hands.size === 3) {
    return { winnerIds: played.map((c) => c.id), replay: true, message: "三種拳都有，重來一次" };
  }

  // 兩種手勢：找出互相克制的那一邊
  const [a, b] = [...hands];
  const winningHand = BEATS[a] === b ? a : b;
  const winners = played.filter((c) => c.hand === winningHand);
  return {
    winnerIds: winners.map((c) => c.id),
    replay: false,
    message: `${HAND_LABELS[winningHand]}勝出`,
  };
}

/** 到了重賽上限要停下來問主持人，**不可以偷偷隨機決定**（規劃書 9）。 */
export function reachedReplayLimit(attempt: number): boolean {
  return attempt >= LIMITS.maxTieRounds;
}

/** 跑完整場加賽：一輪一輪打到剩一位，或到達重賽上限。
 *  `rounds` 是每一輪的出拳結果，由現場登記或手機提交累積而成。 */
export function runTieSeries(rounds: TieCandidate[][]): {
  winnerIds: string[];
  attempts: number;
  needsHostDecision: boolean;
} {
  let alive: string[] = rounds[0]?.map((c) => c.id) ?? [];
  let attempts = 0;

  for (const round of rounds) {
    attempts += 1;
    const active = round.filter((c) => alive.includes(c.id));
    const outcome = resolveTieRound(active);
    if (!outcome.replay) {
      alive = outcome.winnerIds;
      if (alive.length <= 1) return { winnerIds: alive, attempts, needsHostDecision: false };
    }
    if (reachedReplayLimit(attempts)) {
      return { winnerIds: alive, attempts, needsHostDecision: alive.length > 1 };
    }
  }

  return { winnerIds: alive, attempts, needsHostDecision: alive.length > 1 };
}
