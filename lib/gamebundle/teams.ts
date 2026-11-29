// 分組管理（設計稿 P05「分組大廳」）。
//
// 上一輪只做了「平均分隊」這顆按鈕，但現場真正會用到的是**手動**：
// 「客服部坐這桌、行銷部坐那桌」、「阿凱要跟他同事同一隊」。所以這支補齊
// 建隊、改名、換色、搬人、刪隊，以及開局前的公平性檢查。
//
// 全部純函式：畫面改一次、伺服器端之後再呼叫同一支（跟 room.ts 同一個約定）。

import { createTeam } from "./room";
import { LIMITS, TEAM_PRESETS, type Member, type Team } from "./types";

export const TEAM_NAME_MAX = 12;

export interface TeamsResult {
  teams: Team[];
  members: Member[];
  error: string | null;
}

function ok(teams: Team[], members: Member[]): TeamsResult {
  return { teams, members, error: null };
}

function fail(teams: Team[], members: Member[], error: string): TeamsResult {
  return { teams, members, error };
}

/** 隊名：1～12 字、不能跟別隊重複（重複的話現場會喊錯隊）。 */
export function validateTeamName(name: string, teams: Team[], selfId?: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "請輸入隊伍名稱";
  if (trimmed.length > TEAM_NAME_MAX) return `隊伍名稱最多 ${TEAM_NAME_MAX} 個字`;
  if (teams.some((t) => t.id !== selfId && t.name.trim() === trimmed)) return "已經有同名的隊伍了";
  return null;
}

export function addTeam(teams: Team[], members: Member[], name?: string): TeamsResult {
  if (teams.length >= LIMITS.maxTeams) return fail(teams, members, `最多 ${LIMITS.maxTeams} 支隊伍`);

  // 顏色挑一個還沒被用掉的，沒得挑才重複
  const used = new Set(teams.map((t) => t.colorId));
  const preset = TEAM_PRESETS.find((p) => !used.has(p.colorId)) ?? TEAM_PRESETS[teams.length % TEAM_PRESETS.length];
  const base = createTeam(teams.length, name ?? preset.name);
  const team: Team = { ...base, id: `team-${Date.now().toString(36)}-${teams.length}`, colorId: preset.colorId, order: teams.length };

  const nameError = validateTeamName(team.name, teams);
  if (nameError) return fail(teams, members, nameError);

  return ok([...teams, team], members);
}

/**
 * 刪隊。**隊裡的人會退回「未分組」，不是跟著被刪掉**——現場按錯一下不該讓三個人
 * 從名單上消失。開局前的檢查會再提醒那幾個人還沒分組。
 */
export function removeTeam(teams: Team[], members: Member[], teamId: string): TeamsResult {
  if (teams.length <= LIMITS.minTeams) return fail(teams, members, `團體賽至少要 ${LIMITS.minTeams} 支隊伍`);
  if (!teams.some((t) => t.id === teamId)) return fail(teams, members, "找不到這支隊伍");

  return ok(
    teams.filter((t) => t.id !== teamId).map((t, index) => ({ ...t, order: index })),
    members.map((m) => (m.teamId === teamId ? { ...m, teamId: null } : m)),
  );
}

export function renameTeam(teams: Team[], members: Member[], teamId: string, name: string): TeamsResult {
  const error = validateTeamName(name, teams, teamId);
  if (error) return fail(teams, members, error);
  return ok(
    teams.map((t) => (t.id === teamId ? { ...t, name: name.trim() } : t)),
    members,
  );
}

/** 換隊色。同一個顏色不給兩隊用——顏色是現場最快的辨識方式，重複就失效了。 */
export function recolorTeam(teams: Team[], members: Member[], teamId: string, colorId: string): TeamsResult {
  if (!TEAM_PRESETS.some((p) => p.colorId === colorId)) return fail(teams, members, "沒有這個顏色");
  if (teams.some((t) => t.id !== teamId && t.colorId === colorId)) return fail(teams, members, "這個顏色已經有隊伍在用了");
  return ok(
    teams.map((t) => (t.id === teamId ? { ...t, colorId } : t)),
    members,
  );
}

/** 把某個人搬到某一隊（teamId 傳 null 就是退回未分組）。 */
export function assignMember(teams: Team[], members: Member[], memberId: string, teamId: string | null): TeamsResult {
  if (teamId !== null && !teams.some((t) => t.id === teamId)) return fail(teams, members, "找不到這支隊伍");
  const member = members.find((m) => m.id === memberId);
  if (!member) return fail(teams, members, "找不到這位成員");
  if (member.role === "host" && !member.competing) {
    return fail(teams, members, "純主持人不參賽，不用分隊");
  }
  return ok(
    teams,
    members.map((m) => (m.id === memberId ? { ...m, teamId } : m)),
  );
}

/** 指定隊長。只能指定這一隊裡的人。 */
export function setCaptain(teams: Team[], members: Member[], teamId: string, memberId: string): TeamsResult {
  const member = members.find((m) => m.id === memberId);
  if (!member || member.teamId !== teamId) return fail(teams, members, "隊長要從這一隊的成員裡選");
  return ok(
    teams.map((t) => (t.id === teamId ? { ...t, captainMemberId: memberId } : t)),
    members,
  );
}

export interface TeamBalance {
  counts: { team: Team; count: number }[];
  ungrouped: Member[];
  emptyTeams: Team[];
  /** 最多人與最少人的差。差 2 人以上就該提醒 */
  spread: number;
  warning: string | null;
}

/** 分組狀況。畫面上方那條提示、開局檢查、投影都讀同一份。 */
export function teamBalance(teams: Team[], players: Member[]): TeamBalance {
  const counts = teams.map((team) => ({ team, count: players.filter((m) => m.teamId === team.id).length }));
  const nonEmpty = counts.filter((c) => c.count > 0).map((c) => c.count);
  const spread = nonEmpty.length > 0 ? Math.max(...nonEmpty) - Math.min(...nonEmpty) : 0;
  const ungrouped = players.filter((m) => !m.teamId);
  const emptyTeams = counts.filter((c) => c.count === 0).map((c) => c.team);

  let warning: string | null = null;
  if (ungrouped.length > 0) warning = `還有 ${ungrouped.length} 位沒有分組`;
  else if (emptyTeams.length > 0) warning = `${emptyTeams.map((t) => t.name).join("、")} 還沒有成員`;
  else if (spread >= 2) warning = `隊伍人數相差 ${spread} 人，建議調整或改用比例制計分`;

  return { counts, ungrouped, emptyTeams, spread, warning };
}

/** 「下一個該放誰」——手動分組時，按一下就塞進目前人最少的那一隊。 */
export function smallestTeam(teams: Team[], players: Member[]): Team | null {
  if (teams.length === 0) return null;
  return [...teams].sort(
    (a, b) => players.filter((m) => m.teamId === a.id).length - players.filter((m) => m.teamId === b.id).length,
  )[0];
}
