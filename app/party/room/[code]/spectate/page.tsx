"use client";

import { eligibleMembers } from "@/lib/gamebundle/room";
import { useRoom } from "@/components/gamebundle/room-store";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import { PartyButtonLink, PartyCard, Pill, StrokeText } from "@/components/gamebundle/ui";

/**
 * 觀戰模式（設計稿 P13）。被淘汰的人看到的畫面。
 *
 * 規則（規劃書 6.3）：淘汰之後**還留在房間裡**、看得到進行中的狀況，
 * 但不計分、不進抽獎池、不影響「是不是所有人都答完了」的判斷。
 */
export default function SpectatePage() {
  const { state } = useRoom();

  // 存活人數是真的：生存賽看生命值（0 就是淘汰），積分賽沒有淘汰所以全部算存活
  const survival = state.config.lives > 0;
  const isAlive = (id: string) => !survival || (state.lives[id] ?? state.config.lives) > 0;
  const players = eligibleMembers(state.members);

  const teams = state.teams.map((team) => {
    const members = state.members.filter((m) => m.teamId === team.id);
    return { team, total: members.length, alive: members.filter((m) => isAlive(m.id)).length };
  });

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="觀戰" accent="模式" />

      <div className="flex flex-col items-center gap-2">
        <ArtImg artKey="mascot-eliminated" alt="" size={96} rounded={false} />
        <div className={`${radius.pill} px-5 py-2`} style={{ background: colors.danger, border: border.solid }}>
          <StrokeText level="title">你已淘汰！</StrokeText>
        </div>
        <Pill tone="white">目前為觀戰模式，仍可繼續觀看遊戲進行</Pill>
      </div>

      <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
        <span className={`flex items-center ${gap.xs} ${text.cardTitle}`} style={{ color: colors.ink }}>
          <FaIcon icon="users" size={16} color={colors.purple} />{" "}
          {state.teams.length > 0 ? "隊伍狀態（存活成員 / 總人數）" : `場上狀態（還有 ${players.filter((m) => isAlive(m.id)).length} / ${players.length} 人）`}
        </span>
        {state.teams.length === 0
          ? players.map((m) => (
              <div
                key={m.id}
                className={`flex items-center justify-between ${radius.field} px-3 py-2`}
                style={{
                  background: isAlive(m.id) ? "rgba(255,255,255,0.85)" : "rgba(200,210,232,0.9)",
                  border: border.thin,
                  opacity: isAlive(m.id) ? 1 : 0.75,
                }}
              >
                <span className={text.bodyStrong} style={{ color: colors.ink }}>
                  {m.nickname}
                </span>
                {isAlive(m.id) ? <Pill tone="success">存活</Pill> : <Pill tone="danger">已淘汰</Pill>}
              </div>
            ))
          : null}
        {teams.map(({ team, total, alive }) => (
          <div
            key={team.id}
            className={`flex items-center justify-between ${radius.field} px-3 py-2`}
            style={{
              background: alive === 0 ? "rgba(200,210,232,0.9)" : "rgba(255,255,255,0.85)",
              border: border.thin,
              opacity: alive === 0 ? 0.75 : 1,
            }}
          >
            <span className={text.bodyStrong} style={{ color: colors.ink }}>
              {team.name}
            </span>
            <span className={`flex items-center ${gap.sm}`}>
              <span className={`${text.body} tabular-nums`} style={{ color: colors.ink }}>
                {alive} / {total}
              </span>
              {alive === 0 ? <Pill tone="danger">已淘汰</Pill> : null}
            </span>
          </div>
        ))}
      </PartyCard>

      <PartyCard tone="navy" className={`flex flex-col ${gap.xs}`}>
        <span className={text.label} style={{ color: "#FFFFFF" }}>
          觀戰中可以做的事
        </span>
        {["看題目與其他人的作答進度", "看每一關的結果與抽獎", "娛樂作答（不計分、不進抽獎池）"].map((item) => (
          <span key={item} className={text.note} style={{ color: colors.navyMuted }}>
            ・{item}
          </span>
        ))}
      </PartyCard>

      <div className={`flex ${gap.sm}`}>
        <PartyButtonLink href={`/party/room/${state.code}/play`} tone="purple" icon="tv" block>
          繼續觀戰
        </PartyButtonLink>
        <PartyButtonLink href={`/party/room/${state.code}/lobby`} tone="ghost" icon="house" block>
          回大廳
        </PartyButtonLink>
      </div>
    </div>
  );
}
