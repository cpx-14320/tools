/** 聚會遊戲室（gamebundle）功能回歸測試——每次改完 lib/gamebundle/* 或素材清冊之後跑一次。
 *
 *  ## 這支測什麼、不測什麼
 *
 *  **只測純函式與靜態資料**：入口管制、房間代碼與輸入驗證、分組、計分、生命、排名、
 *  狀態機、猜拳、抽獎資格與抽樣、題庫驗證與快照、倒數換算、素材清冊。全部不用資料庫、
 *  不用 .env.local、不碰網路，跑兩秒。
 *
 *  **不測 UI**：版面、按鈕接到哪、文案清不清楚，一律要真的開瀏覽器走一遍
 *  （待驗清單在 docs/gamebundle/status.md）。
 *
 *  **不測真實多人同步**：那要三台裝置，而且要等階段 B 真的有伺服器才有東西可測。
 *
 *  ## 為什麼重點放在這幾段
 *
 *  這個工具最貴的錯誤不是算錯分，是**現場十二個人圍著看的時候出錯**：重複送出變成兩次
 *  得分、抽獎抽到同一個人兩次、公布之後還能暫停、投影上提前出現正解。這幾件事全部可以
 *  用純函式驗，所以這支把重點放在那裡——不是為了湊數量。
 *
 *  用法：
 *    npx tsx scripts/gamebundle-feature-check.mts
 *    npm run check:gamebundle
 *
 *  結束碼：全部通過 0，有任何一項失敗 1。詳細報告寫到
 *  scripts/.gamebundle-check-report.txt（已在 .gitignore）。
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { DEFAULT_ACCESS, checkGate, loginRedirectFor, normalizeAccess } from "../lib/gamebundle/access";
import {
  assignTeamsRandom,
  assignTeamsRoundRobin,
  capacityWarning,
  checkCanStart,
  countEligible,
  createTeam,
  formatRoomCode,
  generateRoomCode,
  isValidRoomCode,
  suggestUniqueNickname,
  validateCapacity,
  validateNickname,
  validateRoomName,
  validateRoomPassword,
} from "../lib/gamebundle/room";
import {
  applyLives,
  canSettleEarly,
  consensusWinners,
  drawerPoints,
  isFinished,
  rankPlayers,
  rankTeams,
  roundPoints,
  summarizeTeams,
  tiedLeaders,
} from "../lib/gamebundle/scoring";
import { acceptsAnswers, canTransitionRound, canTransitionSession, isRevealed, PLAYER_ERROR_TEXT, ERROR_CODES } from "../lib/gamebundle/state-machine";
import { reachedReplayLimit, resolveTieRound, runTieSeries, type TieCandidate } from "../lib/gamebundle/tie-break";
import { canDraw, eligibleFor, sample, shouldDrawAtRound, type LotteryCandidate } from "../lib/gamebundle/lottery";
import { buildRoundSnapshot, parseBankJson, sanitizeText, validateBank, validateQuestion } from "../lib/gamebundle/bank-schema";
import { formatCountdown, measureOffset, medianOffset, remainingRatio, remainingSeconds, resumeDeadline } from "../lib/gamebundle/clock";
import { ART_ASSETS, artSrc, pendingAssets, readyAssets } from "../lib/gamebundle/art-assets";
import { GAMES, findGame, gameFitsRoom, gamesInCategory } from "../lib/gamebundle/games";
import { DEFAULTS, LIMITS, TEAM_PRESETS, type Member, type PlayerState, type Question } from "../lib/gamebundle/types";
import { canDo, grantCohost, hasOnlineHost, isHost, onlineHosts, revokeCohost, transferOwner } from "../lib/gamebundle/hosts";
import {
  createProgress,
  jumpToRound,
  nextRound,
  parseProgress,
  recordLotteryWinner,
  roundDots,
  setPhase,
  settleRound,
  summarizeProgress,
} from "../lib/gamebundle/session-flow";
import {
  DEFAULT_POOL,
  consumePrize,
  drawFromPool,
  drawOdds,
  nextPrizeFor,
  prizesAvailableAt,
  remainingTotal,
  restorePrize,
  validatePrize,
  type RewardPool,
} from "../lib/gamebundle/rewards";
import {
  defaultConfig,
  describeConfig,
  estimateMinutes,
  stepDuration,
  stepLives,
  stepQuestionCount,
  validateConfig,
} from "../lib/gamebundle/game-config";
import {
  TEAM_NAME_MAX,
  addTeam,
  assignMember,
  recolorTeam,
  removeTeam,
  renameTeam,
  setCaptain,
  smallestTeam,
  teamBalance,
  validateTeamName,
} from "../lib/gamebundle/teams";
import {
  answerProgress,
  memberScoreRows,
  memberScores,
  settleAnswers,
  tallyVotes,
  teamScoreRows,
  type RoundAnswers,
} from "../lib/gamebundle/answers";
import { displayText, gap, space, spacing, teamColorHex, text } from "../components/gamebundle/theme";

// ── 小小的測試工具（跟另外三支同一套）────────────────────────────────────
const lines: string[] = [];
let passCount = 0;
let failCount = 0;

function log(s: string) {
  lines.push(s);
  console.log(s);
}

function section(title: string) {
  log("");
  log(`── ${title} ${"─".repeat(Math.max(0, 56 - title.length))}`);
}

function check(label: string, condition: boolean, detail?: string) {
  if (condition) {
    passCount += 1;
    log(`  ✓ ${label}`);
  } else {
    failCount += 1;
    log(`  ✗ ${label}${detail ? `：${detail}` : ""}`);
  }
}

function eq(label: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  check(label, ok, ok ? undefined : `得到 ${JSON.stringify(actual)}，預期 ${JSON.stringify(expected)}`);
}

/** 區塊丟例外不中斷整支，記成一項失敗繼續跑下一段。 */
function run(title: string, fn: () => void) {
  section(title);
  try {
    fn();
  } catch (error) {
    failCount += 1;
    log(`  ✗ 這一段丟了例外：${error instanceof Error ? error.message : String(error)}`);
  }
}

/** 可重現的亂數（線性同餘），讓抽樣與隨機分組測得了。 */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

// ── 1. 入口管制 ─────────────────────────────────────────────────────────
run("入口管制（要不要經過 tools）", () => {
  const guest = null;
  const user = { tools: ["expenses"] };
  const allowed = { tools: ["gamebundle"] };

  // 三種嚴格度 × 三種身分，九種組合全列
  eq("免登入 × 訪客", checkGate("guest", guest), "allow");
  eq("免登入 × 登入無權限", checkGate("guest", user), "allow");
  eq("免登入 × 登入有權限", checkGate("guest", allowed), "allow");
  eq("要登入 × 訪客", checkGate("login", guest), "need-login");
  eq("要登入 × 登入無權限", checkGate("login", user), "allow");
  eq("要登入 × 登入有權限", checkGate("login", allowed), "allow");
  eq("要權限 × 訪客", checkGate("tool", guest), "need-login");
  eq("要權限 × 登入無權限", checkGate("tool", user), "need-permission");
  eq("要權限 × 登入有權限", checkGate("tool", allowed), "allow");

  // 預設值：玩家免登入是這個工具存在的前提，改掉它要很明確
  eq("預設玩家免登入", DEFAULT_ACCESS.play, "guest");
  eq("預設建房要登入", DEFAULT_ACCESS.host, "login");
  eq("預設題庫要登入", DEFAULT_ACCESS.banks, "login");

  // 資料庫裡的值是人改過的，看不懂一律往嚴格的那邊倒（不可以變成「免登入」）
  eq("設定缺欄位時回預設", normalizeAccess({}), DEFAULT_ACCESS);
  eq("設定是 null 時回預設", normalizeAccess(null), DEFAULT_ACCESS);
  eq("設定有亂填的值時回預設", normalizeAccess({ play: "everyone" }).play, "guest");
  eq("設定可以被正確讀出來", normalizeAccess({ play: "tool", host: "tool", banks: "guest" }), {
    play: "tool",
    host: "tool",
    banks: "guest",
  });

  check("登入導向會帶 next", loginRedirectFor("/party/room/123456/lobby").includes(encodeURIComponent("/party/room/123456/lobby")));
});

// ── 2. 房間代碼與輸入驗證 ───────────────────────────────────────────────
run("房間代碼與輸入驗證", () => {
  eq("代碼長度就是設定的那個", LIMITS.roomCodeLength, 6);
  check("六位數字是合法代碼", isValidRoomCode("123456"));
  check("五位數字不合法", !isValidRoomCode("12345"));
  check("七位數字不合法", !isValidRoomCode("1234567"));
  check("英數混用不合法（設計稿的 A7F9K3 不採用）", !isValidRoomCode("A7F9K3"));
  check("帶空白不合法", !isValidRoomCode("123 456"));

  const random = seeded(42);
  const codes = Array.from({ length: 50 }, () => generateRoomCode(random));
  check("產生的代碼全部合法", codes.every(isValidRoomCode));
  eq("顯示時斷成兩段", formatRoomCode("123456"), "123 456");

  eq("房名空白要擋", validateRoomName("   ") !== null, true);
  eq("房名剛好上限可以", validateRoomName("名".repeat(LIMITS.roomNameMaxLength)), null);
  eq("房名超過上限要擋", validateRoomName("名".repeat(LIMITS.roomNameMaxLength + 1)) !== null, true);

  eq("暱稱空白要擋", validateNickname("") !== null, true);
  eq("暱稱上限內可以", validateNickname("快樂小熊"), null);

  eq("密碼不填可以（選填）", validateRoomPassword(undefined), null);
  eq("密碼四位數字可以", validateRoomPassword("1234"), null);
  eq("密碼六位數字可以", validateRoomPassword("123456"), null);
  eq("密碼三位要擋", validateRoomPassword("123") !== null, true);
  eq("密碼七位要擋", validateRoomPassword("1234567") !== null, true);
  eq("密碼有英文要擋", validateRoomPassword("12ab") !== null, true);

  eq("人數上限是 100（這次放寬的那個數字）", LIMITS.maxCapacity, 100);
  eq("2 人可以", validateCapacity(2), null);
  eq("100 人可以", validateCapacity(100), null);
  eq("1 人要擋", validateCapacity(1) !== null, true);
  eq("101 人要擋", validateCapacity(101) !== null, true);
  eq("小數要擋", validateCapacity(10.5) !== null, true);
  eq("30 人以內不提示", capacityWarning(30), null);
  check("超過 30 人會提示還沒實測", capacityWarning(31) !== null);

  eq("同名會自動加後綴", suggestUniqueNickname("小明", ["小明"]), "小明2");
  eq("沒撞名就原樣", suggestUniqueNickname("小華", ["小明"]), "小華");
  eq("連續撞名會往後找", suggestUniqueNickname("小明", ["小明", "小明2"]), "小明3");
});

// ── 3. 分組與開局檢查 ───────────────────────────────────────────────────
run("分組與開局檢查", () => {
  // 隊伍色：lib 的 id 與 theme 的色碼是兩份，少一邊色塊會變透明
  for (const preset of TEAM_PRESETS) {
    check(`隊伍色 ${preset.colorId} 在 theme 有對應色碼`, typeof teamColorHex[preset.colorId] === "string");
  }
  eq("隊伍色數量對得起來", Object.keys(teamColorHex).length, TEAM_PRESETS.length);
  eq("最多六隊", LIMITS.maxTeams, TEAM_PRESETS.length);

  const team = createTeam(0);
  eq("第一支隊伍的預設名稱", team.name, TEAM_PRESETS[0].name);

  const members = ["m1", "m2", "m3", "m4", "m5"];
  const assigned = assignTeamsRoundRobin(members, ["t1", "t2"]);
  eq("依序平均分配", assigned, { m1: "t1", m2: "t2", m3: "t1", m4: "t2", m5: "t1" });
  eq("沒有隊伍時不分配", assignTeamsRoundRobin(members, []), {});

  const randomAssign = assignTeamsRandom(members, ["t1", "t2"], seeded(7));
  eq("隨機分組每個人都有隊", Object.keys(randomAssign).length, members.length);
  const counts = ["t1", "t2"].map((t) => Object.values(randomAssign).filter((v) => v === t).length);
  check("隨機分組仍然平均（差不超過 1）", Math.abs(counts[0] - counts[1]) <= 1);

  const makeMember = (id: string, teamId: string | null, role: Member["role"] = "player", competing = true): Member => ({
    id,
    nickname: id,
    avatarId: "avatar-01",
    role,
    teamId,
    competing,
    ready: true,
    connection: "online",
  });

  const roster = [
    makeMember("host", null, "host", false),
    makeMember("p1", "t1"),
    makeMember("p2", "t1"),
    makeMember("p3", "t2"),
  ];

  eq("純主持人不算參賽者", countEligible(roster), 3);
  eq("淘汰的人不算在有效參賽者裡", countEligible(roster, ["p1"]), 2);

  const competingHost = [makeMember("host", "t1", "host", true), makeMember("p1", "t2")];
  eq("主持人選擇參賽時算一位", countEligible(competingHost), 2);

  const teams = [createTeam(0), createTeam(1)];
  teams[0].id = "t1";
  teams[1].id = "t2";

  const ok = checkCanStart({ mode: "team", members: roster, teams, capacity: 10, questionsAvailable: 10, questionCount: 10 });
  check("分好組就能開局", ok.ok, ok.reasons.join("、"));

  const withUngrouped = [...roster, makeMember("p4", null)];
  const ungrouped = checkCanStart({ mode: "team", members: withUngrouped, teams, capacity: 10, questionsAvailable: 10, questionCount: 10 });
  check("有人沒分組就不能開團體賽", !ungrouped.ok);

  const emptyTeam = checkCanStart({
    mode: "team",
    members: [makeMember("p1", "t1"), makeMember("p2", "t1")],
    teams,
    capacity: 10,
    questionsAvailable: 10,
    questionCount: 10,
  });
  check("有空隊就不能開局", !emptyTeam.ok);

  const notEnoughQuestions = checkCanStart({
    mode: "solo",
    members: roster,
    teams,
    capacity: 10,
    questionsAvailable: 3,
    questionCount: 10,
  });
  check("題庫不夠題數就不能開局", !notEnoughQuestions.ok);

  const lopsided = checkCanStart({
    mode: "team",
    members: [makeMember("p1", "t1"), makeMember("p2", "t1"), makeMember("p3", "t1"), makeMember("p4", "t2")],
    teams,
    capacity: 10,
    questionsAvailable: 10,
    questionCount: 10,
  });
  check("隊伍人數差兩人以上會提示公平性", lopsided.warnings.some((w) => w.includes("人數")));
});

// ── 4. 計分 ─────────────────────────────────────────────────────────────
run("計分與速度加成", () => {
  const opensAt = 1_000_000;
  const deadlineAt = opensAt + 20_000;

  eq("答錯 0 分", roundPoints({ correct: false, speedBonus: true, submittedAt: opensAt, opensAt, deadlineAt }), 0);
  eq(
    "不開速度加成就是滿分",
    roundPoints({ correct: true, speedBonus: false, submittedAt: deadlineAt, opensAt, deadlineAt }),
    DEFAULTS.correctPoints,
  );
  eq(
    "第一時間答對拿滿分",
    roundPoints({ correct: true, speedBonus: true, submittedAt: opensAt, opensAt, deadlineAt }),
    DEFAULTS.speedBase + DEFAULTS.speedBonusMax,
  );
  eq(
    "壓線答對拿保底分",
    roundPoints({ correct: true, speedBonus: true, submittedAt: deadlineAt, opensAt, deadlineAt }),
    DEFAULTS.speedBase,
  );
  eq(
    "一半時間答對拿一半加成",
    roundPoints({ correct: true, speedBonus: true, submittedAt: opensAt + 10_000, opensAt, deadlineAt }),
    DEFAULTS.speedBase + DEFAULTS.speedBonusMax / 2,
  );
  eq(
    "超過截止才到（時鐘偏差）不會變負分",
    roundPoints({ correct: true, speedBonus: true, submittedAt: deadlineAt + 5_000, opensAt, deadlineAt }),
    DEFAULTS.speedBase,
  );

  eq("畫家分數：三個人猜對", drawerPoints(3), 300);
  eq("畫家分數有上限", drawerPoints(50), DEFAULTS.drawerPointsMax);

  eq("默契：多數派", consensusWinners({ a: 5, b: 2, c: 1 }), ["a"]);
  eq("默契：並列最多票都算", consensusWinners({ a: 3, b: 3, c: 1 }), ["a", "b"]);
  eq("默契：沒有人投票就沒有多數派", consensusWinners({ a: 0, b: 0 }), []);
});

// ── 5. 生命與淘汰 ───────────────────────────────────────────────────────
run("生命、淘汰與結束條件", () => {
  const players: PlayerState[] = [
    { memberId: "p1", nickname: "p1", avatarId: "a", teamId: "t1", lives: 2, score: 0, streak: 0, eliminatedAtRound: null },
    { memberId: "p2", nickname: "p2", avatarId: "a", teamId: "t1", lives: 1, score: 0, streak: 0, eliminatedAtRound: null },
    { memberId: "p3", nickname: "p3", avatarId: "a", teamId: "t2", lives: 1, score: 0, streak: 0, eliminatedAtRound: null },
  ];

  const normal = applyLives({ players, correctIds: ["p1"], wrongIds: ["p2", "p3"] });
  eq("答對的人不扣命", normal.lives.p1, 2);
  eq("答錯扣一條", normal.lives.p2, 0);
  check("有人答對時不算全員答錯", !normal.allWrong);

  const allWrong = applyLives({ players, correctIds: [], wrongIds: ["p1", "p2", "p3"] });
  check("全員答錯時標記 allWrong", allWrong.allWrong);
  eq("全員答錯時 p2 不扣命", allWrong.lives.p2, 1);
  eq("全員答錯時 p1 不扣命", allWrong.lives.p1, 2);

  const teams = summarizeTeams({
    teams: [
      { teamId: "t1", name: "A", colorId: "yellow", initialMembers: 2 },
      { teamId: "t2", name: "B", colorId: "purple", initialMembers: 1 },
    ],
    players: [
      { ...players[0], score: 1000 },
      { ...players[1], score: 500, eliminatedAtRound: 2 },
      { ...players[2], score: 900 },
    ],
  });
  eq("隊伍總分是成員相加", teams[0].score, 1500);
  eq("淘汰的人不算存活", teams[0].alive, 1);

  const legacy = rankTeams(teams, { teamScoring: "legacy", lives: 1 });
  eq("原型相容：先比存活人數", legacy[0].teamId, "t1");

  const ratio = rankTeams(teams, { teamScoring: "ratio", lives: 1 });
  // t1 存活比例 1/2 = 0.5，t2 是 1/1 = 1 → 比例制下 t2 在前面
  eq("比例制：分母是開局人數", ratio[0].teamId, "t2");

  const tied = tiedLeaders(
    [
      { teamId: "t1", name: "A", colorId: "yellow", initialMembers: 3, alive: 2, score: 900 },
      { teamId: "t2", name: "B", colorId: "purple", initialMembers: 3, alive: 2, score: 900 },
      { teamId: "t3", name: "C", colorId: "green", initialMembers: 3, alive: 1, score: 900 },
    ],
    { teamScoring: "legacy", lives: 1 },
  );
  eq("同分的只有真的同分的那幾隊", tied.map((t) => t.teamId), ["t1", "t2"]);

  const ranked = rankPlayers(
    [
      { ...players[0], score: 300, eliminatedAtRound: 1 },
      { ...players[1], score: 100 },
      { ...players[2], score: 200, eliminatedAtRound: 3 },
    ],
    true,
  );
  eq("生存賽：還活著的排前面，即使分數比較低", ranked[0].memberId, "p2");
  eq("都被淘汰時撐比較久的排前面", ranked[1].memberId, "p3");

  eq(
    "只剩一隊就結束",
    isFinished({
      mode: "team",
      survival: true,
      roundIndex: 3,
      totalRounds: 10,
      players,
      teams: [
        { teamId: "t1", name: "A", colorId: "yellow", initialMembers: 2, alive: 2, score: 0 },
        { teamId: "t2", name: "B", colorId: "purple", initialMembers: 1, alive: 0, score: 0 },
      ],
    }).reason,
    "last-team",
  );
  eq(
    "題目跑完就結束",
    isFinished({ mode: "solo", survival: false, roundIndex: 10, totalRounds: 10, players, teams: [] }).reason,
    "rounds",
  );
  check(
    "中途不會提早結束",
    !isFinished({ mode: "solo", survival: false, roundIndex: 3, totalRounds: 10, players, teams: [] }).finished,
  );

  const answers = [
    { memberId: "p1", optionIds: ["a"], submittedAt: 1, state: "submitted" as const, points: 0 },
    { memberId: "p2", optionIds: ["b"], submittedAt: 2, state: "submitted" as const, points: 0 },
  ];
  check("所有有效參賽者都交了就能提早結算", canSettleEarly(answers, 2));
  check("還有人沒交就不能提早結算", !canSettleEarly(answers, 3));
  check("沒有有效參賽者時不會誤判成可以結算", !canSettleEarly([], 0));
});

// ── 6. 狀態機 ───────────────────────────────────────────────────────────
run("狀態機（重複點擊、重送封包）", () => {
  check("準備中可以開放作答", canTransitionRound("PREPARE", "OPEN"));
  check("作答中可以暫停", canTransitionRound("OPEN", "PAUSED"));
  check("暫停可以恢復", canTransitionRound("PAUSED", "OPEN"));
  check("作答中可以截止", canTransitionRound("OPEN", "LOCKED"));
  check("截止後不能回到作答中", !canTransitionRound("LOCKED", "OPEN"));
  check("公布後不能再暫停", !canTransitionRound("REVEALED", "PAUSED"));
  check("公布後可以進獎勵待處理", canTransitionRound("REVEALED", "REWARD_PENDING"));
  check("結束後不能再轉任何狀態", !canTransitionRound("COMPLETE", "OPEN"));
  check("不能跳過截止直接公布", !canTransitionRound("OPEN", "REVEALED"));

  check("只有作答中收答案", acceptsAnswers("OPEN"));
  check("暫停不收答案", !acceptsAnswers("PAUSED"));
  check("截止不收答案", !acceptsAnswers("LOCKED"));

  check("作答中還沒公布正解", !isRevealed("OPEN"));
  check("截止當下還沒公布正解", !isRevealed("LOCKED"));
  check("公布之後才算公開", isRevealed("REVEALED"));

  check("場次：草稿可以到準備好", canTransitionSession("DRAFT", "READY"));
  check("場次：結束後不能再進行", !canTransitionSession("FINISHED", "RUNNING"));

  const codes = Object.values(ERROR_CODES);
  check("每個錯誤碼都有玩家看得懂的句子", codes.every((code) => typeof PLAYER_ERROR_TEXT[code] === "string" && PLAYER_ERROR_TEXT[code].length > 0));
});

// ── 7. 猜拳決勝 ─────────────────────────────────────────────────────────
run("同分決勝（剪刀石頭布）", () => {
  const c = (id: string, hand: TieCandidate["hand"], timedOut = false): TieCandidate => ({ id, name: id, hand, timedOut });

  eq("石頭勝剪刀", resolveTieRound([c("a", "rock"), c("b", "scissors")]).winnerIds, ["a"]);
  eq("剪刀勝布", resolveTieRound([c("a", "scissors"), c("b", "paper")]).winnerIds, ["a"]);
  eq("布勝石頭", resolveTieRound([c("a", "paper"), c("b", "rock")]).winnerIds, ["a"]);

  const same = resolveTieRound([c("a", "rock"), c("b", "rock"), c("c", "rock")]);
  check("全部同拳要重賽", same.replay);
  eq("重賽時所有人都留著", same.winnerIds.length, 3);

  const three = resolveTieRound([c("a", "rock"), c("b", "paper"), c("c", "scissors")]);
  check("三種拳都有要重賽", three.replay);

  const twoKinds = resolveTieRound([c("a", "rock"), c("b", "rock"), c("c", "scissors")]);
  eq("兩種拳時勝出那邊全部晉級", twoKinds.winnerIds, ["a", "b"]);

  const withTimeout = resolveTieRound([c("a", "rock"), c("b", null, true)]);
  eq("超時的人失去資格", withTimeout.winnerIds, ["a"]);
  check("超時後只剩一人就不用重賽", !withTimeout.replay);

  const allTimeout = resolveTieRound([c("a", null, true), c("b", null, true)]);
  check("全員超時要重賽", allTimeout.replay);
  eq("全員超時沒有人晉級", allTimeout.winnerIds, []);

  check("還沒到重賽上限", !reachedReplayLimit(LIMITS.maxTieRounds - 1));
  check("到了重賽上限要停下來問主持人", reachedReplayLimit(LIMITS.maxTieRounds));

  const series = runTieSeries([
    [c("a", "rock"), c("b", "rock"), c("c", "rock")],
    [c("a", "rock"), c("b", "rock"), c("c", "scissors")],
    [c("a", "paper"), c("b", "rock")],
  ]);
  eq("一路打到剩一位", series.winnerIds, ["a"]);
  check("三輪之內結束，不用主持人介入", !series.needsHostDecision);
});

// ── 8. 抽獎 ─────────────────────────────────────────────────────────────
run("抽獎資格與抽樣", () => {
  const cand = (id: string, over: Partial<LotteryCandidate> = {}): LotteryCandidate => ({
    memberId: id,
    nickname: id,
    teamId: "t1",
    correct: true,
    score: 100,
    alive: true,
    wonBefore: false,
    eliminated: false,
    ...over,
  });

  const pool = [cand("a"), cand("b", { correct: false }), cand("c", { wonBefore: true }), cand("d", { eliminated: true })];

  eq(
    "答對者資格：排除答錯、已中獎、已淘汰",
    eligibleFor("correct", pool, { allowRepeatWinners: false }).map((c) => c.memberId),
    ["a"],
  );
  eq(
    "允許重複中獎時已中過的人回到池子裡",
    eligibleFor("correct", pool, { allowRepeatWinners: true }).map((c) => c.memberId),
    ["a", "c"],
  );
  eq(
    "最高分資格：同分並列全部入池",
    eligibleFor("top-score", [cand("a", { score: 500 }), cand("b", { score: 500 }), cand("c", { score: 100 })], {
      allowRepeatWinners: false,
    }).map((c) => c.memberId),
    ["a", "b"],
  );
  eq(
    "主持人指定只收指定的人",
    eligibleFor("manual", pool, { allowRepeatWinners: true, manualIds: ["b"] }).map((c) => c.memberId),
    ["b"],
  );
  eq("已淘汰的人永遠不入池", eligibleFor("survivors", [cand("d", { eliminated: true })], { allowRepeatWinners: true }).length, 0);

  const items = ["a", "b", "c", "d", "e"];
  const picked = sample(items, 3, seeded(99));
  eq("抽三個就是三個", picked.picked.length, 3);
  eq("同一次抽獎不會重複", new Set(picked.picked).size, 3);
  eq("夠抽就沒有缺額", picked.shortfall, 0);

  const over = sample(items, 8, seeded(5));
  eq("要的比池子多時只抽得到池子那麼多", over.picked.length, 5);
  eq("缺額要回報", over.shortfall, 3);

  const sameSeed1 = sample(items, 3, seeded(1234));
  const sameSeed2 = sample(items, 3, seeded(1234));
  eq("同一個亂數種子結果可重現（測試才驗得了）", sameSeed1.picked, sameSeed2.picked);

  const noOne = canDraw({ eligibleCount: 0, winnersWanted: 1, prize: { id: "p", name: "券", quantityTotal: 1, quantityRemaining: 1 } });
  check("沒有符合資格的人就不能抽", !noOne.ok);
  check("理由要講清楚是沒人符合", noOne.reason?.includes("資格") ?? false);

  const noStock = canDraw({ eligibleCount: 5, winnersWanted: 1, prize: { id: "p", name: "券", quantityTotal: 3, quantityRemaining: 0 } });
  check("沒有庫存就不能抽", !noStock.ok);
  check("理由要講清楚是發完了", noStock.reason?.includes("發完") ?? false);

  const partial = canDraw({ eligibleCount: 2, winnersWanted: 5, prize: { id: "p", name: "券", quantityTotal: 9, quantityRemaining: 9 } });
  eq("名額超過資格人數時只抽得出資格人數", partial.actualCount, 2);
  check("抽不滿要提示", partial.reason !== null);

  check("每關抽", shouldDrawAtRound("every", 3, [], false));
  check("指定關：有列到的要抽", shouldDrawAtRound("specific", 3, [1, 3, 5], false));
  check("指定關：沒列到的不抽", !shouldDrawAtRound("specific", 2, [1, 3, 5], false));
  check("整場結束抽：最後一關才抽", shouldDrawAtRound("final", 10, [], true));
  check("關閉時永遠不抽", !shouldDrawAtRound("off", 3, [1, 3], true));
});

// ── 9. 題庫 ─────────────────────────────────────────────────────────────
run("題庫驗證、匯入與開局快照", () => {
  const good: Question = {
    id: "q1",
    type: "single",
    prompt: "台灣最高的山是哪一座？",
    options: [
      { id: "a", text: "玉山" },
      { id: "b", text: "雪山" },
    ],
    correctOptionIds: ["a"],
    durationSeconds: 20,
    points: 1000,
  };

  eq("正常的題目沒有問題", validateQuestion(good, 1), []);
  check("題幹空白要擋", validateQuestion({ ...good, prompt: "  " }, 1).some((i) => i.field === "prompt"));
  check("選項文字空白要擋", validateQuestion({ ...good, options: [{ id: "a", text: "" }, { id: "b", text: "雪山" }] }, 1).some((i) => i.field === "options"));
  check(
    "選項重複要擋",
    validateQuestion({ ...good, options: [{ id: "a", text: "玉山" }, { id: "b", text: "玉山" }] }, 1).some((i) => i.field === "options"),
  );
  check("正解指向不存在的選項要擋", validateQuestion({ ...good, correctOptionIds: ["z"] }, 1).some((i) => i.field === "correctOptionIds"));
  check("單選題有兩個正解要擋", validateQuestion({ ...good, correctOptionIds: ["a", "b"] }, 1).some((i) => i.field === "correctOptionIds"));
  check("秒數太短要擋", validateQuestion({ ...good, durationSeconds: 3 }, 1).some((i) => i.field === "durationSeconds"));
  check("秒數太長要擋", validateQuestion({ ...good, durationSeconds: 300 }, 1).some((i) => i.field === "durationSeconds"));
  check(
    "投票題不可以有正解",
    validateQuestion({ ...good, type: "vote", correctOptionIds: ["a"] }, 1).some((i) => i.field === "correctOptionIds"),
  );
  eq("投票題沒有正解就沒問題", validateQuestion({ ...good, type: "vote", correctOptionIds: [] }, 1), []);

  check("空題庫要擋", validateBank({ id: "b", name: "x", category: "綜合常識", visibility: "private", schemaVersion: 1, questions: [] }).length > 0);

  eq("HTML 標籤會被清掉", sanitizeText("<img src=x onerror=alert(1)>玉山"), "玉山");
  eq("換行換成空白", sanitizeText("第一行\n第二行"), "第一行 第二行");
  eq("正常文字不受影響", sanitizeText("台灣最高的山是哪一座？"), "台灣最高的山是哪一座？");

  const parsed = parseBankJson(
    JSON.stringify({
      schemaVersion: 1,
      name: "<b>聚餐</b>題庫",
      questions: [{ prompt: "題目<script>x</script>", options: [{ text: "甲" }, { text: "乙" }], correctOptionIds: ["a"] }],
    }),
  );
  eq("匯入沒有錯誤", parsed.error, null);
  eq("匯入時題庫名稱也會清乾淨", parsed.bank?.name, "聚餐題庫");
  eq("沒有 id 的選項會自動補 a、b", parsed.bank?.questions[0].options.map((o) => o.id), ["a", "b"]);
  eq("沒有秒數時用預設", parsed.bank?.questions[0].durationSeconds, 20);
  check("不是 JSON 要回錯誤", parseBankJson("這不是 json").error !== null);
  check("沒有 questions 陣列要回錯誤", parseBankJson('{"name":"x"}').error !== null);

  const bankQuestions: Question[] = Array.from({ length: 5 }, (_, i) => ({ ...good, id: `q${i}`, prompt: `題目 ${i}` }));
  const snapshot = buildRoundSnapshot({
    questions: bankQuestions,
    count: 3,
    shuffleQuestions: false,
    shuffleOptions: false,
    allowRepeat: false,
    random: seeded(3),
  });
  eq("快照取出指定題數", snapshot.length, 3);
  eq("不打亂時順序照原本", snapshot.map((q) => q.id), ["q0", "q1", "q2"]);

  const notEnough = buildRoundSnapshot({
    questions: bankQuestions.slice(0, 2),
    count: 5,
    shuffleQuestions: false,
    shuffleOptions: false,
    allowRepeat: false,
    random: seeded(3),
  });
  eq("不允許重複時只取得到有的題數", notEnough.length, 2);

  const repeated = buildRoundSnapshot({
    questions: bankQuestions.slice(0, 2),
    count: 5,
    shuffleQuestions: false,
    shuffleOptions: false,
    allowRepeat: true,
    random: seeded(3),
  });
  eq("允許重複時補滿", repeated.length, 5);

  const shuffled = buildRoundSnapshot({
    questions: bankQuestions,
    count: 5,
    shuffleQuestions: true,
    shuffleOptions: false,
    allowRepeat: false,
    random: seeded(11),
  });
  eq("打亂之後題目一題都不會少", new Set(shuffled.map((q) => q.id)).size, 5);
});

// ── 10. 倒數 ────────────────────────────────────────────────────────────
run("倒數與時鐘校正", () => {
  const offset = measureOffset(1000, 1600, 1200);
  eq("往返 200ms 時偏移是 500", offset.offsetMs, 500);
  eq("往返時間算得對", offset.roundTripMs, 200);

  eq("取中位數（奇數筆）", medianOffset([{ offsetMs: 10, roundTripMs: 0 }, { offsetMs: 100, roundTripMs: 0 }, { offsetMs: 30, roundTripMs: 0 }]), 30);
  eq("沒有樣本時偏移是 0", medianOffset([]), 0);

  const now = 1_000_000;
  eq("剩餘秒數無條件進位", remainingSeconds(now + 200, 0, now), 1);
  eq("過了截止就是 0", remainingSeconds(now - 5000, 0, now), 0);
  // 偏移是「伺服器時間 − 本機時間」。本機跑快 3 秒（偏移 −3000）時，伺服器眼中的現在
  // 比本機早 3 秒，所以距離截止還有 13 秒而不是 10 秒——這正是不能用本機時間算倒數的理由。
  eq("本機跑快 3 秒時，剩餘時間要往回校正", remainingSeconds(now + 10_000, -3000, now), 13);
  eq("本機跑慢 3 秒時，剩餘時間要往前校正", remainingSeconds(now + 10_000, 3000, now), 7);

  eq("剛開始時比例是 1", remainingRatio(now, now + 20_000, 0, now), 1);
  eq("截止時比例是 0", remainingRatio(now, now + 20_000, 0, now + 20_000), 0);
  eq("一半時是 0.5", remainingRatio(now, now + 20_000, 0, now + 10_000), 0.5);

  eq("暫停恢復後的截止時間", resumeDeadline(8_000, 5_000), 13_000);
  eq("剩餘時間是負的也不會倒退", resumeDeadline(-100, 5_000), 5_000);

  eq("投影倒數固定兩位數", formatCountdown(30), "00:30");
  eq("超過一分鐘", formatCountdown(95), "01:35");
  eq("負數顯示 00:00", formatCountdown(-5), "00:00");
});

// ── 11. 遊戲目錄 ────────────────────────────────────────────────────────
run("遊戲目錄", () => {
  check("每款遊戲都有封面 art key", GAMES.every((g) => typeof g.coverKey === "string" && g.coverKey.length > 0));
  check("每款遊戲的封面 key 都在素材清冊裡", GAMES.every((g) => ART_ASSETS.some((a) => a.key === g.coverKey)));
  check("每款遊戲至少支援一種模式", GAMES.every((g) => g.modes.length > 0));
  check("人數下限不會大於上限", GAMES.every((g) => g.minPlayers <= g.maxPlayers));
  check("遊戲 id 不重複", new Set(GAMES.map((g) => g.id)).size === GAMES.length);
  eq("找得到知識大挑戰", findGame("quiz")?.name, "知識大挑戰");
  check("分類過濾：全部會回全部", gamesInCategory("all").length === GAMES.length);
  check("分類過濾：問答類只有問答", gamesInCategory("quiz").every((g) => g.category === "quiz"));

  const quiz = findGame("quiz")!;
  eq("人數剛好符合就沒有提示", gameFitsRoom(quiz, 8, "solo"), null);
  check("人太少會講", gameFitsRoom(quiz, 1, "solo") !== null);
  const drawing = findGame("drawing")!;
  check("超過這款遊戲的人數上限會講", gameFitsRoom(drawing, 50, "solo") !== null);

  // 還沒做好的遊戲一定要標出來，不然現場點了才發現沒反應
  check("還沒做的遊戲 status 不是 ready", GAMES.filter((g) => g.priority !== "P0").every((g) => g.status !== "ready"));
});

// ── 12. 素材清冊 ────────────────────────────────────────────────────────
run("素材清冊（缺圖清單）", () => {
  const publicDir = join(process.cwd(), "public");

  check("art key 不重複", new Set(ART_ASSETS.map((a) => a.key)).size === ART_ASSETS.length);
  check("路徑不重複", new Set(ART_ASSETS.map((a) => a.path)).size === ART_ASSETS.length);
  check("每一項都有尺寸說明（美術要照著做）", ART_ASSETS.every((a) => a.spec.length > 0));
  check("每一項都有用途說明", ART_ASSETS.every((a) => a.usage.length > 0));
  check("每一項都有替代圖示（還沒做好時畫面才不會破）", ART_ASSETS.every((a) => a.fallbackIcon.length > 0));
  check("路徑一律在 /gamebundle/ 底下", ART_ASSETS.every((a) => a.path.startsWith("/gamebundle/")));

  // ready 的一定要存在：少一張就是破圖
  for (const asset of readyAssets()) {
    check(`素材存在：${asset.path}`, existsSync(join(publicDir, asset.path.replace(/^\//, ""))));
  }

  // pending 的一定要不存在：存在代表圖做好了卻忘了把 status 改成 ready，
  // 畫面還在顯示替代色塊（這種錯沒有任何錯誤訊息，只會「看起來就是沒換圖」）
  const forgotten = pendingAssets().filter((a) => existsSync(join(publicDir, a.path.replace(/^\//, ""))));
  check(
    "沒有「圖放了卻還標 pending」的素材",
    forgotten.length === 0,
    forgotten.map((a) => `${a.path} 要把 status 改成 ready`).join("、"),
  );

  eq("pending 的素材拿不到路徑（畫面會走替代樣式）", artSrc(pendingAssets()[0]?.key ?? "nope"), null);
  eq("不存在的 key 回 null", artSrc("這個key不存在"), null);

  log("");
  log(`  目前還缺 ${pendingAssets().length} 個素材（清單見報告最後面）`);
});

// ── 13. 主持權限（多位主持人） ──────────────────────────────────────────
run("主持權限", () => {
  const ctx = { ownerMemberId: "owner", cohostMemberIds: ["co1"] };

  check("房主是主持人", isHost(ctx, "owner"));
  check("協同主持也是主持人", isHost(ctx, "co1"));
  check("一般玩家不是", !isHost(ctx, "p1"));
  check("房主什麼都能做", canDo(ctx, "owner", "end-session"));
  check("協同主持能控制回合", canDo(ctx, "co1", "control-round"));
  check("協同主持能跳題", canDo(ctx, "co1", "jump-round"));
  check("協同主持不能解散整場", !canDo(ctx, "co1", "end-session"));
  check("一般玩家不能控制回合", !canDo(ctx, "p1", "control-round"));

  const granted = grantCohost(ctx, "owner", "p1");
  eq("房主可以指定新的協同主持", granted.ctx.cohostMemberIds, ["co1", "p1"]);
  check("一般玩家不能指定主持人", grantCohost(ctx, "p1", "p2").error !== null);
  check("重複指定會被擋", grantCohost(granted.ctx, "owner", "p1").error !== null);

  const revoked = revokeCohost(ctx, "owner", "co1");
  eq("可以解除協同主持", revoked.ctx.cohostMemberIds, []);
  check("**房主不能被解除**（不然會互相拔權限，最後沒人能主持）", revokeCohost(ctx, "co1", "owner").error !== null);

  const transferred = transferOwner(ctx, "owner", "co1");
  eq("轉移房主之後新房主是對的", transferred.ctx.ownerMemberId, "co1");
  check("原房主自動變成協同主持，不會突然沒權限", transferred.ctx.cohostMemberIds.includes("owner"));
  check("不是房主不能轉移房主", transferOwner(ctx, "co1", "p1").error !== null);

  const members: Member[] = [
    { id: "owner", nickname: "房主", avatarId: "a", role: "host", teamId: null, competing: false, ready: true, connection: "offline" },
    { id: "co1", nickname: "協同", avatarId: "a", role: "player", teamId: null, competing: true, ready: true, connection: "online" },
    { id: "p1", nickname: "玩家", avatarId: "a", role: "player", teamId: null, competing: true, ready: true, connection: "online" },
  ];
  eq("線上主持人只算真的在線的", onlineHosts(ctx, members).map((m) => m.id), ["co1"]);
  check("房主離線但協同在線時，還有人能主持", hasOnlineHost(ctx, members));
  check("全部主持人離線時要抓得出來", !hasOnlineHost({ ownerMemberId: "owner", cohostMemberIds: [] }, members));
});

// ── 14. 場次進度（跳題、重整接得回去） ──────────────────────────────────
run("場次進度與跳題", () => {
  const config = { ...defaultConfig("quiz"), questionCount: 5 };
  const questionIds = ["q1", "q2", "q3", "q4", "q5"];
  const base = createProgress({ sessionId: "s1", roomCode: "123456", config, now: 1000, actor: "owner" });

  eq("剛建立時還沒開始", base.roundIndex, 0);
  eq("建立會留一筆事件", base.events.length, 1);

  const first = jumpToRound(base, 1, questionIds, { actor: "owner", now: 2000 });
  eq("跳到第 1 題沒有錯誤", first.error, null);
  eq("roundIndex 變成 1", first.progress.roundIndex, 1);
  eq("會新增一筆紀錄", first.progress.records.length, 1);
  eq("每次異動 version 都會加一（之後就是樂觀鎖的依據）", first.progress.version, base.version + 1);

  check("不能跳到第 0 題", jumpToRound(base, 0, questionIds, { actor: "owner" }).error !== null);
  check("不能跳到超過題數的題", jumpToRound(base, 99, questionIds, { actor: "owner" }).error !== null);
  check("題號不是整數要擋", jumpToRound(base, 2.5, questionIds, { actor: "owner" }).error !== null);
  check("已經在這一題而且還在作答中時，再跳一次會被擋", jumpToRound(first.progress, 1, questionIds, { actor: "owner" }).error !== null);

  const settled = settleRound(first.progress, { correctMemberIds: ["p1", "p2"], wrongMemberIds: ["p3"] }, { actor: "owner", now: 3000 });
  eq("結算會寫進最後一筆紀錄", settled.progress.records[0].correctMemberIds, ["p1", "p2"]);
  eq("結算後階段是 REVEALED", settled.progress.phase, "REVEALED");

  const replay = jumpToRound(settled.progress, 1, questionIds, { actor: "owner", now: 4000 });
  eq("跳回玩過的題會多一筆紀錄，舊的留著", replay.progress.records.length, 2);
  eq("第二次玩的 attempt 是 2", replay.progress.records[1].attempt, 2);
  eq("舊紀錄的答對名單沒有被蓋掉", replay.progress.records[0].correctMemberIds, ["p1", "p2"]);
  check("跳題一定要留事件（現場會有人問分數怎麼變了）", replay.progress.events.some((e) => e.type === "round-jump"));

  const last = jumpToRound(base, 5, questionIds, { actor: "owner" }).progress;
  const finished = nextRound(last, questionIds, { actor: "owner" });
  check("跑完最後一題就結束", finished.progress.finished);
  eq("結束後階段是 COMPLETE", finished.progress.phase, "COMPLETE");
  check("結束之後不能再換階段", setPhase(finished.progress, "OPEN", { actor: "owner" }).error !== null);

  const withWinner = recordLotteryWinner(settled.progress, "p1", { actor: "owner" });
  eq("抽獎得主記在這一關", withWinner.progress.records[0].lotteryWinnerId, "p1");
  check("同一關不能抽兩次", recordLotteryWinner(withWinner.progress, "p2", { actor: "owner" }).error !== null);

  const summary = summarizeProgress(replay.progress);
  eq("摘要：玩過 1 題", summary.playedRounds, 1);
  eq("摘要：重玩 1 題", summary.replayedRounds, 1);

  const dots = roundDots(replay.progress, 5);
  eq("圓點：目前這一題", dots[0], "current");
  eq("圓點：還沒玩的是 pending", dots[4], "pending");

  // 重新整理接得回去：存成 JSON 再讀回來要一模一樣
  const restored = parseProgress(JSON.parse(JSON.stringify(replay.progress)));
  eq("存成 JSON 再讀回來，進度一樣", restored?.roundIndex, replay.progress.roundIndex);
  eq("紀錄筆數也一樣", restored?.records.length, replay.progress.records.length);
  eq("壞掉的資料回 null（寧可重開一場，也不要半截狀態）", parseProgress({ sessionId: 1 }), null);
  eq("null 也回 null", parseProgress(null), null);
});

// ── 15. 房間獎池 ────────────────────────────────────────────────────────
run("房間專屬獎池", () => {
  const pool: RewardPool = {
    roomCode: "123456",
    ...DEFAULT_POOL,
    prizes: [
      { id: "p1", name: "頭獎耳機", tier: "grand", quantityTotal: 1, quantityRemaining: 1, eligibleRounds: [] },
      { id: "p2", name: "飲料券", tier: "normal", quantityTotal: 5, quantityRemaining: 2, eligibleRounds: [] },
      { id: "p3", name: "最後一關專用", tier: "second", quantityTotal: 1, quantityRemaining: 1, eligibleRounds: [10] },
    ],
  };

  eq("剩餘總數", remainingTotal(pool), 4);
  eq("第 3 關拿得到的獎品不含「只在第 10 關」的那個", prizesAvailableAt(pool, 3).map((p) => p.id), ["p1", "p2"]);
  eq("第 10 關就拿得到", prizesAvailableAt(pool, 10).map((p) => p.id), ["p1", "p3", "p2"]);
  eq("等級高的先抽", nextPrizeFor(pool, 3)?.id, "p1");

  const consumed = consumePrize(pool, "p2", 1);
  eq("扣庫存", consumed.pool.prizes[1].quantityRemaining, 1);
  check("扣超過剩餘量要擋（庫存不可以變負的）", consumePrize(pool, "p1", 2).error !== null);
  check("扣不存在的獎品要擋", consumePrize(pool, "nope").error !== null);

  const restored = restorePrize(consumed.pool, "p2", 1);
  eq("作廢回補", restored.pool.prizes[1].quantityRemaining, 2);
  const overRestored = restorePrize(pool, "p1", 5);
  eq("回補不會超過總數（重複按作廢不能憑空生出庫存）", overRestored.pool.prizes[0].quantityRemaining, 1);

  const odds = drawOdds(pool, 10, 3);
  eq("機率表只列得到的獎品", odds.length, 2);
  eq("1 份 ÷ 10 人 = 10%", Math.round(odds[0].percent), 10);
  eq("沒有候選人時沒有機率可算", drawOdds(pool, 0, 3).length, 0);

  const candidates: LotteryCandidate[] = ["a", "b", "c"].map((id) => ({
    memberId: id,
    nickname: id,
    teamId: null,
    correct: true,
    score: 100,
    alive: true,
    wonBefore: false,
    eliminated: false,
  }));
  const outcome = drawFromPool({ pool, candidates, roundIndex: 3, random: seeded(2024) });
  eq("抽出一位", outcome.winners.length, 1);
  eq("抽的是等級最高的獎品", outcome.prize?.id, "p1");
  eq("同一個種子結果可重現", drawFromPool({ pool, candidates, roundIndex: 3, random: seeded(2024) }).winners[0].memberId, outcome.winners[0].memberId);
  check("沒有候選人時不抽", drawFromPool({ pool, candidates: [], roundIndex: 3, random: seeded(1) }).error !== null);
  check(
    "獎池空了不抽",
    drawFromPool({ pool: { ...pool, prizes: [] }, candidates, roundIndex: 3, random: seeded(1) }).error !== null,
  );

  eq("獎品名稱空白要擋", validatePrize({ name: " ", quantityTotal: 1 }) !== null, true);
  eq("數量 0 要擋", validatePrize({ name: "獎品", quantityTotal: 0 }) !== null, true);
  eq("正常的獎品沒問題", validatePrize({ name: "飲料券", quantityTotal: 5 }), null);
});

// ── 16. 遊戲設定（秒數自訂） ────────────────────────────────────────────
run("遊戲設定與秒數", () => {
  eq("預設每題 20 秒", defaultConfig().durationSeconds, DEFAULTS.durationSeconds);
  eq("＋ 一次 5 秒", stepDuration(20, 1), 25);
  eq("− 一次 5 秒", stepDuration(20, -1), 15);
  eq("不會低於下限", stepDuration(LIMITS.minDurationSeconds, -1), LIMITS.minDurationSeconds);
  eq("不會超過上限", stepDuration(LIMITS.maxDurationSeconds, 1), LIMITS.maxDurationSeconds);
  eq("非 5 的倍數會先對齊", stepDuration(18, 1), 20);

  eq("題數 ＋1", stepQuestionCount(10, 1, 50), 11);
  eq("題數受題庫數量限制", stepQuestionCount(3, 1, 3), 3);
  eq("題數不會小於 1", stepQuestionCount(1, -1, 50), 1);
  eq("生命上限", stepLives(LIMITS.maxLives, 1), LIMITS.maxLives);

  const config = { ...defaultConfig(), questionCount: 10, durationSeconds: 15 };
  eq("設定正常時沒有問題", validateConfig(config, 10), []);
  check("題庫不夠會抓出來", validateConfig(config, 3).some((i) => i.field === "questionsAvailable"));
  check("秒數超界會抓出來", validateConfig({ ...config, durationSeconds: 1 }, 10).some((i) => i.field === "durationSeconds"));

  check("設定摘要帶得到秒數", describeConfig(config).includes("15 秒"));
  const estimate = estimateMinutes(config, false);
  check("預估時間是正的且 min ≤ max", estimate.min > 0 && estimate.min <= estimate.max);
  const withLottery = estimateMinutes(config, true);
  check("有抽獎時預估時間比較長", withLottery.max > estimate.max);
});

// ── 17. 分組管理（建隊、改名、搬人） ───────────────────────────────────
run("分組管理", () => {
  const member = (id: string, teamId: string | null, role: Member["role"] = "player", competing = true): Member => ({
    id,
    nickname: id,
    avatarId: "avatar-01",
    role,
    teamId,
    competing,
    ready: true,
    connection: "online",
  });

  const teams = [createTeam(0, "客服隊"), createTeam(1, "行銷隊")];
  const members = [member("host", null, "host", false), member("p1", teams[0].id), member("p2", teams[0].id), member("p3", null)];

  // 隊名
  eq("正常隊名沒問題", validateTeamName("資訊隊", teams), null);
  check("空隊名要擋", validateTeamName("   ", teams) !== null);
  check("太長的隊名要擋", validateTeamName("名".repeat(TEAM_NAME_MAX + 1), teams) !== null);
  check("跟別隊同名要擋（現場會喊錯隊）", validateTeamName("客服隊", teams) !== null);
  eq("改自己的名字不算重複", validateTeamName("客服隊", teams, teams[0].id), null);

  // 建隊
  const added = addTeam(teams, members);
  eq("新增一隊", added.teams.length, 3);
  check("新隊的顏色沒跟現有的撞", new Set(added.teams.map((t) => t.colorId)).size === added.teams.length);
  const full = Array.from({ length: LIMITS.maxTeams }, (_, i) => createTeam(i));
  check(`超過 ${LIMITS.maxTeams} 隊要擋`, addTeam(full, members).error !== null);

  // 刪隊：人要退回未分組，不是跟著消失
  const removed = removeTeam(added.teams, members, teams[0].id);
  eq("刪掉一隊", removed.teams.length, 2);
  eq(
    "**隊裡的人退回未分組，不會消失**",
    removed.members.filter((m) => ["p1", "p2"].includes(m.id)).map((m) => m.teamId),
    [null, null],
  );
  eq("人數本身沒有變少", removed.members.length, members.length);
  check(`至少要 ${LIMITS.minTeams} 隊，刪到剩一隊要擋`, removeTeam(teams, members, teams[0].id).error === null ? false : true);

  // 改名、換色
  const renamed = renameTeam(teams, members, teams[0].id, "資訊隊");
  eq("改名成功", renamed.teams[0].name, "資訊隊");
  check("改成跟別隊同名要擋", renameTeam(teams, members, teams[0].id, "行銷隊").error !== null);

  const recolored = recolorTeam(teams, members, teams[0].id, "green");
  eq("換色成功", recolored.teams[0].colorId, "green");
  check("換成別隊在用的顏色要擋（顏色是現場最快的辨識方式）", recolorTeam(teams, members, teams[0].id, teams[1].colorId).error !== null);
  check("不存在的顏色要擋", recolorTeam(teams, members, teams[0].id, "rainbow").error !== null);

  // 搬人
  const moved = assignMember(teams, members, "p3", teams[1].id);
  eq("把未分組的人放進隊伍", moved.members.find((m) => m.id === "p3")?.teamId, teams[1].id);
  const out = assignMember(teams, members, "p1", null);
  eq("移出隊伍", out.members.find((m) => m.id === "p1")?.teamId, null);
  check("純主持人不用分隊", assignMember(teams, members, "host", teams[0].id).error !== null);
  check("放進不存在的隊伍要擋", assignMember(teams, members, "p3", "nope").error !== null);

  // 隊長
  const captain = setCaptain(teams, members, teams[0].id, "p1");
  eq("指定隊長", captain.teams[0].captainMemberId, "p1");
  check("隊長只能從這一隊裡選", setCaptain(teams, members, teams[0].id, "p3").error !== null);

  // 分組狀況
  const players = members.filter((m) => m.role === "player");
  const balance = teamBalance(teams, players);
  eq("未分組人數", balance.ungrouped.length, 1);
  check("有人沒分組時要提示", balance.warning?.includes("沒有分組") ?? false);
  eq("人最少的隊是行銷隊（0 人）", smallestTeam(teams, players)?.id, teams[1].id);

  const even = teamBalance(teams, [member("a", teams[0].id), member("b", teams[1].id)]);
  eq("都分好了就沒有提示", even.warning, null);
  eq("人數一樣時差距是 0", even.spread, 0);

  const lopsided = teamBalance(teams, [
    member("a", teams[0].id),
    member("b", teams[0].id),
    member("c", teams[0].id),
    member("d", teams[1].id),
  ]);
  eq("人數差 2 人", lopsided.spread, 2);
  check("人數差太多要提示公平性", lopsided.warning?.includes("相差") ?? false);

  const emptyTeam = teamBalance(teams, [member("a", teams[0].id)]);
  check("有空隊要提示", emptyTeam.warning?.includes("還沒有成員") ?? false);
});

// ── 18. 作答與結算（真玩家的答案） ──────────────────────────────────────
run("作答與結算", () => {
  const players: Member[] = ["a", "b", "c", "d"].map((id) => ({
    id,
    nickname: id.toUpperCase(),
    avatarId: "avatar-01",
    role: "player",
    teamId: id === "a" || id === "b" ? "team-1" : "team-2",
    competing: true,
    ready: true,
    connection: "online",
  }));
  const ids = players.map((p) => p.id);

  const answers: RoundAnswers = {
    a: { optionId: "x", at: 1 },
    b: { optionId: "x", at: 2 },
    c: { optionId: "y", at: 3 },
    // d 沒作答
  };

  eq("作答進度的分母是有效參賽者", answerProgress(answers, ids), { answered: 3, eligible: 4 });
  eq("不在名單裡的答案不算（已經被移出房間的人）", answerProgress(answers, ["a", "d"]), { answered: 1, eligible: 2 });

  const quiz = settleAnswers({ answers, eligibleIds: ids, correctOptionIds: ["x"] });
  eq("答對名單", quiz.correctMemberIds, ["a", "b"]);
  eq("沒作答的算答錯（超時規則）", quiz.wrongMemberIds, ["c", "d"]);
  eq("沒作答的另外列出來", quiz.unansweredIds, ["d"]);

  // 投票題：沒有正解，跟多數派一樣就得分
  const vote = settleAnswers({ answers, eligibleIds: ids, correctOptionIds: [], majorityWins: true });
  eq("投票題比多數派", vote.correctMemberIds, ["a", "b"]);
  eq("少數派與沒投的算答錯", vote.wrongMemberIds, ["c", "d"]);

  // 同票時每個並列選項都算多數派（跟 consensusWinners 同一條規則）
  const tieVote = settleAnswers({
    answers: { a: { optionId: "x", at: 1 }, b: { optionId: "y", at: 1 } },
    eligibleIds: ["a", "b"],
    correctOptionIds: [],
    majorityWins: true,
  });
  eq("同票時兩邊都算多數派", tieVote.correctMemberIds, ["a", "b"]);

  const noneVote = settleAnswers({ answers: {}, eligibleIds: ids, correctOptionIds: [], majorityWins: true });
  eq("沒有人投票時沒有多數派", noneVote.correctMemberIds, []);
  eq("沒有人投票時全部算答錯", noneVote.wrongMemberIds, ids);

  eq("票數統計", tallyVotes(answers, ids), { x: 2, y: 1 });

  // 分數一律從已結算的紀錄算，不另外維護一份分數表
  const records = [
    { roundIndex: 1, questionId: "q1", phase: "REVEALED" as const, attempt: 1, answeredCount: 4, correctMemberIds: ["a", "b"], wrongMemberIds: ["c", "d"], lotteryWinnerId: null, settledAt: 1 },
    { roundIndex: 2, questionId: "q2", phase: "REVEALED" as const, attempt: 1, answeredCount: 4, correctMemberIds: ["a"], wrongMemberIds: ["b", "c", "d"], lotteryWinnerId: null, settledAt: 2 },
  ];
  eq("答對一題一千分，答兩題兩千", memberScores(records), { a: 2000, b: 1000 });

  const rows = teamScoreRows({
    teams: [
      { id: "team-1", name: "一隊", colorId: "yellow", order: 0 },
      { id: "team-2", name: "二隊", colorId: "purple", order: 1 },
    ],
    members: players,
    records,
    lives: { a: 2, b: 0, c: 1, d: 1 },
    survival: true,
  });
  eq("隊伍分數是成員分數加總", rows.map((r) => [r.name, r.score]), [["一隊", 3000], ["二隊", 0]]);
  eq("分數高的排前面", rows[0].teamId, "team-1");
  eq("生存賽的存活人數看生命值（B 已淘汰）", rows[0].alive, 1);
  eq("總人數不因淘汰縮減", rows[0].total, 2);

  const noSurvival = teamScoreRows({
    teams: [{ id: "team-1", name: "一隊", colorId: "yellow", order: 0 }],
    members: players,
    records,
    lives: {},
    survival: false,
  });
  eq("積分賽沒有淘汰，全部算存活", noSurvival[0].alive, 2);

  const solo = memberScoreRows({ members: players, records });
  eq("個人排名", solo.map((r) => [r.member.id, r.score]), [["a", 2000], ["b", 1000], ["c", 0], ["d", 0]]);
});

// ── 19. 設計系統守則 ────────────────────────────────────────────────────
run("設計系統守則（間距與字級）", () => {
  const dirs = [
    join(process.cwd(), "components", "gamebundle"),
    join(process.cwd(), "app", "party"),
    join(process.cwd(), "app", "display"),
  ];

  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.tsx?$/.test(path)) files.push(path);
    }
  };
  for (const dir of dirs) walk(dir);

  check("掃得到檔案（路徑沒寫錯）", files.length > 10, `只找到 ${files.length} 個`);

  // 間距一律 4 的倍數：Tailwind 的半階（gap-1.5＝6px、p-2.5＝10px）不准出現。
  // 負位移（-right-1）不在此限，那是裝飾性的重疊不是間距。
  const halfStep = /(^|[^-\w])(gap-x|gap-y|gap|px|py|pt|pb|pl|pr|p|mx|my|mt|mb|ml|mr|space-x|space-y)-\d*\.5(?![\w.])/;
  const halfStepFiles = files.filter((f) => halfStep.test(readFileSync(f, "utf8")));
  check(
    "沒有半階間距（gap-1.5／p-2.5 這種 6、10px 的縫）",
    halfStepFiles.length === 0,
    halfStepFiles.map((f) => f.replace(process.cwd(), "")).join("、"),
  );

  // 字級只能用 theme.ts 那兩張表裡的階。**允許清單是從 theme 自己算出來的**，
  // 不是在測試裡抄一份數字——要加新尺寸就得先加進 theme，這條才會跟著放行。
  const allowedPx = new Set<number>();
  for (const value of [...Object.values(text), ...Object.values(displayText)]) {
    for (const match of value.matchAll(/text-\[(\d+)px\]/g)) allowedPx.add(Number(match[1]));
  }
  const offenders: string[] = [];
  for (const file of files) {
    if (file.endsWith(join("gamebundle", "theme.ts"))) continue; // 表本身就是來源
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/text-\[(\d+)px\]/g)) {
      const px = Number(match[1]);
      if (!allowedPx.has(px)) offenders.push(`${file.replace(process.cwd(), "")} 的 ${px}px`);
    }
  }
  check("沒有 token 以外的字級", offenders.length === 0, offenders.join("、"));
  check("字級表裡有大數字與題幹兩階", "numeric" in text && "prompt" in text);

  // 間距 token 自己也要在階上
  const scaleValues = Object.values(space);
  check("間距階全部是 4 的倍數", scaleValues.every((v) => v % 4 === 0), scaleValues.join("、"));
  eq("間距階就是 4/8/12/16/24/32", scaleValues, [4, 8, 12, 16, 24, 32]);
  check("gap 別名全部指到 gap 階", Object.values(spacing).every((v) => Object.values(gap).includes(v as never)));

  // 兩張字級表的 key 要一一對應，不然元件 size="display" 時會拿到 undefined
  const mobileKeys = Object.keys(text).sort();
  const displayKeys = Object.keys(displayText).sort();
  eq("手機與投影兩張字級表的 key 一樣", mobileKeys, displayKeys);
});

// ── 收尾 ────────────────────────────────────────────────────────────────
section("結果");
log(`  通過 ${passCount} 項，失敗 ${failCount} 項`);

if (pendingAssets().length > 0) {
  log("");
  log("── 還缺的素材（給美術／codex 的清單）───────────────────────────");
  for (const asset of pendingAssets()) {
    log(`  ${asset.path}`);
    log(`      尺寸：${asset.spec}`);
    log(`      用途：${asset.usage}`);
  }
}

writeFileSync(join(process.cwd(), "scripts", ".gamebundle-check-report.txt"), lines.join("\n"), "utf8");
process.exit(failCount > 0 ? 1 : 0);
