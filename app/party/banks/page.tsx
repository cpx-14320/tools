import { getSessionUser } from "@/lib/auth";
import { checkGate } from "@/lib/gamebundle/access";
import { getGamebundleSettings } from "@/lib/gamebundle/settings.server";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import { BanksView } from "./banks-view";

/** 我的題庫（設計稿 05）。
 *
 *  題庫是「要存在帳號底下」的東西（跨工具規則 4），所以 access.banks 預設是「要登入」。
 *  訪客仍然看得到這一頁，但只能編本機草稿、不能雲端保存——這比直接擋掉好：
 *  現場有人想臨時加兩題，不該因為沒帳號就完全做不到。 */
export const dynamic = "force-dynamic";

export default async function BanksPage() {
  const [{ access }, user] = await Promise.all([getGamebundleSettings(), getSessionUser()]);
  return <BanksView banks={DEMO_BANKS} canSaveCloud={checkGate(access.banks, user) === "allow"} />;
}
