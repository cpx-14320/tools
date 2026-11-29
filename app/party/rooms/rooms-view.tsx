"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { GateResult } from "@/lib/gamebundle/access";
import { isValidRoomCode, validateCapacity, validateNickname, validateRoomName, validateRoomPassword, capacityWarning } from "@/lib/gamebundle/room";
import { DEFAULTS, LIMITS } from "@/lib/gamebundle/types";
import { DEMO_ROOM_CODE } from "@/lib/gamebundle/mock-data";
import { initRoom, joinRoom } from "@/components/gamebundle/room-store";
import { randomNickname } from "@/lib/gamebundle/nicknames";
import { ArtImg } from "@/components/gamebundle/art-img";
import { FaIcon } from "@/components/gamebundle/fa-icon";
import { PartyPageHeader } from "@/components/gamebundle/page-header";
import { border, colors, radius, spacing, text } from "@/components/gamebundle/theme";
import { CodeInput } from "@/components/gamebundle/form-pieces";
import { ChoiceGroup, Field, PartyButton, PartyCard, SelectInput, StrokeText, SwitchRow, TextInput } from "@/components/gamebundle/ui";

/**
 * 設計稿 02。上面黃色卡＝建立房間，下面紫色卡＝輸入代碼加入。
 *
 * 跟設計稿不同的三個地方（理由見 docs/gamebundle/design.md）：
 * - 人數上限：稿上寫「可選 2 ～ 50 人」，實際採 2～100；超過 30 人會顯示「還沒實測過」。
 * - 房間代碼：稿上是 A7F9K3，實際一律 6 位數字。
 * - 密碼：照稿的 4～6 位數字，但是選填。
 */
/** 可以挑的頭像。素材還沒做好時 ArtImg 會顯示替代色塊，一樣選得了。 */
const AVATARS = Array.from({ length: 12 }, (_, i) => `avatar-${String(i + 1).padStart(2, "0")}`);

export function RoomsView({ hostGate, defaultNickname }: { hostGate: GateResult; defaultNickname: string }) {
  const router = useRouter();

  const [roomName, setRoomName] = useState("");
  const [mode, setMode] = useState<"solo" | "team">("solo");
  const [capacity, setCapacity] = useState<number>(DEFAULTS.capacity);
  const [usePassword, setUsePassword] = useState(false);
  const [password, setPassword] = useState("");
  const [hostCompetes, setHostCompetes] = useState<boolean>(DEFAULTS.hostCompetes);
  const [createError, setCreateError] = useState<string | null>(null);

  const [codeDigits, setCodeDigits] = useState<string[]>(Array(LIMITS.roomCodeLength).fill(""));
  const [nickname, setNickname] = useState(defaultNickname);
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [joinError, setJoinError] = useState<string | null>(null);

  const code = codeDigits.join("");
  const capacityNote = capacityWarning(capacity);

  function create() {
    const error =
      validateRoomName(roomName || DEFAULTS.roomName) ??
      validateCapacity(capacity) ??
      (usePassword ? validateRoomPassword(password) : null);
    if (error) {
      setCreateError(error);
      return;
    }
    // 階段 A：還沒有伺服器，所以「建房」就是在這台裝置開一份新的房間狀態。
    // 接上 API 之後這裡會是 POST /api/gamebundle/rooms，拿伺服器產生的房號再導頁。
    setCreateError(null);
    initRoom(DEMO_ROOM_CODE, {
      name: roomName.trim() || DEFAULTS.roomName,
      mode,
      capacity,
    });
    // 團體賽先去分組管理（不先分組就不能開局），個人賽直接進大廳
    router.push(mode === "team" ? `/party/room/${DEMO_ROOM_CODE}/teams` : `/party/room/${DEMO_ROOM_CODE}/lobby`);
  }

  function join() {
    if (!isValidRoomCode(code)) {
      setJoinError(`房間代碼是 ${LIMITS.roomCodeLength} 位數字`);
      return;
    }
    const nickError = validateNickname(nickname);
    if (nickError) {
      setJoinError(nickError);
      return;
    }
    setJoinError(null);
    joinRoom(code, { nickname: nickname.trim(), avatarId: AVATARS[avatarIndex] });
    router.push(`/party/room/${code}/lobby`);
  }

  return (
    <div className={`flex flex-col ${spacing.section} pb-2`}>
      <PartyPageHeader title="揪團" accent="開局" subtitle="建立房間或輸入代碼加入，一起開玩！" />

      {/* 建立房間 */}
      <PartyCard tone="yellow" className={`flex flex-col ${spacing.field}`}>
        <div className="flex items-center gap-2">
          <FaIcon icon="house-chimney" size={22} color={colors.pink} />
          <StrokeText level="cardTitle">建立房間</StrokeText>
          <ArtImg artKey="mascot-main" alt="" size={44} rounded={false} className="ml-auto" />
        </div>
        <p className={text.note} style={{ color: colors.outline }}>
          自訂房間設定，邀請好友一起玩！
        </p>

        <div className={`flex flex-col ${spacing.field} ${radius.card} p-3`} style={{ background: "rgba(255,255,255,0.75)" }}>
          <Field label="房間名稱" icon="pen">
            <TextInput
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder={`${DEFAULTS.roomName}（最多 ${LIMITS.roomNameMaxLength} 個字）`}
              maxLength={LIMITS.roomNameMaxLength}
            />
          </Field>

          <Field label="模式選擇" icon="gamepad">
            <ChoiceGroup
              value={mode}
              onChange={setMode}
              options={[
                { value: "solo", label: "個人賽", icon: "user" },
                { value: "team", label: "團體賽", icon: "users" },
              ]}
            />
          </Field>

          <Field label="最大人數" icon="users" hint={capacityNote ?? `可選 ${LIMITS.minCapacity} ～ ${LIMITS.maxCapacity} 人`}>
            <SelectInput
              value={String(capacity)}
              onChange={(v) => setCapacity(Number(v))}
              options={[2, 4, 6, 8, 10, 12, 16, 20, 30, 50, 80, 100].map((n) => ({ value: String(n), label: `${n} 人` }))}
            />
          </Field>

          <div className="flex items-center justify-between gap-2">
            <span className={`flex items-center gap-2 ${text.label}`} style={{ color: colors.ink }}>
              <FaIcon icon="lock" size={13} color={colors.purple} />
              是否開啟密碼
            </span>
            <SwitchRow checked={usePassword} onChange={setUsePassword} label="是否開啟密碼" />
          </div>
          {usePassword ? (
            <TextInput
              value={password}
              onChange={(e) => setPassword(e.target.value.replace(/\D/g, ""))}
              inputMode="numeric"
              maxLength={LIMITS.passwordMaxLength}
              placeholder={`請輸入 ${LIMITS.passwordMinLength} ～ ${LIMITS.passwordMaxLength} 位數密碼`}
            />
          ) : null}

          <div className="flex items-center justify-between gap-2">
            <span className="flex flex-col">
              <span className={`flex items-center gap-2 ${text.label}`} style={{ color: colors.ink }}>
                <FaIcon icon="microphone-lines" size={13} color={colors.purple} />
                主持人也要參賽
              </span>
              <span className={text.note} style={{ color: colors.muted }}>
                關起來就是純主持：不占名額、不計分
              </span>
            </span>
            <SwitchRow checked={hostCompetes} onChange={setHostCompetes} label="主持人也要參賽" />
          </div>

          {createError ? (
            <span className={text.note} style={{ color: colors.danger }}>
              {createError}
            </span>
          ) : null}
        </div>

        <PartyButton tone="primary" icon="house-chimney" block onClick={create} disabled={hostGate !== "allow"}>
          建立房間
        </PartyButton>
        {hostGate === "need-login" ? (
          <span className={text.note} style={{ color: colors.outline }}>
            目前設定為「建立房間要先登入」，可以到管理後台調整。
          </span>
        ) : null}
        {hostGate === "need-permission" ? (
          <span className={text.note} style={{ color: colors.outline }}>
            你的帳號還沒有「聚會遊戲室」的建房權限，請管理者在後台勾選。
          </span>
        ) : null}
      </PartyCard>

      {/* 輸入代碼加入 */}
      <PartyCard tone="purple" className={`flex flex-col ${spacing.field}`}>
        <div className="flex items-center gap-2">
          <FaIcon icon="keyboard" size={20} color={colors.yellow} />
          <StrokeText level="cardTitle">輸入代碼加入</StrokeText>
          <ArtImg artKey="mascot-slime" alt="" size={40} rounded={false} className="ml-auto" />
        </div>
        <p className={text.note} style={{ color: "#FFFFFF" }}>
          已有房間？輸入 {LIMITS.roomCodeLength} 位數代碼立即加入！
        </p>

        <div className={`flex flex-col ${spacing.field} ${radius.card} p-3`} style={{ background: "rgba(255,255,255,0.85)" }}>
          <Field label="房間代碼" icon="hashtag">
            <CodeInput value={codeDigits} onChange={setCodeDigits} />
          </Field>
          <Field label="暱稱" icon="user">
            <div className="flex gap-2">
              <TextInput
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={`請輸入你的暱稱（最多 ${LIMITS.nicknameMaxLength} 個字）`}
                maxLength={LIMITS.nicknameMaxLength}
              />
              <button
                type="button"
                aria-label="隨機暱稱"
                onClick={() => setNickname(randomNickname())}
                className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center ${radius.field}`}
                style={{ background: colors.yellow, border: border.solid }}
              >
                <FaIcon icon="dice" size={18} color={colors.outline} />
              </button>
            </div>
          </Field>
          <Field label="頭像" icon="face-smile">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                aria-label="上一個頭像"
                onClick={() => setAvatarIndex((i) => (i - 1 + AVATARS.length) % AVATARS.length)}
                className={`flex h-9 w-9 items-center justify-center ${radius.chip}`}
                style={{ background: colors.panelSoft, border: border.solid }}
              >
                <FaIcon icon="chevron-left" size={14} color={colors.outline} />
              </button>

              <div className="flex items-center gap-2">
                {[-1, 0, 1].map((offset) => {
                  const index = (avatarIndex + offset + AVATARS.length) % AVATARS.length;
                  const active = offset === 0;
                  return (
                    <button
                      key={offset}
                      type="button"
                      aria-label={`選第 ${index + 1} 個頭像`}
                      aria-pressed={active}
                      onClick={() => setAvatarIndex(index)}
                      className={`flex items-center justify-center ${radius.field} p-1`}
                      style={{
                        background: active ? "rgba(255,211,41,0.45)" : "#FFFFFF",
                        border: active ? `3px solid ${colors.outline}` : border.thin,
                      }}
                    >
                      <ArtImg artKey={AVATARS[index]} alt="" size={active ? 52 : 40} />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label="下一個頭像"
                onClick={() => setAvatarIndex((i) => (i + 1) % AVATARS.length)}
                className={`flex h-9 w-9 items-center justify-center ${radius.chip}`}
                style={{ background: colors.panelSoft, border: border.solid }}
              >
                <FaIcon icon="chevron-right" size={14} color={colors.outline} />
              </button>
            </div>
          </Field>

          {joinError ? (
            <span className={text.note} style={{ color: colors.danger }}>
              {joinError}
            </span>
          ) : null}
        </div>

        <PartyButton tone="primary" icon="users" block onClick={join}>
          立即加入
        </PartyButton>
        <span className={text.micro} style={{ color: "#FFFFFF" }}>
          小提醒：房間代碼是 {LIMITS.roomCodeLength} 位數字，跟房主要，或點他分享的邀請連結。
        </span>
      </PartyCard>
    </div>
  );
}
