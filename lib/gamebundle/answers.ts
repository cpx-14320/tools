// 一題的作答。**這一份是「誰按了哪個選項」的唯一真相**，答對名單、作答進度、
// 默契大考驗的票數、分數都從它算出來——不是三個畫面各自捏一份。
//
// 為什麼要有這支：階段 A 的結算本來是「這台裝置答對就算答對，其他人用寫死的
// member-2／member-3 湊」。那樣沒辦法測現場真的會發生的事（有人沒作答、有人超時、
// 兩個選項同票），而且房間裡根本沒有 member-2 這個人，結果頁會印出一串 id。
//
// 階段 B 接上伺服器時這支原封不動：伺服器收答案時寫進同樣的結構，
// 截止後呼叫同一支 settleAnswers 判定。**前端算出來的只能當預覽**（rules.md 第 2 節）。

import { consensusWinners } from "./scoring";
import { DEFAULTS } from "./types";
import type { RoundRecord } from "./session-flow";
import type { Member, Team } from "./types";

/** 一個人在這一題按了什麼。`at` 是送出時間（epoch ms），速度加成用它。 */
export interface RoundAnswer {
  optionId: string;
  at: number;
}

/** memberId → 他的作答。沒有在裡面的人就是還沒作答。 */
export type RoundAnswers = Record<string, RoundAnswer>;

/** 作答進度（已作答 9 / 12）。**分母是有效參賽者**，所以要把名單傳進來，
 *  不能直接數 answers 的長度——離開的人、純主持人的答案不算。 */
export function answerProgress(answers: RoundAnswers, eligibleIds: string[]): { answered: number; eligible: number } {
  return {
    answered: eligibleIds.filter((id) => answers[id]).length,
    eligible: eligibleIds.length,
  };
}

export interface SettleResult {
  correctMemberIds: string[];
  wrongMemberIds: string[];
  /** 沒作答的人。他們算在 wrongMemberIds 裡（超時視為答錯），但另外列出來讓畫面講清楚 */
  unansweredIds: string[];
}

/**
 * 判定這一題的結果。
 *
 * 規則：
 * - **沒作答一律算答錯**（規劃書 6.4 的超時規則）。現場有人放下手機不理，分母不能縮。
 * - 投票題（`majorityWins`，默契大考驗）沒有正解：跟最多票的選項一樣就算對。
 *   **同票時每個並列選項都算多數派**（scoring.consensusWinners 那條規則）。
 * - 沒有人作答時，投票題沒有多數派，全部算答錯。
 */
export function settleAnswers(params: {
  answers: RoundAnswers;
  /** 有效參賽者的 id（lib/gamebundle/room.ts 的 eligibleMembers） */
  eligibleIds: string[];
  /** 正解的選項 id。投票題是空陣列 */
  correctOptionIds: string[];
  /** 投票題：跟多數派一樣就得分 */
  majorityWins?: boolean;
}): SettleResult {
  const { answers, eligibleIds, correctOptionIds, majorityWins = false } = params;

  const winners = majorityWins ? consensusWinners(tallyVotes(answers, eligibleIds)) : correctOptionIds;

  const correctMemberIds: string[] = [];
  const wrongMemberIds: string[] = [];
  const unansweredIds: string[] = [];

  for (const id of eligibleIds) {
    const answer = answers[id];
    if (!answer) {
      unansweredIds.push(id);
      wrongMemberIds.push(id);
      continue;
    }
    if (winners.includes(answer.optionId)) correctMemberIds.push(id);
    else wrongMemberIds.push(id);
  }

  return { correctMemberIds, wrongMemberIds, unansweredIds };
}

/** 每個選項幾票（投票題的長條圖、結果頁的票數）。只數有效參賽者的票。 */
export function tallyVotes(answers: RoundAnswers, eligibleIds: string[]): Record<string, number> {
  const votes: Record<string, number> = {};
  for (const id of eligibleIds) {
    const answer = answers[id];
    if (!answer) continue;
    votes[answer.optionId] = (votes[answer.optionId] ?? 0) + 1;
  }
  return votes;
}

/**
 * 每個人的累計分數。來源是已經結算的回合紀錄，**不另外維護一份分數表**——
 * 兩份一定會對不起來（主持人跳題重玩時尤其明顯）。
 *
 * 階段 A 一題一個固定分（答對 1000）。速度加成要等伺服器記得收件時間才算得準，
 * 所以這裡不猜（規劃書 6.2：分數一律伺服器算）。
 */
export function memberScores(records: RoundRecord[]): Record<string, number> {
  const scores: Record<string, number> = {};
  for (const record of records) {
    for (const id of record.correctMemberIds) {
      scores[id] = (scores[id] ?? 0) + DEFAULTS.correctPoints;
    }
  }
  return scores;
}

export interface TeamScoreRow {
  teamId: string;
  name: string;
  colorId: string;
  score: number;
  /** 這一隊目前還有幾個人沒被淘汰 ／ 總共幾個人 */
  alive: number;
  total: number;
}

/** 隊伍分數列（答題頁上面那排膠囊、投影的隊伍卡、最終排名共用）。分數高的在前面。 */
export function teamScoreRows(params: {
  teams: Team[];
  members: Member[];
  records: RoundRecord[];
  /** memberId → 還剩幾條命。沒有生命制（積分賽）就傳空物件，所有人都算存活 */
  lives: Record<string, number>;
  survival: boolean;
}): TeamScoreRow[] {
  const scores = memberScores(params.records);

  return params.teams
    .map((team) => {
      const members = params.members.filter((m) => m.teamId === team.id);
      return {
        teamId: team.id,
        name: team.name,
        colorId: team.colorId,
        score: members.reduce((sum, m) => sum + (scores[m.id] ?? 0), 0),
        alive: params.survival ? members.filter((m) => (params.lives[m.id] ?? 1) > 0).length : members.length,
        total: members.length,
      };
    })
    .sort((a, b) => b.score - a.score);
}

/** 個人排名（個人賽的最終結算、MVP）。同分時依名單原本的順序。 */
export function memberScoreRows(params: {
  members: Member[];
  records: RoundRecord[];
}): { member: Member; score: number }[] {
  const scores = memberScores(params.records);
  return params.members
    .map((member) => ({ member, score: scores[member.id] ?? 0 }))
    .sort((a, b) => b.score - a.score);
}
