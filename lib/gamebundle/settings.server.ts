import { cache } from "react";
import { getDb } from "../mongodb";
import { DEFAULT_ACCESS, normalizeAccess, TOOL_ID, type GamebundleAccess } from "./access";

/** 工具層級的設定。**不是存在 toolsRegistry**——lib/mongodb.ts 的 ensureIndexes 每次
 *  getDb() 都把 lib/tools-registry.ts 整包 `$set` 回 toolsRegistry，管理員在後台改的值
 *  下一個請求就會被 seed 蓋掉。所以另開一個 appSettings 集合，一個工具一份文件，
 *  以後別的工具要加設定也放這裡。 */
export const APP_SETTINGS_COLLECTION = "appSettings";

export interface GamebundleSettings {
  access: GamebundleAccess;
  updatedAt?: Date;
  updatedBy?: string;
}

export const DEFAULT_SETTINGS: GamebundleSettings = { access: DEFAULT_ACCESS };

/**
 * 讀設定。用 cache() 包起來：一次頁面請求裡 layout 與 page 是各自算繪的，
 * 兩邊都要知道「現在要不要擋」，沒有快取就會查兩次。
 *
 * **資料庫掛掉時回預設值而不是丟例外**：這個工具的預設是「玩家免登入」，退回預設只是
 * 讓現場照常玩得下去；反過來讓整頁 500，聚餐就直接中斷了。真正不能漏的是寫入端的
 * 權限檢查（API route），那邊不吃這套。
 */
export const getGamebundleSettings = cache(async (): Promise<GamebundleSettings> => {
  try {
    const db = await getDb();
    const doc = await db.collection(APP_SETTINGS_COLLECTION).findOne({ _id: TOOL_ID as never });
    if (!doc) return DEFAULT_SETTINGS;
    return {
      access: normalizeAccess((doc as { access?: unknown }).access),
      updatedAt: (doc as { updatedAt?: Date }).updatedAt,
      updatedBy: (doc as { updatedBy?: string }).updatedBy,
    };
  } catch (error) {
    console.warn("[gamebundle] 讀不到 appSettings，先用預設值：", error);
    return DEFAULT_SETTINGS;
  }
});

export async function saveGamebundleAccess(access: GamebundleAccess, updatedBy: string): Promise<void> {
  const db = await getDb();
  await db
    .collection(APP_SETTINGS_COLLECTION)
    .updateOne(
      { _id: TOOL_ID as never },
      { $set: { access: normalizeAccess(access), updatedAt: new Date(), updatedBy } },
      { upsert: true },
    );
}
