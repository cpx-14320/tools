import { cache } from "react";
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import { getSessionUser, hasToolAccess } from "../auth";
import { resolveExpenseBookId } from "./book-source.server";
import { seedExpensesPresets } from "./presets.server";
import { settlePetRewards, todayInTaipei, type PetStateDTO } from "./pet.server";

/** 記帳本頁面在伺服器端讀資料前要先過的這一關：確認有登入、把新帳號的預設資料建好，
 *  然後回傳要用的 userId。
 *
 *  為什麼 page 自己也要建預設資料、而不是靠 layout——**Next 的 layout 跟 page 是平行
 *  算繪的**。layout 的 redirect 還沒生效時 page 已經在跑了，它 await 的 seedExpensesPresets
 *  更不會擋住 page 去讀資料。所以如果只在 layout 建預設分類，新帳號第一次進來會賽跑：
 *  page 可能在預設分類寫進去之前就讀完了，畫面上是一本空帳本，要重新整理才看得到東西。
 *
 *  用 cache() 包起來，一個請求只會真的跑一次：layout 跟每一頁都呼叫同一支。
 *
 *  沒登入用 redirect 而不是 throw：throw 會在每一個未登入的請求留下一筆錯誤堆疊，
 *  redirect 丟的是 Next 自己認得的訊號，跟 layout 導到同一個地方。
 *
 *  工具權限也在這裡擋：layout 雖然會把沒權限的人導回首頁，但 layout 跟 page 是平行
 *  算繪的，光靠 layout 擋不住 page 去讀資料、去建預設分類。兩邊用同一份判斷、導到
 *  同一個地方。 */
export const expensesUserId = cache(async (): Promise<ObjectId> => {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!hasToolAccess(user, "expenses")) redirect("/");
  const userId = new ObjectId(user.id);
  // 建預設資料是一個帳號一輩子一次的事，但它擋在每一頁讀資料的前面，所以要盡量不花
  // 時間。seedExpensesPresets 自己雖然會用 expenses.meta 的標記判斷「已經建過了」，
  // 那個判斷本身就是一趟 DB 來回（量到約 130ms，資料庫是遠端的）——每一次頁面算繪都
  // 付這個錢只為了得到「不用做」的答案太貴。這裡在行程記憶體裡記一份已經處理過的
  // userId，同一個 server 跑起來之後就只做第一次。
  //
  // 這個快取只會「漏掉該做的事」而不會「做錯事」：重開 server 就重新問一次（多一趟
  // 來回，然後還是什麼都不做），而標記一旦寫下去就不會再變回去，所以不存在快取過期
  // 的問題。
  if (!seeded.has(user.id)) {
    // 盡力而為：這一支失敗不該擋住頁面渲染——所以只有真的成功才記下來，失敗的話
    // 下一次請求會再試一次。
    await seedExpensesPresets(userId, { includeDemoData: false })
      .then(() => seeded.add(user.id))
      .catch(() => {});
  }
  return resolveExpenseBookId(userId);
});

/** 這個 server 行程裡已經確認建過預設資料的 userId。 */
const seeded = new Set<string>();

/** 養成固定以真實登入帳號讀取，與範例／個人帳本來源無關；只檢查孵化，不自動發幣。 */
export const expensesPetState = cache(async (): Promise<PetStateDTO | null> => {
  const user = await getSessionUser();
  if (!user || !hasToolAccess(user, "expenses")) return null;
  return settlePetRewards(new ObjectId(user.id), todayInTaipei()).catch(() => null);
});
