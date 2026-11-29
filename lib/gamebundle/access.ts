// 聚會遊戲室的入口管制——「要不要經過 tools」這個開關的全部邏輯都在這一支純函式裡。
//
// 為什麼要有這層：另外四個工具的規則都是「登入 ＋ 被勾選權限」才能用，但這個工具的
// 使用情境是聚餐現場，不可能叫十二個同事先註冊。所以三個入口各自可以設成三種嚴格度，
// 由管理後台切換（設定值存在 appSettings 集合，見 lib/gamebundle/settings.server.ts）。
//
// **權限不靠路由位置判斷，靠這支函式判。** 路由樹只有一棵（app/party/**），
// 開關改了不用搬檔案。畫面（layout）與 API route 各呼叫一次——只擋畫面不擋 API 等於沒擋。

/** 三種嚴格度 */
export type GateMode =
  /** 誰都能用，不需要帳號 */
  | "guest"
  /** 要登入，但不需要被勾選這個工具 */
  | "login"
  /** 要登入，而且要在 /admin 被勾選「聚會遊戲室」 */
  | "tool";

export type GateResult = "allow" | "need-login" | "need-permission";

/** 三個入口。投影（/display/[token]）不在這裡——它永遠是可撤銷的唯讀權杖，跟登入無關。 */
export interface GamebundleAccess {
  /** 加入房間、作答 */
  play: GateMode;
  /** 建立房間、主持控制台 */
  host: GateMode;
  /** 我的題庫（雲端保存；訪客一律只能用本機草稿） */
  banks: GateMode;
}

export type GateName = keyof GamebundleAccess;

/** 預設值：玩家免登入（這是這個工具存在的前提），開房要登入（避免陌生人在你的網域開房），
 *  題庫要登入（要存在帳號底下）。管理員可以在 /admin 改。 */
export const DEFAULT_ACCESS: GamebundleAccess = {
  play: "guest",
  host: "login",
  banks: "login",
};

/** 這支函式只看兩件事：這個入口要多嚴、這個人是誰。刻意不吃 SessionUser 整包，
 *  一來不用從 lib/auth（會連到 mongodb）import 任何東西，二來測試好寫。 */
export interface GateUser {
  /** 使用者被勾選的工具 ID 清單 */
  tools: string[];
}

export const TOOL_ID = "gamebundle";

export function checkGate(mode: GateMode, user: GateUser | null): GateResult {
  if (mode === "guest") return "allow";
  if (!user) return "need-login";
  if (mode === "login") return "allow";
  // mode === "tool"：isAdmin 不自動放行，跟另外四個工具同一套規則——admin 自己也要被勾選。
  return user.tools.includes(TOOL_ID) ? "allow" : "need-permission";
}

/** 畫面層用：擋下來時要導去哪裡。need-permission 不導頁，就地顯示 ToolAccessDenied。 */
export function loginRedirectFor(nextPath: string): string {
  return `/login?next=${encodeURIComponent(nextPath)}`;
}

/** 設定值可能來自資料庫（人改過、欄位可能缺或拼錯），一律先過這支正規化，
 *  不要讓畫面拿到 undefined 就當成 guest 放行。**看不懂的值一律往嚴格的那邊倒。** */
export function normalizeAccess(raw: unknown): GamebundleAccess {
  const value = (raw ?? {}) as Partial<Record<GateName, unknown>>;
  return {
    play: normalizeMode(value.play, DEFAULT_ACCESS.play),
    host: normalizeMode(value.host, DEFAULT_ACCESS.host),
    banks: normalizeMode(value.banks, DEFAULT_ACCESS.banks),
  };
}

function normalizeMode(raw: unknown, fallback: GateMode): GateMode {
  return raw === "guest" || raw === "login" || raw === "tool" ? raw : fallback;
}

/** 管理後台那三排膠囊的文案。畫面不要自己寫一份，不然後台寫「訪客可玩」、
 *  文件寫「開放」，講的是同一件事卻對不起來。 */
export const GATE_LABELS: Record<GateMode, string> = {
  guest: "免登入",
  login: "要登入",
  tool: "要權限",
};

export const GATE_DESCRIPTIONS: Record<GateName, { title: string; note: string }> = {
  play: { title: "加入房間與作答", note: "聚餐現場的玩家。設成「免登入」才能掃碼就玩。" },
  host: { title: "建立房間與主持", note: "開房的人。設成「要權限」就只有被勾選的帳號能開房。" },
  banks: { title: "我的題庫", note: "雲端題庫要存在帳號底下，訪客只有本機草稿。" },
};

/**
 * **改設定不踢人。** 已經在房間裡的人拿的是席位權杖，認權杖不認設定；
 * 否則活動進行到一半去後台點一下，全場的人同時被踢出去。
 *
 * 所以「加入」與「已在房間裡」是兩個不同的判斷：
 * - 加入（POST /api/gamebundle/rooms/:code/join）→ 走 checkGate
 * - 已在房間裡（作答、看快照）→ 只驗席位權杖，不再走 checkGate
 */
export function canActWithSeat(hasValidSeatToken: boolean): boolean {
  return hasValidSeatToken;
}
