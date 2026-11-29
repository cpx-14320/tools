import { redirect } from "next/navigation";

/** 入口頁的工具卡連到這裡（/tools/gamebundle），但這個工具真正的路由樹在 /party——
 *  聚餐現場的玩家不一定有帳號，整棵樹不能掛在「一律要登入」的 /tools 底下
 *  （app/tools/layout.tsx 會擋）。
 *
 *  **所以這頁只做一件事：把從入口頁點進來的人（必定已登入）轉到 /party。**
 *  權限要不要擋由 appSettings 決定，不是由路由位置決定——管理後台改一個設定就生效，
 *  不用搬檔案。 */
export default function GamebundleToolEntry() {
  redirect("/party");
}
