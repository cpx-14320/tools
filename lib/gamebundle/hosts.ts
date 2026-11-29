// 主持權限（規劃書 3、12.1，加上「不要只有一支手機能主持」這個現場需求）。
//
// 為什麼要多主持人：主控的手機沒電、瀏覽器當掉、人跑去廁所——整場就卡住了。
// 所以開房的人可以在玩家名單上把其他人也設成主持，**同時可以有多位**，誰在線上誰就能操作。
//
// 三種身分（跟 Member.role 對應）：
//   owner  建房的人。永遠有主持權，不能被別人拔掉（避免互相解除權限）
//   cohost 房主指定的協同主持。能做的事跟房主一樣，但不能拔房主、不能解散房間
//   player 一般玩家。完全不能碰主持動作
//
// **伺服器端是唯一的裁判**：這支純函式在畫面與 API 各跑一次，畫面只負責不要顯示
// 按不了的按鈕，真正擋下來的是 API（規劃書 17.2：角色由已驗證的連線決定，
// 不採信 payload 自報的角色）。

import type { Member } from "./types";

/** 主持人可以做的事。拆得細是為了之後要給協同主持「只能做部分事」時不用改結構。 */
export type HostAction =
  /** 開始、暫停、繼續、提早結算、公布答案、下一關 */
  | "control-round"
  /** 跳到指定題數（含回到已經結算過的題） */
  | "jump-round"
  /** 改遊戲設定、題庫、秒數 */
  | "edit-config"
  /** 改分組、踢人、代答 */
  | "manage-members"
  /** 指定／解除協同主持 */
  | "manage-hosts"
  /** 抽獎、作廢重抽、改獎池 */
  | "manage-rewards"
  /** 結束整場、解散房間 */
  | "end-session";

const COHOST_FORBIDDEN: HostAction[] = ["end-session"];

export interface HostContext {
  /** 建房者的 member id */
  ownerMemberId: string;
  /** 被指定為協同主持的 member id */
  cohostMemberIds: string[];
}

export function isOwner(ctx: HostContext, memberId: string): boolean {
  return ctx.ownerMemberId === memberId;
}

export function isHost(ctx: HostContext, memberId: string): boolean {
  return isOwner(ctx, memberId) || ctx.cohostMemberIds.includes(memberId);
}

/** 這個人現在能不能做這個動作。 */
export function canDo(ctx: HostContext, memberId: string, action: HostAction): boolean {
  if (isOwner(ctx, memberId)) return true;
  if (!ctx.cohostMemberIds.includes(memberId)) return false;
  return !COHOST_FORBIDDEN.includes(action);
}

/** 指定協同主持。回傳新的 context 與一句給稽核紀錄用的描述。 */
export function grantCohost(ctx: HostContext, actorId: string, targetId: string): { ctx: HostContext; error: string | null } {
  if (!canDo(ctx, actorId, "manage-hosts")) return { ctx, error: "你沒有指定主持人的權限" };
  if (targetId === ctx.ownerMemberId) return { ctx, error: "房主本來就是主持人" };
  if (ctx.cohostMemberIds.includes(targetId)) return { ctx, error: "這個人已經是主持人了" };
  return { ctx: { ...ctx, cohostMemberIds: [...ctx.cohostMemberIds, targetId] }, error: null };
}

/** 解除協同主持。**房主不能被解除**，不然兩個人可以互相拔權限、最後沒人能主持。 */
export function revokeCohost(ctx: HostContext, actorId: string, targetId: string): { ctx: HostContext; error: string | null } {
  if (!canDo(ctx, actorId, "manage-hosts")) return { ctx, error: "你沒有調整主持人的權限" };
  if (targetId === ctx.ownerMemberId) return { ctx, error: "不能解除房主的主持權" };
  if (!ctx.cohostMemberIds.includes(targetId)) return { ctx, error: "這個人不是協同主持" };
  return { ctx: { ...ctx, cohostMemberIds: ctx.cohostMemberIds.filter((id) => id !== targetId) }, error: null };
}

/** 把房主讓給別人（原房主自動變成協同主持，不會突然失去所有權限）。 */
export function transferOwner(ctx: HostContext, actorId: string, targetId: string): { ctx: HostContext; error: string | null } {
  if (!isOwner(ctx, actorId)) return { ctx, error: "只有房主能轉移房主身分" };
  if (targetId === ctx.ownerMemberId) return { ctx, error: "他已經是房主了" };
  return {
    ctx: {
      ownerMemberId: targetId,
      cohostMemberIds: [...ctx.cohostMemberIds.filter((id) => id !== targetId), actorId],
    },
    error: null,
  };
}

/** 現在還有沒有「在線的主持人」。全部離線時畫面要提示，並讓還在線的協同主持接手
 *  （規劃書 5.1 的 30 秒重連緩衝之後）。 */
export function onlineHosts(ctx: HostContext, members: Member[]): Member[] {
  return members.filter((m) => isHost(ctx, m.id) && m.connection === "online");
}

export function hasOnlineHost(ctx: HostContext, members: Member[]): boolean {
  return onlineHosts(ctx, members).length > 0;
}

/** 玩家名單上那顆標記要顯示什麼。 */
export function hostLabel(ctx: HostContext, memberId: string): "房主" | "主持人" | null {
  if (isOwner(ctx, memberId)) return "房主";
  return ctx.cohostMemberIds.includes(memberId) ? "主持人" : null;
}
