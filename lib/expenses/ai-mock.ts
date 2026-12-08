import { categoryPath, topLevelCategories, subCategoriesOf, type CategoryDTO, type CategoryKind } from "./categories";
import { isValidISODate } from "./csv";
import { matchKeywordCategories } from "./ai-keywords";
import type { AiDraftItemDTO } from "./ai-drafts";

/** 內建規則解析：只供使用者選擇內建時呼叫，不影響BYOK結果；有歧義時保留待確認。 */

/** 可以記帳的分類（葉節點）：沒有子分類的大分類 ＋ 所有子分類。
 *
 *  有子分類的大分類本身不能直接記帳（見 categories.ts 的 needsSubcategory），所以不管是
 *  假解析還是之後真的呼叫模型，能選的範圍都只有這一份。 */
export function leafCategories(categories: CategoryDTO[], kind?: CategoryKind): CategoryDTO[] {
  const out: CategoryDTO[] = [];
  for (const parent of topLevelCategories(categories, kind)) {
    const subs = subCategoriesOf(categories, parent.id);
    if (subs.length === 0) out.push(parent);
    else out.push(...subs);
  }
  return out;
}

/** 把一句話切成「一筆一筆」。中文的逗號、頓號、分號、換行都算分隔。
 *
 *  **夾在數字中間的逗號不算分隔**：「加油 1,200 元」是千分位，照一般規則切會變成
 *  「加油 1」跟「200 元」兩筆帳——金額還只剩 1。 */
function splitFragments(text: string): string[] {
  return text
    .split(/[、;；\n]+|(?<![0-9０-９])[，,]|[，,](?![0-9０-９])/)
    .map((s) => s?.trim() ?? "")
    .filter(Boolean);
}

/** 抓出這一段裡的金額，連同它在原文的位置一起回傳。
 *
 *  **取最後一個數字**——「午餐 2 個便當 240」要的是 240 不是 2。
 *
 *  **後面接著英文或數字的不算**：3C、24h、iPhone 15 這種是名稱的一部分，不是金額。
 *
 *  **要回傳位置**，是因為備註要把金額那幾個字拿掉（見 noteFromFragment）。用字串比對
 *  去刪的話，「7-11 買東西 50」會把 7 跟 11 一起刪掉，剩下一句「- 買東西」。 */
function extractAmount(fragment: string): { amount: number; start: number; end: number } | null {
  // 全形數字也收（手機輸入法很容易打出「５０」），逗號分隔的千分位算同一個數字。
  const normalized = fragment.normalize("NFKC");
  if (["711", "55688"].includes(normalized.trim())) return null;
  const ignored = [...normalized.matchAll(/7[- ]11|7-eleven|50嵐|85度c|iphone\s*\d+|\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d+(?:個|杯|份|張|罐|包|件|瓶|顆|筆|次|天|月|年)/gi)];
  const matches = [...normalized.matchAll(/\d+(?:,\d{3})*(?:\.\d{1,2})?(?![\da-z])/gi)];
  for (const match of matches.reverse()) {
    if (ignored.some(range => match.index >= range.index && match.index < range.index + range[0].length)) continue;
    if (match[0] === "55688" && !/元|塊|金額|薪|收入|支出|費用|付款|總計/.test(fragment)) continue;
    const amount = Number(match[0].normalize("NFKC").replace(/[,，]/g, ""));
    if (Number.isFinite(amount) && amount > 0) {
      return { amount, start: match.index, end: match.index + match[0].length };
    }
  }
  return null;
}

/** 今天往前第 n 天。 */
function shiftDays(todayISO: string, days: number): string {
  const d = new Date(`${todayISO}T00:00:00`);
  d.setDate(d.getDate() - days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** 從句子裡認日期。只認最常用的幾個相對說法——假解析不需要做到真模型那麼完整，
 *  但「昨天」這種一定要會，不然使用者第一次試就覺得它很笨。 */
function extractDate(fragment: string, todayISO: string): string {
  const explicit = /(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(fragment);
  if (explicit) { const date = `${explicit[1]}-${explicit[2].padStart(2,"0")}-${explicit[3].padStart(2,"0")}`; if (isValidISODate(date)) return date; }
  if (/大前天/.test(fragment)) return shiftDays(todayISO, 3);
  if (/前天|前日/.test(fragment)) return shiftDays(todayISO, 2);
  if (/昨天|昨日/.test(fragment)) return shiftDays(todayISO, 1);
  return todayISO;
}

/** 一天裡的時段 → 餐別。只有「餐飲」這種照時段分子項目的分類用得上。 */
const MEAL_BY_TIME: { pattern: RegExp; sub: string }[] = [
  { pattern: /早上|上午|早餐|早午餐/, sub: "早餐" },
  { pattern: /中午|午餐|午飯/, sub: "午餐" },
  { pattern: /晚上|晚餐|晚飯|宵夜|傍晚/, sub: "晚餐" },
];

/** 把一個「候選分類名稱」對到這個使用者實際有的分類。
 *
 *  **大分類底下還有子項目時，不會隨便挑一個頂著。** 那會產生「自信地猜錯」——
 *  「麥當勞 89」被歸成餐飲›早餐、「捷運 32」被歸成大眾交通›月票，使用者在待確認區
 *  掃過去很可能就直接確認掉了。
 *
 *  **但也不會就此丟掉已經知道的事**：判得出大分類、只是挑不出子項目時，大分類會當成
 *  「提示」回傳（hint）。待確認區拿它把那個大分類先展開，使用者點一下子項目就好，不用
 *  從十幾個大分類重找一次。分類本身依舊算「未分類」，一樣擋住寫入——範圍縮小了，但
 *  決定還是使用者自己做的。
 *
 *  餐別是例外：句子裡有「中午」「晚上」這種時段詞時，那就是真的知道是哪一餐，
 *  不是用猜的。 */
function resolveCategoryName(
  name: string,
  fragment: string,
  leaves: CategoryDTO[],
  categories: CategoryDTO[],
): { category: CategoryDTO | null; hint: CategoryDTO | null } {
  const leaf = leaves.find((c) => c.name === name);
  if (leaf) return { category: leaf, hint: null };

  const parent = categories.find((c) => !c.parentId && c.name === name);
  if (!parent) return { category: null, hint: null };
  const subs = subCategoriesOf(categories, parent.id);
  if (subs.length === 0) return { category: parent, hint: null };

  for (const { pattern, sub } of MEAL_BY_TIME) {
    if (!pattern.test(fragment)) continue;
    const hit = subs.find((s) => s.name === sub);
    if (hit) return { category: hit, hint: null };
  }
  return { category: null, hint: parent };
}

/** 猜這一段屬於哪個分類。兩個階段：
 *
 *  1. **關鍵字字典**（ai-keywords.ts）——「全家便當」「星巴克」「捷運」這種日常用詞跟
 *     店名，字面上跟分類名稱一點都不像，但其實最常出現。字典把它們對到候選分類名稱，
 *     再去比對這個使用者實際有哪些分類。
 *  2. **字面比對**——字典沒收的詞，退回「這段文字裡有沒有出現分類名稱」。
 *
 *  兩階段都配不到就回 null（未分類），讓待確認區擋住寫入、由使用者自己選。配錯比配不到
 *  糟糕得多：配不到至少看得見，配錯卻可能被直接確認掉。
 *
 *  回傳的 hint 是「只差子項目」的那個大分類，見 resolveCategoryName。 */
function guessCategory(
  fragment: string,
  leaves: CategoryDTO[],
  categories: CategoryDTO[],
): { category: CategoryDTO | null; hint: CategoryDTO | null } {
  // 字典跟字面兩條路都可能只拿到 hint（比如「麥當勞」→ 餐飲）。先記起來，繼續試後面的
  // 候選：說不定下一個候選就是一個沒有子項目、配得起來的分類。
  let hint: CategoryDTO | null = null;

  // 1. 關鍵字字典。候選由具體排到通用（例如 ["午餐", "餐飲"]），取第一個這個使用者
  //    真的有的分類。
  for (const name of matchKeywordCategories(fragment)) {
    const r = resolveCategoryName(name, fragment, leaves, categories);
    if (r.category) return { category: r.category, hint: null };
    hint = hint ?? r.hint;
  }

  // 2. 字面比對：長的分類名稱優先，「大眾交通」要比「交通」先中。
  const bySpecificity = [...leaves].sort((a, b) => b.name.length - a.name.length);
  for (const c of bySpecificity) {
    if (c.name && fragment.includes(c.name)) return { category: c, hint: null };
  }
  for (const parent of [...categories.filter((c) => !c.parentId)].sort((a, b) => b.name.length - a.name.length)) {
    if (parent.name && fragment.includes(parent.name)) {
      const r = resolveCategoryName(parent.name, fragment, leaves, categories);
      if (r.category) return { category: r.category, hint: null };
      hint = hint ?? r.hint;
    }
  }
  return { category: null, hint };
}

/** 把一次猜測的結果攤成草稿那三個欄位。文字解析跟發票解析共用，省得兩邊各寫一次
 *  （以前發票那邊漏掉 aiGuess，同一筆資料在兩條路徑上長得不一樣）。 */
function draftCategoryFields(
  { category, hint }: ReturnType<typeof guessCategory>,
  categories: CategoryDTO[],
): Pick<AiDraftItemDTO, "categoryId" | "categoryHintId" | "aiGuess"> {
  return {
    categoryId: category?.id ?? null,
    categoryHintId: hint?.id,
    // 只猜到大分類時也記下來（帶個問號），之後回頭看才分得出「完全不知道」跟
    // 「知道是飲食、只是不知道哪一餐」。
    aiGuess: category ? categoryPath(categories, category.id) : hint ? `${hint.name} › ?` : undefined,
  };
}

/** 一張發票的分類：**每個品名各自判，全部一致才採用**。
 *
 *  一張發票只會變成一筆帳（見 parse route 的說明），所以分類只有一個。以前的做法是把
 *  所有品名接成一行字丟進 mockParse，等於「整串裡第一個中的關鍵字說了算」——買了可樂
 *  跟衛生紙的那張發票會被很有自信地歸成「飲料」。
 *
 *  改成逐項判、意見不一致就回未分類：使用者在待確認區自己選一次，比幫他選錯好。 */
export function guessInvoiceCategory(
  names: string[],
  categories: CategoryDTO[],
): ReturnType<typeof draftCategoryFields> {
  const leaves = leafCategories(categories);
  const guesses = names.map((name) => guessCategory(name, leaves, categories));
  const first = guesses[0];
  if (first && guesses.every((g) => g.category?.id === first.category?.id && g.hint?.id === first.hint?.id)) {
    return draftCategoryFields(first, categories);
  }
  return { categoryId: null };
}

/** 一次最多認幾筆。防呆用，不是遊戲規則——貼一整個月的帳單進來，回應會大到不好處理，
 *  而且待確認區一次要確認五十筆也不是好體驗。 */
export const AI_MAX_ITEMS = 20;

/** 這一段文字要變成「名稱（備註）」時，先把「已經由別的欄位表達過的詞」拿掉。
 *
 *  **為什麼**：打「午餐小火鍋200」解析出來的那一列，左邊已經寫著分類「餐飲 › 午餐」、
 *  右邊寫著日期跟金額，備註再寫一次「午餐小火鍋」就是同一件事講兩遍，而且那三個字會
 *  一路被寫進消費紀錄，之後在明細頁看到的每一筆午餐都叫「午餐○○」。拿掉之後剩「小火鍋」
 *  ——真正只有使用者自己知道、別的欄位放不下的那部分。
 *
 *  **只拿掉三類詞**，不是看到分類名稱就刪：
 *  1. 金額（本來就有）——**按位置刪掉那幾個字**，不是刪掉所有數字，不然「7-11」「50嵐」
 *     「iPhone 15」這種名稱裡的數字會一起不見。
 *  2. 日期詞（昨天、前天…）——列上已經有日期欄。
 *  3. **餐別**（早餐/午餐/晚餐，以及對到同一餐的時段詞「中午」「晚上」），而且**只有在
 *     這一筆真的被分到那一餐時**才拿掉。
 *
 *  第 3 點刻意不放寬成「所有分類名稱」：「電影院看電影350」被分到娛樂 › 電影，把所有
 *  「電影」都刪掉會剩下「院看」。餐別特別適用是因為它同時是子分類名稱、又是中文裡
 *  講一筆飯錢時幾乎一定會先講的那兩個字。
 *
 *  全部拿掉之後變成空字串是正常的（「午餐200」）：畫面上備註空著會自動顯示分類名稱
 *  （見 ai-draft-list.tsx），不會變成一列沒有標題的東西。 */
function noteFromFragment(fragment: string, money: { start: number; end: number }, category: CategoryDTO | null): string {
  // 金額後面那個「元」「塊」也一起拿掉，不然會剩一個孤零零的量詞。
  let note = `${fragment.slice(0, money.start)}${fragment.slice(money.end).replace(/^\s*(元|塊錢|塊)/, "")}`;
  note = note.replace(/大前天|前天|前日|昨天|昨日|今天|今日/g, "");
  if (category) {
    for (const { pattern, sub } of MEAL_BY_TIME) {
      if (sub !== category.name) continue;
      note = note.replace(new RegExp(pattern.source, "g"), "");
    }
  }
  // 中間被挖空之後可能留下連續空白（「吃 50 元 便當」），收成一個。
  return note.replace(/\s+/g, " ").trim();
}

export function mockParse(text: string, categories: CategoryDTO[], todayISO: string): AiDraftItemDTO[] {
  // 支出跟收入一起找。收支方向由「配到哪個分類」決定，不是另外問一次——多問一次就多
  // 一個會答錯的地方，而且使用者會先被迫自己做一次分類判斷，那正是 AI 該做的事。
  const items: AiDraftItemDTO[] = [];
  for (const fragment of splitFragments(text.normalize("NFKC"))) {
    const money = extractAmount(fragment);
    if (!money) continue; // 沒有金額就不是一筆帳
    const uncertain = /退款|退貨|退費|退刷|刷退|轉帳|轉給|匯款|提款|提領|儲值|充值|借款|借錢|還款|還錢|代墊|分攤|報帳|房貸|車貸|學貸|貸款|帳單總額|信用卡繳款|信用卡還款/.test(fragment);
    const incomeCue = /收入|薪水|薪資|月薪|獎金|年終|分紅|股利|股息|配息|利息|退稅|接案|稿費|補助|紅包收入|端午禮金|中秋禮金|聖誕禮金|生日禮金/.test(fragment);
    const expenseCue = /支出|花了|花費|付款|支付|繳費|買了|消費|送紅包/.test(fragment);
    const scoped = incomeCue && !expenseCue ? categories.filter(c => c.kind === "收入") : expenseCue && !incomeCue ? categories.filter(c => c.kind === "支出") : categories;
    const guess = uncertain || (incomeCue && expenseCue) ? { category: null, hint: null } : guessCategory(fragment, leafCategories(scoped), scoped);
    // 名稱＝這一段扣掉「金額、日期、已經變成分類的餐別」之後剩下的字，見 noteFromFragment。
    const note = noteFromFragment(fragment, money, guess.category);
    items.push({
      key: `${items.length}-${Math.random().toString(36).slice(2, 8)}`,
      ...draftCategoryFields(guess, categories),
      amount: money.amount,
      date: extractDate(fragment, todayISO),
      note: note || undefined,
      state: "pending",
    });
    if (items.length >= AI_MAX_ITEMS) break;
  }
  return items;
}
