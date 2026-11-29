// 倒數計時。**伺服器時間是唯一依據**（規劃書 6.1）：伺服器給 serverNow / opensAt /
// deadlineAt，前端用「校正後的時間」算剩幾秒，截止後伺服器一律拒收。
//
// 為什麼不能用前端的 Date.now()：現場十幾支手機的系統時間可以差到好幾分鐘（有人關掉
// 自動校時、有人在國外時區），用各自的本機時間算倒數，會出現「我這裡還有 5 秒，送出
// 卻說超時」。所以每次收到伺服器事件就更新一次偏移量，前端只拿它平滑地顯示。

export interface ClockOffset {
  /** 伺服器時間 − 本機時間（毫秒）。本機比較快就是負的 */
  offsetMs: number;
  /** 這次量測的往返時間，太大的量測可以丟掉 */
  roundTripMs: number;
}

/** 用一次請求的「送出時間、伺服器時間、收到時間」算偏移量。
 *  假設來回延遲對稱，伺服器產生回應的時刻大約是中點。 */
export function measureOffset(sentAt: number, serverNow: number, receivedAt: number): ClockOffset {
  const roundTripMs = Math.max(receivedAt - sentAt, 0);
  const midpoint = sentAt + roundTripMs / 2;
  return { offsetMs: serverNow - midpoint, roundTripMs };
}

/** 多次量測取中位數，比平均穩——偶爾一次卡住的請求會把平均拉歪。 */
export function medianOffset(samples: ClockOffset[]): number {
  if (samples.length === 0) return 0;
  const sorted = samples.map((s) => s.offsetMs).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

/** 校正後的「現在」。 */
export function serverNow(offsetMs: number, now: number = Date.now()): number {
  return now + offsetMs;
}

/** 還剩幾毫秒。永遠不會是負的。 */
export function remainingMs(deadlineAt: number, offsetMs: number, now: number = Date.now()): number {
  return Math.max(deadlineAt - serverNow(offsetMs, now), 0);
}

/** 畫面上顯示的秒數。**無條件進位**：剩 0.2 秒要顯示 1 而不是 0，
 *  顯示 0 卻還能按會讓人以為壞掉了；真正的截止由伺服器判。 */
export function remainingSeconds(deadlineAt: number, offsetMs: number, now: number = Date.now()): number {
  return Math.ceil(remainingMs(deadlineAt, offsetMs, now) / 1000);
}

/** 進度條用的比例（1 → 0）。 */
export function remainingRatio(
  opensAt: number,
  deadlineAt: number,
  offsetMs: number,
  now: number = Date.now(),
): number {
  const total = Math.max(deadlineAt - opensAt, 1);
  return Math.min(Math.max(remainingMs(deadlineAt, offsetMs, now) / total, 0), 1);
}

/** 暫停時伺服器存的是「剩餘毫秒」而不是截止時間，恢復時才換算回新的截止時間。 */
export function resumeDeadline(remaining: number, resumedAt: number): number {
  return resumedAt + Math.max(remaining, 0);
}

/** 格式化成 00:30。投影上的倒數要固定兩位數，不然數字跳動時整排會左右晃。 */
export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
