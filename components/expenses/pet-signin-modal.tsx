"use client";

import { PetModal, PetModalButton } from "./pet-modal";
import { ICON_PATHS } from "./icon-paths";
import { petIllustrated } from "./pet-help-theme";
import { SIGNIN_STREAK_CAP, signinCoins } from "@/lib/expenses/pet";

/** 只顯示當輪進度；獎勵統一由正式規則計算，不另寫一套數字。 */
function DayTile({ day, state }: { day: number; state: "signed" | "today" | "future" }) {
  const label = state === "signed" ? "已簽到" : state === "today" ? "今日" : "未簽到";
  const appearance = state === "signed" ? petIllustrated.daySigned : state === "today" ? petIllustrated.dayToday : petIllustrated.dayFuture;
  return (
    <div className={`${petIllustrated.dayTile} ${appearance}`}>
      <span className="rounded-full bg-[#F1E7FD] px-2 py-0.5 text-xs font-medium">第 {day} 天</span>
      <span className="flex items-center justify-center gap-1 whitespace-nowrap text-base font-bold tabular-nums">
        <span aria-hidden className="size-6 shrink-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${ICON_PATHS.petHelpStar}")` }} />
        {signinCoins(day).toLocaleString("zh-TW")}
      </span>
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${state === "today" ? "bg-[#ED5C9B] text-white" : "text-[#8A6BBE]"}`}>
        {state === "signed" && <svg aria-hidden className="size-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8 3 3 7-7" /></svg>}
        {label}
      </span>
    </div>
  );
}

/** 每日簽到與養成說明共用框內標題、固定尺寸及 footer；只更新介面，不改領獎流程。 */
export function PetSigninModal({ open, onClose, streak, onSignIn }: {
  open: boolean;
  onClose: () => void;
  /** 0＝今天還沒簽到；大於0為當輪已完成天數。 */
  streak: number;
  onSignIn: () => void;
}) {
  const signedInToday = streak > 0;
  const current = Math.min(streak, SIGNIN_STREAK_CAP);
  const dayState = (day: number): "signed" | "today" | "future" =>
    day <= current ? "signed" : !signedInToday && day === current + 1 ? "today" : "future";
  const reward = (day: number) => signinCoins(day).toLocaleString("zh-TW");

  return (
    <PetModal
      open={open}
      onClose={onClose}
      appearance="illustrated"
      headerIcon={ICON_PATHS.petSigninCalendar}
      title="每日簽到"
      subtitle="每天來打個招呼，星星幣就一天天多起來"
      footer={
        <PetModalButton appearance="illustrated" tone={signedInToday ? "secondary" : "primary"} disabled={signedInToday} onClick={onSignIn}>
          {signedInToday ? "今日已簽到" : "今日簽到"}
        </PetModalButton>
      }
    >
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: SIGNIN_STREAK_CAP - 1 }, (_, i) => <DayTile key={i + 1} day={i + 1} state={dayState(i + 1)} />)}
      </div>
      <div className={petIllustrated.signinReward}>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className={petIllustrated.rowTitle}>第 {SIGNIN_STREAK_CAP} 天</span>
          <span className="text-xs leading-relaxed text-[#8A6BBE]">
            {current >= SIGNIN_STREAK_CAP ? `已連滿，每天都是 ${reward(SIGNIN_STREAK_CAP)} 顆` : `連滿可拿 ${reward(SIGNIN_STREAK_CAP)} 顆`}
          </span>
        </div>
        <span aria-hidden className="size-16 shrink-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${ICON_PATHS.petSigninChest}")` }} />
      </div>
      <p className="text-center text-xs leading-relaxed text-[#8A6BBE]">
        第 {Math.max(current, 1)} 天 ・{" "}
        {signedInToday
          ? current >= SIGNIN_STREAK_CAP
            ? `今天也有好好陪伴，＋${reward(SIGNIN_STREAK_CAP)}`
            : `今天也有好好陪伴，＋${reward(current)}；明天連上去是 ＋${reward(current + 1)}`
          : "今日尚未簽到"}
      </p>
    </PetModal>
  );
}
