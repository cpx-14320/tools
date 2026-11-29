"use client";

import { useState } from "react";
import { hostLabel, isHost } from "@/lib/gamebundle/hosts";
import { eligibleMembers } from "@/lib/gamebundle/room";
import { addPracticePlayer, useRoom } from "./room-store";
import { ArtImg } from "./art-img";
import { FaIcon } from "./fa-icon";
import { border, colors, gap, radius, text } from "./theme";
import { InsetPanel, PartyButton, PartyCard, Pill } from "./ui";

/**
 * 階段 A 的「本機試玩工具」。大廳與主持台共用同一張，**不要各做一份**。
 *
 * 為什麼需要這張卡：這個工具真正要驗的事（人數、分隊、作答進度、淘汰）都要很多人才
 * 看得出對不對，但階段 B 的伺服器還沒接上，手上也不會有十支手機。所以這台裝置上提供
 * 兩條路：
 *
 * 1. **開新分頁輸入房號加入**——一個分頁就是一個人（身分存 sessionStorage）。
 *    這條路走的是真的加入流程：房號不存在會被擋、滿了會被擋、密碼不對會被擋。
 * 2. **加代答玩家**——現場本來就有「沒帶手機、由主持人代答」這種人（Member.manual），
 *    本機試玩要湊人數也用同一個機制，不另外做假資料。
 *
 * 「我是誰」那一排是試玩專用的：接上伺服器之後身分由席位權杖決定，不能自己切換。
 */
export function PracticePanel() {
  const { state, becomeMember } = useRoom();
  const [error, setError] = useState<string | null>(null);

  const full = eligibleMembers(state.members).length >= state.capacity;
  // 加人是主持人的事；「我是誰」每個分頁都要能切（否則切成玩家之後就換不回來了）
  const canControl = isHost(state.hostCtx, state.meId);

  return (
    <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
      <span className={`flex items-center ${gap.xs} ${text.cardTitle}`} style={{ color: colors.ink }}>
        <FaIcon icon="flask" size={15} color={colors.danger} /> 本機試玩工具
      </span>
      <span className={text.micro} style={{ color: colors.muted }}>
        還沒有真的跨裝置連線。這台裝置上要測多人，就開一個新分頁輸入房號 {state.code}
        加入（一個分頁算一個人），或在這裡加代答玩家。
      </span>

      {canControl ? (
        <PartyButton
          tone="blue"
          icon="user-plus"
          block
          disabled={full}
          onClick={() => setError(addPracticePlayer(state.code).error)}
        >
          {full ? "房間已滿" : "加一位代答玩家"}
        </PartyButton>
      ) : null}

      {error ? (
        <span className={text.note} style={{ color: colors.danger }}>
          {error}
        </span>
      ) : null}

      <InsetPanel className={`flex flex-col ${gap.xs}`}>
        <span className={text.micro} style={{ color: colors.muted }}>
          這個分頁目前是「{state.members.find((m) => m.id === state.meId)?.nickname ?? "（還沒入座）"}」。
          點名字可以換成別人看他的畫面。
        </span>
        <div className="flex flex-wrap gap-1">
          {state.members.map((m) => {
            const active = m.id === state.meId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => becomeMember(m.id)}
                aria-pressed={active}
                className={`flex items-center ${gap.xs} ${radius.pill} py-1 pl-1 pr-2`}
                style={{
                  background: active ? colors.yellow : "rgba(255,255,255,0.85)",
                  border: active ? border.solid : border.thin,
                }}
              >
                <ArtImg artKey={m.avatarId} alt="" size={22} />
                <span className={text.micro} style={{ color: colors.ink }}>
                  {m.nickname}
                </span>
                {hostLabel(state.hostCtx, m.id) ? <Pill tone="white">主持</Pill> : null}
              </button>
            );
          })}
        </div>
      </InsetPanel>
    </PartyCard>
  );
}
