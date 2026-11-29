"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { describeConfig } from "@/lib/gamebundle/game-config";
import { canDo, grantCohost, hostLabel, isHost, isOwner, onlineHosts, revokeCohost, transferOwner } from "@/lib/gamebundle/hosts";
import { DEMO_BANKS } from "@/lib/gamebundle/mock-data";
import {
  jumpToRound,
  nextRound,
  roundDots,
  setPhase,
  summarizeProgress,
  type RoundDotState,
} from "@/lib/gamebundle/session-flow";
import { canTransitionRound } from "@/lib/gamebundle/state-machine";
import { aliveMembers, initialLives, removeMember, revealRound, startSession, useRoom } from "@/components/gamebundle/room-store";
import { PracticePanel } from "@/components/gamebundle/practice-panel";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { SegmentedTabs } from "@/components/gamebundle/form-pieces";
import { border, colors, gap, radius, spacing, text } from "@/components/gamebundle/theme";
import {
  ConnectionBadge,
  IconAction,
  PartyButton,
  PartyButtonLink,
  PartyCard,
  Pill,
  ProgressBar,
  SettingRow,
  SwitchRow,
} from "@/components/gamebundle/ui";

/**
 * 主持控制台（參考初版的「派對遊戲主持控制台」稿）。這一輪補上三件現場一定會用到的事：
 *
 * 1. **跳到指定題數**——上面那排圓點可以直接點，或用下面的輸入框跳。遲到、題目出錯、
 *    想重玩某一題都靠它。跳回玩過的題會另外記一次 attempt，舊紀錄留著。
 * 2. **多位主持人**——房主可以把其他人設成主持。主控的手機當掉時還有人能接手，
 *    不會整場卡住。房主也可以整個轉移出去。
 * 3. **重新整理接得回去**——狀態存在房間裡（階段 A 是 localStorage），
 *    關掉分頁再打開還在同一題；「這一場發生過什麼」在「紀錄」分頁看得到。
 */
export default function HostPage() {
  const router = useRouter();
  const { state, update, reset } = useRoom();
  const [tab, setTab] = useState<"control" | "members" | "log">("control");
  const [jumpTarget, setJumpTarget] = useState("");
  const [error, setError] = useState<string | null>(null);

  const bank = DEMO_BANKS.find((b) => b.id === state.bankId) ?? DEMO_BANKS[0];
  const questionIds = bank.questions.map((q) => q.id);
  // 作答狀況是真的：分母是還在場的有效參賽者，分子是這一題真的送出答案的人
  const alive = aliveMembers(state);
  const answered = alive.filter((m) => state.answers[m.id]).length;
  const question = bank.questions[(Math.max(state.progress?.roundIndex ?? 1, 1) - 1) % bank.questions.length];
  const progress = state.progress;
  const me = state.meId;
  const amHost = isHost(state.hostCtx, me);
  const dots = progress ? roundDots(progress, state.config.questionCount) : [];
  const summary = progress ? summarizeProgress(progress) : null;
  const hostsOnline = onlineHosts(state.hostCtx, state.members);

  function act(fn: (p: NonNullable<typeof progress>) => { progress: typeof p; error: string | null }) {
    if (!progress) {
      setError("這一場還沒開始");
      return;
    }
    const result = fn(progress);
    setError(result.error);
    if (!result.error) update({ progress: result.progress });
  }

  function jump(target: number) {
    if (!canDo(state.hostCtx, me, "jump-round")) {
      setError("你沒有跳題的權限");
      return;
    }
    act((p) => jumpToRound(p, target, questionIds, { actor: me }));
    router.push(`/party/room/${state.code}/play`);
  }


  return (
    <div className={`flex flex-col ${spacing.card} pb-2`}>
      <PartyPageHeader
        title="主持"
        accent="控制台"
        right={<ConnectionBadge state="local" />}
        info={
          <span className={`flex ${gap.sm}`}>
            <Pill tone="white">房間 {state.code}</Pill>
            <Pill tone={hostsOnline.length > 0 ? "success" : "danger"}>線上主持 {hostsOnline.length} 位</Pill>
          </span>
        }
      />

      {!amHost ? (
        <PartyCard tone="panel" className="flex items-center gap-2">
          <FaIcon icon="lock" size={16} color={colors.danger} />
          <span className={text.note} style={{ color: colors.ink }}>
            你不是這間房的主持人，只能看狀態。請房主在「成員」分頁把你設成主持。
          </span>
        </PartyCard>
      ) : null}

      <SegmentedTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "control", label: "遊戲控制", icon: "gamepad" },
          { id: "members", label: "成員與主持", icon: "users" },
          { id: "log", label: "紀錄", icon: "clipboard-list" },
        ]}
      />

      {error ? (
        <PartyCard tone="panel" className="flex items-center gap-2">
          <FaIcon icon="circle-exclamation" size={14} color={colors.danger} />
          <span className={text.note} style={{ color: colors.danger }}>
            {error}
          </span>
        </PartyCard>
      ) : null}

      {tab === "control" ? (
        <>
          {/* 目前狀態 */}
          <PartyCard tone="navy" className="flex items-center justify-between">
            <span className="flex flex-col">
              <span className={text.micro} style={{ color: colors.navyMuted }}>
                {state.name}・{describeConfig(state.config)}
              </span>
              <span className={text.card} style={{ color: "#FFFFFF" }}>
                {progress ? `第 ${progress.roundIndex} / ${state.config.questionCount} 關` : "尚未開始"}
              </span>
            </span>
            <Pill tone={progress?.phase === "OPEN" ? "success" : progress?.phase === "PAUSED" ? "yellow" : "white"}>
              {progress?.phase ?? "PREPARE"}
            </Pill>
          </PartyCard>

          {/* 關卡圓點：可以直接點著跳 */}
          <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
            <div className="flex items-center justify-between">
              <span className={text.label} style={{ color: colors.ink }}>
                跳到指定題數
              </span>
              <span className={text.micro} style={{ color: colors.muted }}>
                點圓點直接跳，玩過的題會再記一次
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {dots.map((dotState, i) => (
                <RoundDot key={i} index={i + 1} state={dotState} disabled={!amHost} onClick={() => jump(i + 1)} />
              ))}
            </div>
            <div className={`flex ${gap.sm}`}>
              <input
                value={jumpTarget}
                onChange={(e) => setJumpTarget(e.target.value.replace(/\D/g, ""))}
                inputMode="numeric"
                placeholder="題號"
                aria-label="要跳到第幾題"
                className={`h-[44px] w-[90px] min-w-0 ${radius.chip} px-3 text-center ${text.body} outline-none`}
                style={{ background: "#FFFFFF", border: border.solid, color: colors.ink }}
              />
              <PartyButton tone="blue" icon="forward-step" block disabled={!jumpTarget || !amHost} onClick={() => jump(Number(jumpTarget))}>
                跳到這一題
              </PartyButton>
            </div>
          </PartyCard>

          {/* 作答進度 */}
          <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
            <div className="flex items-center justify-between">
              <span className={text.label} style={{ color: colors.muted }}>
                作答狀況
              </span>
              <span className={`${text.card} tabular-nums`} style={{ color: colors.ink }}>
                {answered} / {alive.length}
              </span>
            </div>
            <ProgressBar value={answered} max={Math.max(alive.length, 1)} />
            <span className={text.micro} style={{ color: colors.muted }}>
              現場沒有手機的人由主持人代答，代答會留下紀錄；一般玩家的答案主持人不能覆寫。
            </span>
          </PartyCard>

          {/* 控制九宮格 */}
          <div className="grid grid-cols-3 gap-2">
            <ControlTile icon="list" label="題庫" href={`/party/room/${state.code}/bank`} />
            <ControlTile icon="stopwatch" label="遊戲設定" href={`/party/room/${state.code}/settings`} />
            <ControlTile icon="gift" label="獎池抽獎" href={`/party/room/${state.code}/rewards`} />
            <ControlTile icon="users" label="分組管理" href={`/party/room/${state.code}/teams`} />
            <ControlTile icon="tv" label="大螢幕" href={`/display/${state.code}`} />
            <ControlTile icon="hand-back-fist" label="同分決勝" href={`/party/room/${state.code}/tiebreak`} />
            <ControlTile icon="ranking-star" label="最終結算" href={`/party/room/${state.code}/final`} />
          </div>

          {/* 底部固定操作列 */}
          <div className={`sticky bottom-2 flex ${gap.xs} ${radius.card} p-2`} style={{ background: colors.navy, border: border.solid }}>
            {progress ? (
              <>
                <PartyButton
                  tone="yellow"
                  icon={progress.phase === "PAUSED" ? "play" : "pause"}
                  disabled={!amHost || !canTransitionRound(progress.phase, progress.phase === "PAUSED" ? "OPEN" : "PAUSED")}
                  onClick={() => act((p) => setPhase(p, p.phase === "PAUSED" ? "OPEN" : "PAUSED", { actor: me }))}
                >
                  {progress.phase === "PAUSED" ? "繼續" : "暫停"}
                </PartyButton>
                <PartyButton
                  tone="blue"
                  icon="lock"
                  disabled={!amHost || !canTransitionRound(progress.phase, "LOCKED")}
                  onClick={() => act((p) => setPhase(p, "LOCKED", { actor: me }))}
                >
                  截止
                </PartyButton>
                <PartyButton
                  tone="primary"
                  icon="eye"
                  disabled={!amHost || !canTransitionRound(progress.phase, "REVEALED")}
                  onClick={() => {
                    // 公布＝判定答對名單、扣命、寫進紀錄（跟玩家那一頁走同一支）
                    setError(revealRound(state.code, question.correctOptionIds, state.config.gameId === "consensus").error);
                    router.push(`/party/room/${state.code}/result`);
                  }}
                >
                  公布
                </PartyButton>
                <PartyButton
                  tone="danger"
                  icon="forward"
                  disabled={!amHost}
                  onClick={() => {
                    act((p) => nextRound(p, questionIds, { actor: me }));
                    update({ answers: {} });
                    router.push(`/party/room/${state.code}/play`);
                  }}
                >
                  下一關
                </PartyButton>
              </>
            ) : (
              <PartyButton
                tone="primary"
                icon="play"
                block
                disabled={!amHost}
                onClick={() => {
                  update((prev) => ({ progress: startSession(prev), lives: initialLives(prev) }));
                  router.push(`/party/room/${state.code}/countdown`);
                }}
              >
                開始這一場
              </PartyButton>
            )}
          </div>
        </>
      ) : null}

      {tab === "members" ? (
        <PartyCard tone="panel" className="flex flex-col">
          <span className={text.cardTitle} style={{ color: colors.ink }}>
            誰可以主持
          </span>
          <span className={`${text.micro} pb-2`} style={{ color: colors.muted }}>
            可以同時有很多位。主控的手機沒電或當掉時，其他主持人可以直接接手。
          </span>

          {state.members.length === 0 ? (
            <span className={text.hint} style={{ color: colors.muted }}>
              房間裡還沒有人
            </span>
          ) : null}
          {state.members.map((m) => {
            const label = hostLabel(state.hostCtx, m.id);
            const owner = isOwner(state.hostCtx, m.id);
            return (
              <SettingRow
                key={m.id}
                icon={owner ? "crown" : m.manual ? "hand" : "user"}
                label={`${m.nickname}${m.manual ? "（代答）" : ""}`}
                note={m.connection === "offline" ? "離線中" : undefined}
              >
                <span className={`flex items-center ${gap.sm}`}>
                  {label ? <Pill tone={owner ? "danger" : "yellow"}>{label}</Pill> : null}
                  {owner ? null : (
                    <SwitchRow
                      checked={!!label}
                      label={`${m.nickname} 設為主持人`}
                      onChange={(next) => {
                        const result = next
                          ? grantCohost(state.hostCtx, me, m.id)
                          : revokeCohost(state.hostCtx, me, m.id);
                        setError(result.error);
                        if (!result.error) update({ hostCtx: result.ctx });
                      }}
                    />
                  )}
                  {owner ? null : (
                    <IconAction
                      icon="user-minus"
                      label={`把 ${m.nickname} 移出房間`}
                      tone={colors.danger}
                      onClick={() => setError(removeMember(state.code, m.id).error)}
                    />
                  )}
                </span>
              </SettingRow>
            );
          })}

          <div className={`flex ${gap.sm} pt-2`}>
            <PartyButton
              tone="blue"
              icon="user-shield"
              block
              disabled={!isOwner(state.hostCtx, me)}
              onClick={() => {
                const target = state.members.find((m) => m.id !== me && isHost(state.hostCtx, m.id));
                if (!target) {
                  setError("先指定一位協同主持，才能把房主轉給他");
                  return;
                }
                const result = transferOwner(state.hostCtx, me, target.id);
                setError(result.error);
                if (!result.error) update({ hostCtx: result.ctx });
              }}
            >
              把房主轉給第一位主持人
            </PartyButton>
          </div>

        </PartyCard>
      ) : null}

      {tab === "members" ? <PracticePanel /> : null}

      {tab === "log" ? (
        <>
          {summary ? (
            <PartyCard tone="navy" className="flex items-center justify-around">
              <LogStat label="玩過的題" value={summary.playedRounds} />
              <LogStat label="重玩的題" value={summary.replayedRounds} />
              <LogStat label="發出獎品" value={summary.prizesGiven} />
            </PartyCard>
          ) : null}

          <PartyCard tone="panel" className={`flex flex-col ${gap.xs}`}>
            <span className={text.cardTitle} style={{ color: colors.ink }}>
              這一場的操作紀錄
            </span>
            {(progress?.events ?? []).length === 0 ? (
              <span className={text.hint} style={{ color: colors.muted }}>
                還沒有紀錄
              </span>
            ) : (
              [...(progress?.events ?? [])].reverse().map((event, index) => (
                <div key={index} className={`flex items-center ${gap.sm} border-t py-1 first:border-t-0`} style={{ borderColor: "rgba(23,33,59,0.1)" }}>
                  <span className={text.micro} style={{ color: colors.muted }}>
                    {new Date(event.at).toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </span>
                  <span className={`min-w-0 flex-1 truncate ${text.note}`} style={{ color: colors.ink }}>
                    {event.note}
                  </span>
                  <span className={text.micro} style={{ color: colors.muted }}>
                    {state.members.find((m) => m.id === event.actor)?.nickname ?? event.actor}
                  </span>
                </div>
              ))
            )}
          </PartyCard>

          <PartyCard tone="panel" className={`flex flex-col ${gap.sm}`}>
            <span className={text.label} style={{ color: colors.ink }}>
              每一題的結果
            </span>
            {(progress?.records ?? []).map((record, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className={text.note} style={{ color: colors.ink }}>
                  第 {record.roundIndex} 題{record.attempt > 1 ? `（第 ${record.attempt} 次）` : ""}
                </span>
                <span className={`${text.micro} tabular-nums`} style={{ color: colors.muted }}>
                  答對 {record.correctMemberIds.length}・答錯 {record.wrongMemberIds.length}
                  {record.lotteryWinnerId ? "・已抽獎" : ""}
                </span>
              </div>
            ))}
            {(progress?.records ?? []).length === 0 ? (
              <span className={text.hint} style={{ color: colors.muted }}>
                還沒有玩過任何一題
              </span>
            ) : null}
          </PartyCard>

          <PartyButton tone="danger" icon="rotate-left" block onClick={reset} disabled={!amHost}>
            重設這一場（示範用）
          </PartyButton>
        </>
      ) : null}

      <div className="flex items-center justify-between">
        <PartyButtonLink href={`/party/room/${state.code}/lobby`} tone="ghost" icon="house">
          回大廳
        </PartyButtonLink>
      </div>
    </div>
  );
}

function RoundDot({
  index,
  state,
  disabled,
  onClick,
}: {
  index: number;
  state: RoundDotState;
  disabled?: boolean;
  onClick: () => void;
}) {
  const style: Record<RoundDotState, { bg: string; fg: string }> = {
    "done-correct": { bg: colors.green, fg: colors.outline },
    "done-wrong": { bg: colors.pink, fg: "#FFFFFF" },
    replayed: { bg: colors.purple, fg: "#FFFFFF" },
    current: { bg: colors.yellow, fg: colors.outline },
    pending: { bg: "rgba(255,255,255,0.85)", fg: colors.muted },
  };
  const { bg, fg } = style[state];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={`跳到第 ${index} 題`}
      aria-current={state === "current" ? "step" : undefined}
      className={`flex h-8 w-8 items-center justify-center rounded-full ${text.label} tabular-nums disabled:opacity-50`}
      style={{ background: bg, color: fg, border: border.solid, boxShadow: state === "current" ? "0 0 0 3px rgba(255,211,41,0.5)" : "none" }}
    >
      {index}
    </button>
  );
}

function ControlTile({ icon, label, href }: { icon: string; label: string; href: string }) {
  return (
    <PartyButtonLink href={href} tone="ghost" block className="!min-h-[64px] flex-col !gap-1">
      <FaIcon icon={icon} size={20} color="#FFFFFF" />
      <span className={text.micro}>{label}</span>
    </PartyButtonLink>
  );
}

function LogStat({ label, value }: { label: string; value: number }) {
  return (
    <span className="flex flex-col items-center">
      <span className={`${text.card} tabular-nums`} style={{ color: colors.yellow }}>
        {value}
      </span>
      <span className={text.micro} style={{ color: "#FFFFFF" }}>
        {label}
      </span>
    </span>
  );
}
