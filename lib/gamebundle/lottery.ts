// 抽獎（規劃書第 8 章）的純邏輯：資格計算與不放回抽樣。
//
// **這裡不決定正式的得主。** 正式抽獎一定在伺服器端、用安全亂數（crypto）、在同一個
// 交易裡建立抽獎紀錄並扣庫存，帶 idempotency key 擋重複送出（見 docs/gamebundle/rules.md）。
// 這支的 sample() 吃一個 random 參數是為了**測試能重現**，不是給前端用的——
// 前端用 Math.random 決定獎品等於把抽獎結果交給使用者的瀏覽器。

export type EligibilityRule =
  /** 本關答對的人 */
  | "correct"
  /** 本關最高分的人 */
  | "top-score"
  /** 本關最高分隊伍裡答對的人 */
  | "top-team-correct"
  /** 最後存活者 */
  | "survivors"
  /** 冠軍隊伍 */
  | "winning-team"
  /** 主持人指定（要留稽核紀錄） */
  | "manual";

export const ELIGIBILITY_LABELS: Record<EligibilityRule, string> = {
  correct: "本關答對的人",
  "top-score": "本關最高分",
  "top-team-correct": "最高分隊伍的答對者",
  survivors: "最後存活者",
  "winning-team": "冠軍隊伍",
  manual: "主持人指定",
};

export interface LotteryCandidate {
  memberId: string;
  nickname: string;
  teamId: string | null;
  correct: boolean;
  score: number;
  alive: boolean;
  /** 已經中過獎（跨關不重複時要排除） */
  wonBefore: boolean;
  /** 已淘汰者不入池，娛樂作答不算（規劃書 6.3） */
  eliminated: boolean;
}

/**
 * 算出這一次抽獎的資格名單，並且**凍結**它——回合結算後就定案，之後有人離線、
 * 有人加入都不影響這一池（規劃書 8.2）。
 *
 * 投票類遊戲（默契大考驗）沒有「答對」，呼叫端要把多數派的人標成 correct=true
 * 再丟進來，不要在這裡假裝投票題有客觀正解。
 */
export function eligibleFor(
  rule: EligibilityRule,
  candidates: LotteryCandidate[],
  options: { allowRepeatWinners: boolean; manualIds?: string[] },
): LotteryCandidate[] {
  const base = candidates.filter((c) => !c.eliminated);
  const pool = options.allowRepeatWinners ? base : base.filter((c) => !c.wonBefore);

  switch (rule) {
    case "correct":
      return pool.filter((c) => c.correct);
    case "top-score": {
      if (pool.length === 0) return [];
      const max = Math.max(...pool.map((c) => c.score));
      // 同分並列全部入池（開局預設）。要改成猜拳決定入池者是另一個設定。
      return pool.filter((c) => c.score === max);
    }
    case "top-team-correct": {
      const byTeam = new Map<string, number>();
      for (const c of pool) {
        if (!c.teamId) continue;
        byTeam.set(c.teamId, (byTeam.get(c.teamId) ?? 0) + c.score);
      }
      if (byTeam.size === 0) return [];
      const maxTeamScore = Math.max(...byTeam.values());
      const topTeams = [...byTeam.entries()].filter(([, s]) => s === maxTeamScore).map(([id]) => id);
      return pool.filter((c) => c.teamId && topTeams.includes(c.teamId) && c.correct);
    }
    case "survivors":
      return pool.filter((c) => c.alive);
    case "winning-team":
      return pool.filter((c) => c.alive && c.teamId !== null);
    case "manual":
      return pool.filter((c) => (options.manualIds ?? []).includes(c.memberId));
    default:
      return [];
  }
}

/**
 * 不放回抽樣。**同一次抽獎永遠不會抽到同一個人兩次**（規劃書 8.1）。
 * 要抽的人數超過資格人數時，只抽得到的那些並回報差額，不會自動放寬資格。
 */
export function sample<T>(pool: T[], count: number, random: () => number): { picked: T[]; shortfall: number } {
  const remaining = [...pool];
  const picked: T[] = [];
  const target = Math.max(0, Math.floor(count));

  while (picked.length < target && remaining.length > 0) {
    const index = Math.floor(random() * remaining.length);
    picked.push(remaining.splice(index, 1)[0]);
  }

  return { picked, shortfall: target - picked.length };
}

export interface PrizeStock {
  id: string;
  name: string;
  quantityTotal: number;
  quantityRemaining: number;
}

/** 抽之前先問：這次抽得成嗎？抽不成要講清楚是「沒人符合資格」還是「獎品發完了」，
 *  兩種在現場的處理方式完全不同（前者改資格、後者換獎品）。 */
export function canDraw(params: {
  eligibleCount: number;
  winnersWanted: number;
  prize: PrizeStock | null;
}): { ok: boolean; reason: string | null; actualCount: number } {
  const { eligibleCount, winnersWanted, prize } = params;
  if (eligibleCount === 0) return { ok: false, reason: "沒有符合資格的人", actualCount: 0 };
  if (!prize) return { ok: false, reason: "還沒有設定獎品", actualCount: 0 };
  if (prize.quantityRemaining <= 0) return { ok: false, reason: `${prize.name} 已經發完了`, actualCount: 0 };

  const actualCount = Math.min(winnersWanted, eligibleCount, prize.quantityRemaining);
  const reason =
    actualCount < winnersWanted
      ? `只抽得出 ${actualCount} 位（資格 ${eligibleCount} 人、剩餘 ${prize.quantityRemaining} 份）`
      : null;
  return { ok: true, reason, actualCount };
}

/** 哪幾關要抽。`rounds` 是「指定關」模式下主持人勾的關卡（例如 1、3、5、10）。 */
export function shouldDrawAtRound(
  trigger: "off" | "every" | "specific" | "final",
  roundIndex: number,
  rounds: number[],
  isFinalRound: boolean,
): boolean {
  switch (trigger) {
    case "every":
      return true;
    case "specific":
      return rounds.includes(roundIndex);
    case "final":
      return isFinalRound;
    default:
      return false;
  }
}
