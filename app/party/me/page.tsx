import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { getGamebundleSettings } from "@/lib/gamebundle/settings.server";
import { GATE_DESCRIPTIONS, GATE_LABELS } from "@/lib/gamebundle/access";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { ArtImg } from "@/components/gamebundle/art-img";
import { border, colors, radius, spacing, text } from "@/components/gamebundle/theme";
import { DemoBadge, PartyButtonLink, PartyCard, Pill } from "@/components/gamebundle/ui";

/** 我的（底部導覽第四格）。八張稿裡沒有這一頁，用既有元件拼。
 *
 *  訪客看到的是「註冊保留紀錄」，登入的人看到帳號資訊。歷史紀錄（P1）也會放這裡，
 *  所以不另外占一格導覽。 */
export const dynamic = "force-dynamic";

export default async function MePage() {
  const [user, { access }] = await Promise.all([getSessionUser(), getGamebundleSettings()]);

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="我的" accent="資料" back={false} right={<DemoBadge />} />

      <PartyCard tone="panel" className="flex items-center gap-3">
        <ArtImg artKey="avatar-01" alt="" size={64} />
        <div className="flex flex-col gap-1">
          <span className={text.cardTitle} style={{ color: colors.ink }}>
            {user ? user.name : "訪客"}
          </span>
          <span className={text.note} style={{ color: colors.muted }}>
            {user ? `帳號 ${user.username}` : "不用註冊也能玩，註冊之後才會留下紀錄與雲端題庫"}
          </span>
        </div>
      </PartyCard>

      {user ? (
        <PartyButtonLink href="/" tone="blue" icon="grip" block>
          回到工具列表
        </PartyButtonLink>
      ) : (
        <div className="flex gap-2">
          <PartyButtonLink href="/register" tone="primary" icon="user-plus" block>
            註冊帳號
          </PartyButtonLink>
          <PartyButtonLink href="/login?next=/party" tone="blue" icon="right-to-bracket" block>
            登入
          </PartyButtonLink>
        </div>
      )}

      {/* 目前的入口管制（唯讀，改要去 /admin） */}
      <PartyCard tone="navy" className="flex flex-col gap-2">
        <span className={text.label} style={{ color: "#FFFFFF" }}>
          目前的入口設定
        </span>
        {(["play", "host", "banks"] as const).map((key) => (
          <div key={key} className="flex items-center justify-between gap-2">
            <span className="flex flex-col">
              <span className={text.body} style={{ color: "#FFFFFF" }}>
                {GATE_DESCRIPTIONS[key].title}
              </span>
              <span className={text.micro} style={{ color: colors.navyMuted }}>
                {GATE_DESCRIPTIONS[key].note}
              </span>
            </span>
            <Pill tone={access[key] === "guest" ? "success" : access[key] === "login" ? "yellow" : "danger"}>
              {GATE_LABELS[access[key]]}
            </Pill>
          </div>
        ))}
        {user?.isAdmin ? (
          <Link
            href="/admin"
            className={`mt-1 ${radius.pill} py-2 text-center ${text.badge}`}
            style={{ background: colors.yellow, border: border.solid, color: colors.outline }}
          >
            到管理後台調整
          </Link>
        ) : (
          <span className={text.micro} style={{ color: colors.navyMuted }}>
            這三項由管理者在後台設定。
          </span>
        )}
      </PartyCard>

      <PartyCard tone="panel" className="flex flex-col gap-1">
        <span className={text.label} style={{ color: colors.muted }}>
          還沒做的（階段 B 之後）
        </span>
        {["真實跨裝置房間與重連", "音效與震動開關", "歷史紀錄與勝率", "訪客轉會員時合併紀錄"].map((item) => (
          <span key={item} className={text.note} style={{ color: colors.muted }}>
            ・{item}
          </span>
        ))}
      </PartyCard>
    </div>
  );
}
