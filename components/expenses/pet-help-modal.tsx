"use client";

import type { ReactNode } from "react";
import { PetModal, PetModalButton } from "./pet-modal";
import { petIllustrated } from "./pet-help-theme";
import { ICON_PATHS } from "./icon-paths";
import { PET_HATCH_LEVEL, SIGNIN_STREAK_CAP, signinCoins } from "@/lib/expenses/pet";

/** 說明專用去背小圖，不載入角色動畫精靈圖。 */
function StageCell({ src, label }: { src: string; label: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
      <span aria-hidden className="aspect-square w-full max-w-20 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${src}")` }} />
      <span className={petIllustrated.stageLabel}>{label}</span>
    </div>
  );
}

function StageArrow() {
  return <svg aria-hidden viewBox="0 0 20 20" className="mb-7 size-4 shrink-0 text-[#9B7BD6]" fill="currentColor"><path d="M3 7h7V3l7 7-7 7v-4H3z" /></svg>;
}

/** 圖、標題與內文分開排版，文字可修改，不把整張設計稿當背景。 */
function HelpRow({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <div className={petIllustrated.helpRow}>
      <span aria-hidden className="size-12 shrink-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${icon}")` }} />
      <div className="flex min-w-0 flex-1 flex-col gap-1 border-l border-[#C9A8E8] pl-3">
        <h3 className={petIllustrated.rowTitle}>{title}</h3>
        <p className={petIllustrated.rowBody}>{children}</p>
      </div>
    </div>
  );
}

/** 只切換說明彈窗外觀；獎勵／孵化等級仍讀取正式遊戲常數。 */
export function PetHelpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <PetModal
      open={open}
      onClose={onClose}
      appearance="illustrated"
      headerIcon={ICON_PATHS.petHelpBook}
      title="養成說明"
      subtitle="慢慢陪伴，看見每一點成長"
      footer={<PetModalButton appearance="illustrated" onClick={onClose}>知道了</PetModalButton>}
    >
      <div className="flex items-center justify-center gap-1">
        <StageCell src={ICON_PATHS.petHelpEgg} label="蛋的時期" />
        <StageArrow />
        <StageCell src={ICON_PATHS.petHelpHatch} label="孵化時刻" />
        <StageArrow />
        <StageCell src={ICON_PATHS.petHelpCharacter} label="一起成長" />
      </div>
      <div className="flex flex-col gap-3">
        <HelpRow icon={ICON_PATHS.petHelpFood} title="餵食與經驗">
          先買食物再餵食，1 星星幣＝1 點經驗
        </HelpRow>
        <HelpRow icon={ICON_PATHS.petHelpStar} title="星星幣怎麼來">
          簽到＋{signinCoins(1).toLocaleString("zh-TW")}，連續第 {SIGNIN_STREAK_CAP} 天＋{signinCoins(SIGNIN_STREAK_CAP).toLocaleString("zh-TW")}<br />點星星幣兌換序號
        </HelpRow>
        <HelpRow icon={ICON_PATHS.petHelpOutfit} title="孵化與換裝">
          Lv.{PET_HATCH_LEVEL} 破殼；服裝可先買，達解鎖等級後換上
        </HelpRow>
      </div>
    </PetModal>
  );
}
