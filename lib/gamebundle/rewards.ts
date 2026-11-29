// 房間專屬的獎勵池（規劃書第 8 章 ＋「每個房間都有自己的獎池」這個需求）。
//
// **獎池掛在房間底下，不是全站共用**：這次聚餐的獎品跟下次尾牙的獎品沒有關係，
// 房間關掉之後那一池就跟著那場活動的紀錄一起留存。資料上就是 `gamebundle.prizes`
// 的 roomId——查詢一律帶房間，不會有「別的房間的獎品跑進來」這種事。
//
// 這支只有純邏輯（庫存計算、機率、扣除與回補）。**真正的抽獎在伺服器端**：
// 安全亂數、交易、idempotency key，見 docs/gamebundle/rules.md。

import { sample, type LotteryCandidate } from "./lottery";

export interface Prize {
  id: string;
  name: string;
  /** 備註（兌換方式、有效期限） */
  note?: string;
  /** 獎品圖的 art key 或上傳後的路徑，沒有就用預設禮盒 */
  imageKey?: string;
  /** 等級：頭獎／二獎／三獎／一般。只影響顯示順序與標籤 */
  tier: "grand" | "second" | "third" | "normal";
  quantityTotal: number;
  quantityRemaining: number;
  /** 只在這幾關可以抽（空陣列＝不限） */
  eligibleRounds: number[];
}

export const TIER_LABELS: Record<Prize["tier"], string> = {
  grand: "頭獎",
  second: "二獎",
  third: "三獎",
  normal: "獎品",
};

export const TIER_ORDER: Prize["tier"][] = ["grand", "second", "third", "normal"];

export interface RewardPool {
  roomCode: string;
  prizes: Prize[];
  /** 抽獎時機 */
  trigger: "off" | "every" | "specific" | "final";
  /** trigger = specific 時，要抽的關卡 */
  rounds: number[];
  /** 抽獎對象 */
  eligibility: "correct" | "top-score" | "top-team-correct" | "survivors" | "winning-team" | "manual";
  /** 每次抽幾位 */
  winnersPerDraw: number;
  /** 允許同一個人跨關再中獎 */
  allowRepeatWinners: boolean;
}

export const DEFAULT_POOL: Omit<RewardPool, "roomCode"> = {
  prizes: [],
  trigger: "every",
  rounds: [],
  eligibility: "correct",
  winnersPerDraw: 1,
  allowRepeatWinners: false,
};

export interface WinnerRecord {
  id: string;
  prizeId: string;
  prizeName: string;
  memberId: string;
  nickname: string;
  roundIndex: number;
  at: number;
  /** 作廢（放棄、不在場）時記原因，庫存要回補，**原紀錄不刪** */
  voidReason?: string;
}

// ── 庫存 ────────────────────────────────────────────────────────────────

export function remainingTotal(pool: RewardPool): number {
  return pool.prizes.reduce((sum, p) => sum + Math.max(p.quantityRemaining, 0), 0);
}

export function prizesAvailableAt(pool: RewardPool, roundIndex: number): Prize[] {
  return pool.prizes
    .filter((p) => p.quantityRemaining > 0)
    .filter((p) => p.eligibleRounds.length === 0 || p.eligibleRounds.includes(roundIndex))
    .sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier));
}

/** 這一關要抽的話，先拿哪一份獎品：**等級高的先抽**（頭獎留到最後反而容易忘記發）。 */
export function nextPrizeFor(pool: RewardPool, roundIndex: number): Prize | null {
  return prizesAvailableAt(pool, roundIndex)[0] ?? null;
}

/** 扣庫存。扣不到就回錯誤，**不會讓剩餘數變成負的**。 */
export function consumePrize(pool: RewardPool, prizeId: string, count = 1): { pool: RewardPool; error: string | null } {
  const prize = pool.prizes.find((p) => p.id === prizeId);
  if (!prize) return { pool, error: "找不到這個獎品" };
  if (prize.quantityRemaining < count) return { pool, error: `${prize.name} 只剩 ${prize.quantityRemaining} 份` };

  return {
    pool: {
      ...pool,
      prizes: pool.prizes.map((p) => (p.id === prizeId ? { ...p, quantityRemaining: p.quantityRemaining - count } : p)),
    },
    error: null,
  };
}

/** 作廢回補。回補不會超過總數——重複按「作廢」不該把庫存灌出無中生有的份數。 */
export function restorePrize(pool: RewardPool, prizeId: string, count = 1): { pool: RewardPool; error: string | null } {
  const prize = pool.prizes.find((p) => p.id === prizeId);
  if (!prize) return { pool, error: "找不到這個獎品" };

  return {
    pool: {
      ...pool,
      prizes: pool.prizes.map((p) =>
        p.id === prizeId ? { ...p, quantityRemaining: Math.min(p.quantityRemaining + count, p.quantityTotal) } : p,
      ),
    },
    error: null,
  };
}

// ── 機率 ────────────────────────────────────────────────────────────────

/** 「這次抽獎，每樣獎品被某個人抽中的機率」——設計稿上那張機率表。
 *  算法：單一獎品 × 單一候選人 = 剩餘份數 ÷ 候選人數（封頂 100%）。
 *  這只是給現場看的參考值，不影響實際抽獎（實際是伺服器端不放回抽樣）。 */
export function drawOdds(pool: RewardPool, candidateCount: number, roundIndex: number): { prize: Prize; percent: number }[] {
  if (candidateCount <= 0) return [];
  return prizesAvailableAt(pool, roundIndex).map((prize) => ({
    prize,
    percent: Math.min((prize.quantityRemaining / candidateCount) * 100, 100),
  }));
}

// ── 抽獎（示範用；正式版在伺服器端） ────────────────────────────────────

export interface DrawOutcome {
  winners: LotteryCandidate[];
  prize: Prize | null;
  shortfall: number;
  error: string | null;
}

export function drawFromPool(params: {
  pool: RewardPool;
  candidates: LotteryCandidate[];
  roundIndex: number;
  random: () => number;
}): DrawOutcome {
  const { pool, candidates, roundIndex, random } = params;
  const prize = nextPrizeFor(pool, roundIndex);

  if (candidates.length === 0) return { winners: [], prize, shortfall: pool.winnersPerDraw, error: "沒有符合資格的人" };
  if (!prize) return { winners: [], prize: null, shortfall: pool.winnersPerDraw, error: "獎池裡沒有可以抽的獎品了" };

  const count = Math.min(pool.winnersPerDraw, prize.quantityRemaining, candidates.length);
  const { picked, shortfall } = sample(candidates, count, random);
  return { winners: picked, prize, shortfall: shortfall + (pool.winnersPerDraw - count), error: null };
}

// ── 驗證 ────────────────────────────────────────────────────────────────

export function validatePrize(prize: Pick<Prize, "name" | "quantityTotal">): string | null {
  if (!prize.name.trim()) return "請輸入獎品名稱";
  if (prize.name.trim().length > 30) return "獎品名稱最多 30 個字";
  if (!Number.isInteger(prize.quantityTotal)) return "數量要是整數";
  if (prize.quantityTotal < 1) return "數量至少 1 份";
  if (prize.quantityTotal > 999) return "數量最多 999 份";
  return null;
}

export function newPrize(index: number): Prize {
  return {
    id: `prize-${Date.now().toString(36)}-${index}`,
    name: "",
    tier: "normal",
    quantityTotal: 1,
    quantityRemaining: 1,
    eligibleRounds: [],
  };
}
