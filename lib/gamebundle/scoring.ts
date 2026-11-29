// 計分、扣生命、排名、結算——規劃書第 6 章。**全部是純函式，伺服器端是唯一呼叫者**；
// 畫面只負責把算好的數字畫出來，絕對不在前端算分再送上來（規劃書 1.1：不信任玩家前端
// 傳來的分數、時間或角色）。

import { DEFAULTS, type Answer, type GameConfig, type PlayerState, type TeamState } from "./types";

/**
 * 一題的得分。
 *
 * - 答錯、超時、沒作答：0 分
 * - 不開速度加成：固定 `points`（預設 1000）
 * - 開速度加成：`speedBase + floor(speedBonusMax * 剩餘比例)`，剩餘比例用**伺服器收件
 *   時間**算，clamp 在 0–1。答對但壓線交 = 500 分，第一秒就交 ≈ 1000 分。
 *
 * 為什麼不是「越快分數越高、沒有下限」：那會讓網路慢的人永遠墊底，而現場每個人的
 * 訊號品質差很多（規劃書 7.3 也提醒速度玩法要先講清楚）。保底 500 分讓「答對」本身
 * 就有價值，速度只決定剩下那一半。
 */
export function roundPoints(params: {
  correct: boolean;
  speedBonus: boolean;
  /** 伺服器收到答案的時間（epoch ms） */
  submittedAt: number;
  /** 這一題開放的時間（epoch ms） */
  opensAt: number;
  /** 這一題的截止時間（epoch ms） */
  deadlineAt: number;
  /** 這一題的滿分，預設 1000 */
  points?: number;
}): number {
  const { correct, speedBonus, submittedAt, opensAt, deadlineAt } = params;
  if (!correct) return 0;

  const full = params.points ?? DEFAULTS.correctPoints;
  if (!speedBonus) return full;

  const durationMs = Math.max(deadlineAt - opensAt, 1);
  const remainingMs = deadlineAt - submittedAt;
  const ratio = clamp(remainingMs / durationMs, 0, 1);
  return DEFAULTS.speedBase + Math.floor(DEFAULTS.speedBonusMax * ratio);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** 你畫我猜：畫家拿「每位猜對者 100 分」，但上限 1000（規劃書 7.1）。 */
export function drawerPoints(correctGuessers: number): number {
  return Math.min(correctGuessers * DEFAULTS.drawerPointsPerCorrect, DEFAULTS.drawerPointsMax);
}

/** 默契大考驗：多數派得固定分。並列最多票時**各並列選項都算多數派**（規劃書 7.2）。 */
export function consensusWinners(votes: Record<string, number>): string[] {
  const entries = Object.entries(votes).filter(([, count]) => count > 0);
  if (entries.length === 0) return [];
  const max = Math.max(...entries.map(([, count]) => count));
  return entries.filter(([, count]) => count === max).map(([optionId]) => optionId);
}

/**
 * 生存賽扣生命。回傳扣完之後的生命值。
 *
 * 例外（規劃書 6.4）：**如果本關所有存活玩家都答錯或超時，全員不扣生命**。
 * 一題太難全軍覆沒就直接結束遊戲，現場會很掃興，所以那一題當作沒發生。
 */
export function applyLives(params: {
  players: PlayerState[];
  /** 這一關答對的人 */
  correctIds: string[];
  /** 這一關要扣命的人（答錯、超時、沒作答） */
  wrongIds: string[];
}): { lives: Record<string, number>; allWrong: boolean } {
  const { players, correctIds, wrongIds } = params;
  const alive = players.filter((p) => p.eliminatedAtRound === null);
  const allWrong = alive.length > 0 && correctIds.length === 0;

  const lives: Record<string, number> = {};
  for (const player of alive) {
    const lost = !allWrong && wrongIds.includes(player.memberId) ? 1 : 0;
    lives[player.memberId] = Math.max(player.lives - lost, 0);
  }
  return { lives, allWrong };
}

/** 隊伍即時統計。alive 與 score 都從玩家層算出來，不要另外維護一份會對不起來。 */
export function summarizeTeams(params: {
  teams: { teamId: string; name: string; colorId: string; initialMembers: number }[];
  players: PlayerState[];
}): TeamState[] {
  return params.teams.map((team) => {
    const members = params.players.filter((p) => p.teamId === team.teamId);
    return {
      teamId: team.teamId,
      name: team.name,
      colorId: team.colorId,
      initialMembers: team.initialMembers,
      alive: members.filter((p) => p.eliminatedAtRound === null).length,
      score: members.reduce((sum, p) => sum + p.score, 0),
    };
  });
}

/**
 * 隊伍排名。兩種制度，**開局前選定、中途不能換**（規劃書 6.3）：
 *
 * - `legacy`（原型相容）：生存賽先比存活人數再比總分；積分賽只比總分。
 * - `ratio`（比例公平）：生存賽先比 `alive / initialMembers` 再比 `score / initialMembers`；
 *   積分賽比平均分。**分母固定是開局人數**，不因淘汰或斷線縮減——不然人越少的隊
 *   平均分越容易被拉高。
 *
 * 回傳是排序後的陣列，同分的維持原本順序（穩定排序），要判定真正同分請用 isTieAtTop。
 */
export function rankTeams(teams: TeamState[], config: Pick<GameConfig, "teamScoring" | "lives">): TeamState[] {
  const survival = config.lives > 0;
  const ratio = config.teamScoring === "ratio";

  return [...teams].sort((a, b) => {
    if (survival) {
      const aliveA = ratio ? a.alive / Math.max(a.initialMembers, 1) : a.alive;
      const aliveB = ratio ? b.alive / Math.max(b.initialMembers, 1) : b.alive;
      if (aliveA !== aliveB) return aliveB - aliveA;
    }
    const scoreA = ratio ? a.score / Math.max(a.initialMembers, 1) : a.score;
    const scoreB = ratio ? b.score / Math.max(b.initialMembers, 1) : b.score;
    return scoreB - scoreA;
  });
}

/** 排名第一的有幾隊同分（>1 就要進加賽）。比較用精確值，**顯示四捨五入不影響結果**。 */
export function tiedLeaders(ranked: TeamState[], config: Pick<GameConfig, "teamScoring" | "lives">): TeamState[] {
  if (ranked.length === 0) return [];
  const [top] = ranked;
  const ratio = config.teamScoring === "ratio";
  const survival = config.lives > 0;
  const key = (t: TeamState) => ({
    alive: survival ? (ratio ? t.alive / Math.max(t.initialMembers, 1) : t.alive) : 0,
    score: ratio ? t.score / Math.max(t.initialMembers, 1) : t.score,
  });
  const topKey = key(top);
  return ranked.filter((t) => {
    const k = key(t);
    return k.alive === topKey.alive && k.score === topKey.score;
  });
}

/** 個人排名：先比存活（生存賽），再比分數，最後比最早達到該分數的人。 */
export function rankPlayers(players: PlayerState[], survival: boolean): PlayerState[] {
  return [...players].sort((a, b) => {
    if (survival) {
      const aliveA = a.eliminatedAtRound === null ? 1 : 0;
      const aliveB = b.eliminatedAtRound === null ? 1 : 0;
      if (aliveA !== aliveB) return aliveB - aliveA;
      // 都被淘汰時，撐比較久的排前面
      if (aliveA === 0 && a.eliminatedAtRound !== b.eliminatedAtRound) {
        return (b.eliminatedAtRound ?? 0) - (a.eliminatedAtRound ?? 0);
      }
    }
    return b.score - a.score;
  });
}

/** 遊戲是不是該結束了（規劃書 6.3）。 */
export function isFinished(params: {
  mode: "solo" | "team";
  survival: boolean;
  roundIndex: number;
  totalRounds: number;
  players: PlayerState[];
  teams: TeamState[];
}): { finished: boolean; reason: "rounds" | "last-standing" | "last-team" | null } {
  const { mode, survival, roundIndex, totalRounds, players, teams } = params;

  if (survival) {
    if (mode === "team") {
      const aliveTeams = teams.filter((t) => t.alive > 0);
      if (aliveTeams.length <= 1) return { finished: true, reason: "last-team" };
    } else {
      const alive = players.filter((p) => p.eliminatedAtRound === null);
      if (alive.length <= 1) return { finished: true, reason: "last-standing" };
    }
  }

  if (roundIndex >= totalRounds) return { finished: true, reason: "rounds" };
  return { finished: false, reason: null };
}

/** 回合要不要提早結算：所有「本關有效參賽者」都交了就可以（規劃書 6.1）。
 *  娛樂作答（已淘汰者）不算在內，不然一個淘汰的人不作答就會卡住整關。 */
export function canSettleEarly(answers: Answer[], eligibleCount: number): boolean {
  const submitted = answers.filter((a) => a.state !== "unanswered").length;
  return eligibleCount > 0 && submitted >= eligibleCount;
}
