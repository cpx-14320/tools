// 房間層的純函式：代碼、密碼、暱稱、人數、分組。全部不碰資料庫——伺服器端寫入前呼叫
// 一次、畫面在使用者打字時呼叫一次，兩邊用同一份規則，不會出現「前端放行、後端拒絕」。

import { LIMITS, TEAM_PRESETS, type Member, type Team } from "./types";

// ── 房間代碼 ────────────────────────────────────────────────────────────
// 一律 6 位數字。設計稿上的 A7F9K3 是示意圖，不採用：現場是用唸的（「三二一 四五六」），
// 英數混用會有 O 跟 0、I 跟 1 的問題，而且手機鍵盤要切換。

export function isValidRoomCode(code: string): boolean {
  return new RegExp(`^\\d{${LIMITS.roomCodeLength}}$`).test(code);
}

/** 產生一組代碼。**正式建房時要在伺服器端產生並確認現存房間沒有重複**（靠 Mongo 的
 *  unique index），這支只負責產生候選值，不保證唯一。 */
export function generateRoomCode(random: () => number = Math.random): string {
  let code = "";
  for (let i = 0; i < LIMITS.roomCodeLength; i += 1) {
    code += Math.floor(random() * 10).toString();
  }
  return code;
}

/** 顯示用：把 123456 斷成 123 456，現場唸的時候比較不會漏字。 */
export function formatRoomCode(code: string): string {
  return isValidRoomCode(code) ? `${code.slice(0, 3)} ${code.slice(3)}` : code;
}

// ── 輸入驗證 ────────────────────────────────────────────────────────────
// 回傳 null 代表沒問題，回傳字串就是要顯示給使用者看的那句話。

export function validateRoomName(name: string): string | null {
  const trimmed = name.trim();
  if (trimmed.length < LIMITS.roomNameMinLength) return "請輸入房間名稱";
  if (trimmed.length > LIMITS.roomNameMaxLength) return `房間名稱最多 ${LIMITS.roomNameMaxLength} 個字`;
  return null;
}

export function validateNickname(nickname: string): string | null {
  const trimmed = nickname.trim();
  if (trimmed.length < LIMITS.nicknameMinLength) return "請輸入暱稱";
  if (trimmed.length > LIMITS.nicknameMaxLength) return `暱稱最多 ${LIMITS.nicknameMaxLength} 個字`;
  return null;
}

/** 密碼選填；有填就要是 4～6 位數字（依設計稿）。 */
export function validateRoomPassword(password: string | undefined): string | null {
  if (!password) return null;
  if (!/^\d+$/.test(password)) return "密碼只能是數字";
  if (password.length < LIMITS.passwordMinLength || password.length > LIMITS.passwordMaxLength) {
    return `密碼請輸入 ${LIMITS.passwordMinLength}～${LIMITS.passwordMaxLength} 位數字`;
  }
  return null;
}

export function validateCapacity(capacity: number): string | null {
  if (!Number.isInteger(capacity)) return "人數必須是整數";
  if (capacity < LIMITS.minCapacity || capacity > LIMITS.maxCapacity) {
    return `人數可選 ${LIMITS.minCapacity}～${LIMITS.maxCapacity} 人`;
  }
  return null;
}

/** 超過 30 人還沒實機壓測過（規劃書 18：P0 的驗收容量是單房 30 人）。不擋，但要講。 */
export function capacityWarning(capacity: number): string | null {
  return capacity > LIMITS.testedCapacity
    ? `超過 ${LIMITS.testedCapacity} 人尚未實機測試過，現場可能會卡`
    : null;
}

/** 同名暱稱要提示改名，但不強制擋——現場兩個「小明」是常態，加個後綴就好。 */
export function suggestUniqueNickname(nickname: string, existing: string[]): string {
  const base = nickname.trim();
  if (!existing.includes(base)) return base;
  for (let i = 2; i <= 99; i += 1) {
    const candidate = `${base}${i}`;
    if (!existing.includes(candidate)) return candidate;
  }
  return base;
}

// ── 參賽資格 ────────────────────────────────────────────────────────────

/** 誰算「本關的有效參賽者」。這個數字是分母：進度顯示（已作答 9/12）、提早結算的判斷、
 *  抽獎資格都用它，所以只能有一個定義。
 *
 *  - 純主持人（competing=false）不算，不占名額也不計分
 *  - 觀戰、投影不算
 *  - 已淘汰的不算（還能娛樂作答，但不計分、不入抽獎池）
 *  - **離線的算**：他還有席位，截止時按超時規則處理，不是當他不存在 */
export function eligibleMembers(members: Member[], eliminatedIds: string[] = []): Member[] {
  return members.filter(
    (m) =>
      (m.role === "player" || ((m.role === "host" || m.role === "cohost") && m.competing)) &&
      !eliminatedIds.includes(m.id),
  );
}

export function countEligible(members: Member[], eliminatedIds: string[] = []): number {
  return eligibleMembers(members, eliminatedIds).length;
}

// ── 分組 ────────────────────────────────────────────────────────────────

export function createTeam(order: number, name?: string): Team {
  const preset = TEAM_PRESETS[order % TEAM_PRESETS.length];
  return {
    id: `team-${order + 1}`,
    name: name ?? preset.name,
    colorId: preset.colorId,
    order,
  };
}

/** 依序平均分配：1,2,3,1,2,3… 人數除不盡時前面的隊多一個。 */
export function assignTeamsRoundRobin(memberIds: string[], teamIds: string[]): Record<string, string> {
  const result: Record<string, string> = {};
  if (teamIds.length === 0) return result;
  memberIds.forEach((id, index) => {
    result[id] = teamIds[index % teamIds.length];
  });
  return result;
}

/** 隨機平均分配。**要可重現**（測試要能驗），所以亂數來源是參數。 */
export function assignTeamsRandom(
  memberIds: string[],
  teamIds: string[],
  random: () => number = Math.random,
): Record<string, string> {
  const shuffled = [...memberIds];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return assignTeamsRoundRobin(shuffled, teamIds);
}

export interface StartCheckResult {
  ok: boolean;
  /** 不能開局的理由，要直接顯示給主持人看 */
  reasons: string[];
  /** 可以開局但要提醒的事（例如隊伍人數差很多） */
  warnings: string[];
}

/** 開局前檢查（規劃書 5.2）。團體賽：所有參賽者都要分組、至少兩支非空隊伍、不能有空隊。 */
export function checkCanStart(params: {
  mode: "solo" | "team";
  members: Member[];
  teams: Team[];
  capacity: number;
  questionsAvailable: number;
  questionCount: number;
}): StartCheckResult {
  const { mode, members, teams, capacity, questionsAvailable, questionCount } = params;
  const reasons: string[] = [];
  const warnings: string[] = [];
  const players = eligibleMembers(members);

  if (players.length < LIMITS.minCapacity) reasons.push(`至少要 ${LIMITS.minCapacity} 位參賽者才能開始`);
  if (players.length > capacity) reasons.push(`參賽人數超過房間上限 ${capacity} 人`);
  if (questionsAvailable < questionCount) reasons.push(`題庫只有 ${questionsAvailable} 題，不夠 ${questionCount} 題`);

  if (mode === "team") {
    const ungrouped = players.filter((m) => !m.teamId);
    if (ungrouped.length > 0) reasons.push(`還有 ${ungrouped.length} 位沒有分組`);

    const counts = teams.map((t) => players.filter((m) => m.teamId === t.id).length);
    const nonEmpty = counts.filter((c) => c > 0).length;
    if (nonEmpty < LIMITS.minTeams) reasons.push("團體賽至少要有兩支非空隊伍");
    if (teams.length > counts.filter((c) => c > 0).length) {
      const emptyTeams = teams.filter((t) => !players.some((m) => m.teamId === t.id));
      if (emptyTeams.length > 0) reasons.push(`${emptyTeams.map((t) => t.name).join("、")} 還沒有成員`);
    }

    const max = Math.max(...counts, 0);
    const min = Math.min(...counts.filter((c) => c > 0), max);
    // 人數差兩人以上就提示——原始值制度下，人多的隊天生有優勢（規劃書 5.2）。
    if (max - min >= 2) warnings.push(`隊伍人數相差 ${max - min} 人，建議改用比例制或調整分組`);
  }

  const warn = capacityWarning(capacity);
  if (warn) warnings.push(warn);

  return { ok: reasons.length === 0, reasons, warnings };
}
