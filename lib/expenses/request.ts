/** 記帳本請求共用處理；不自動重試寫入。未知結果保留同一個請求編號供手動重試。 */
export class ExpenseRequestError extends Error {
  constructor(message: string, public status = 0, public uncertain = false) { super(message); }
}

const listeners = new Set<(message: string) => void>();
export function subscribeExpenseErrors(listener: (message: string) => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function expenseErrorMessage(cause: unknown): string {
  return cause instanceof Error ? cause.message : "操作失敗，輸入已保留，請稍後再試";
}

/** 只在UI事件邊界捕捉；儲存函式本身維持throw，阻止後面的成功提示與關窗。 */
export function expenseEvent<Args extends unknown[]>(action: (...args: Args) => unknown): (...args: Args) => void {
  return (...args) => {
    try {
      void Promise.resolve(action(...args)).catch((cause) => { for (const listener of listeners) listener(expenseErrorMessage(cause)); });
    } catch (cause) { for (const listener of listeners) listener(expenseErrorMessage(cause)); }
  };
}

const requestKeys = new Map<string, string>();
type ExpenseRequestInit = RequestInit & { allowConflict?: boolean };

function successShape(path: string, data: Record<string, unknown>): boolean {
  const arrayRoutes: Record<string, string> = {
    "accounts": "accounts", "account-types": "accountTypes", "account-types/order": "accountTypes",
    "categories": "categories", "categories/order": "categories", "budgets": "rules", "transactions": "transactions",
    "transactions/bulk": "transactions", "transfers": "transfers", "goals": "goals", "recurring-rules": "rules",
  };
  if (arrayRoutes[path]) return Array.isArray(data[arrayRoutes[path]]);
  if (path === "ai/parse") return !!data.draft && typeof data.draft === "object";
  return Object.keys(data).length > 0;
}

export async function expenseFetch(url: string, init: ExpenseRequestInit = {}): Promise<Response> {
  const { allowConflict = false, ...options } = init;
  const method = (options.method ?? "GET").toUpperCase();
  const headers = new Headers(options.headers);
  const bookId = typeof document !== "undefined" ? document.querySelector<HTMLElement>("[data-expense-book-id]")?.dataset.expenseBookId : undefined;
  if (bookId) headers.set("X-Expense-Book-Id", bookId);
  let signature: string | undefined;
  if (method === "POST" && typeof options.body === "string") {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${method}\n${url}\n${options.body}`));
    signature = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (!requestKeys.has(signature)) {
      let saved: string | null = null;
      try { saved = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(`expenses:request:${signature}`) : null; } catch { /* 儲存被封鎖仍可使用目前頁面 */ }
      requestKeys.set(signature, saved && /^[a-f\d-]{36}$/i.test(saved) ? saved : crypto.randomUUID());
      try { if (typeof sessionStorage !== "undefined") sessionStorage.setItem(`expenses:request:${signature}`, requestKeys.get(signature)!); } catch { /* 同上 */ }
    }
    headers.set("Idempotency-Key", requestKeys.get(signature)!);
  }
  let response: Response;
  try {
    response = await fetch(url, { ...options, headers, signal: options.signal ?? AbortSignal.timeout(45_000) });
  } catch {
    throw new ExpenseRequestError(method === "GET" ? "連線中斷或逾時，請稍後重試" : "連線中斷或逾時，輸入已保留；重試會確認同一筆操作的結果", 0, method !== "GET");
  }
  const payload: unknown = await response.clone().json().catch(() => null);
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new ExpenseRequestError("伺服器回應無法讀取，輸入已保留，請重試或重新整理確認", response.status, method !== "GET");
  const data = payload as Record<string, unknown>;
  if (!response.ok && !(allowConflict && response.status === 409 && ("inUseCount" in data || "usage" in data))) {
    const message = typeof data.error === "string" ? data.error : response.status === 401 ? "登入已失效，請重新登入後再試" : "操作失敗，輸入已保留，請稍後再試";
    throw new ExpenseRequestError(message, response.status, response.status >= 500);
  }
  if (response.ok) {
    const path = url.split("?")[0].replace(/^\/api\/expenses\//, "");
    if (!successShape(path, data)) throw new ExpenseRequestError("伺服器回應不完整，輸入已保留，請重新整理確認", response.status, method !== "GET");
    if (signature) {
      requestKeys.delete(signature);
      try { if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(`expenses:request:${signature}`); } catch { /* 不影響成功結果 */ }
    }
  }
  return response;
}


/** 批次新增部分成功後保留回應；重試跳過已完成項目，成功或取消才清除。 */
export function createExpenseBatch() {
  const completed = new Map<string, Response>();
  let last: Response | undefined;
  return {
    async fetch(url: string, init: ExpenseRequestInit): Promise<Response> {
      const key = `${url}\n${String(init.body ?? "")}`;
      const previous = completed.get(key);
      if (previous) return previous.clone();
      try {
        const response = await expenseFetch(url, init);
        completed.set(key, response.clone());
        last = response.clone();
        return response;
      } catch (cause) {
        throw new ExpenseRequestError(`${completed.size ? `已有 ${completed.size} 筆完成，重試會跳過已完成項目。` : ""}${expenseErrorMessage(cause)}`);
      }
    },
    async latest<T>(): Promise<T | undefined> { return last ? await last.clone().json() as T : undefined; },
    clear() { completed.clear(); last = undefined; },
  };
}
