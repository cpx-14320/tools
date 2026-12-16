"use client";

import { useState } from "react";
import { PetModal, PetModalButton } from "./pet-modal";
import { petIllustrated } from "./pet-help-theme";
import { PetItemGrid, PetTabs, petThumbClass, petTileClass, petTileLabelClass, petTileNoteClass } from "./pet-ui";
import { AmountKeypad, evaluateExpr } from "./amount-keypad";
import { IconButton } from "./icon-button";
import { IconImg } from "./icon-img";
import { InlineIcon } from "./icon-avatar";
import { ICON_PATHS } from "./icon-paths";
import { PET_ITEMS, outfitUnlocked, petItemById, petItemThumb, type PetItem, type PetItemKind } from "@/lib/expenses/pet";

interface ShopPetState {
  coins: number;
  ownedOutfitIds: string[];
  ownedBackgroundIds: string[];
  foodCounts: Record<string, number>;
}

/** 服裝跟背景在商店裡的行為一樣（買過就永久擁有，但不會自動換上），差別只在看哪個
 *  欄位。食物可重複購買，因此不以持有數量判定已擁有。
 *
 *  免費的那一件一律算已擁有，跟後端 ownedList() 同一套規則——兩邊判斷不一致的話，
 *  畫面會顯示「可購買」但送出去被擋下來。 */
type ShopItemKind = Exclude<PetItemKind, "狀態">;
function itemOwned(item: PetItem, pet: ShopPetState): boolean {
  if (item.kind === "服裝") return item.price === 0 || pet.ownedOutfitIds.includes(item.id);
  if (item.kind === "背景") return item.price === 0 || pet.ownedBackgroundIds.includes(item.id);
  return false;
}

/** 商店彈窗——比照一般換裝類手遊的商店版面：角色預覽＋星星幣餘額在上面，分類頁籤＋
 *  格狀商品卡在下面（圖＋名稱＋價格，服裝／背景用文字標示已擁有，食物用
 *  名稱旁的持有數量）。
 *
 *  **這裡只負責買**，不負責換裝：已經擁有的服裝／背景點了不做事，連買完當下也不會
 *  自動換上——要換裝一律去背包（PetBagModal）。拆開之後商店裡的每一格一定是花錢、
 *  背包裡的每一格一定是免費，不用在點下去之前先想「這件我買過了嗎」「這格會不會
 *  順便幫我換上」。
 *
 *  點格子不會立刻花錢：食物／還沒買過的服裝點了只是「選取」，真正扣款要在底下跳出來的
 *  確認列按「確認購買」才算數——食物買進來是進背包（foodCounts），不會順便餵下去，
 *  要吃哪一份、吃幾份是養成頁上那排固定的食物圖示的事，兩個動作分開才不會「一點就
 *  整份星星幣飛走」。 */
export function PetShopModal({
  open,
  onClose,
  pet,
  level,
  onAct,
}: {
  open: boolean;
  onClose: () => void;
  pet: ShopPetState;
  /** 目前等級——決定造型格子要不要標「Lv.10 解鎖」。 */
  level: number;
  /** 食物可以一次買好幾份，count 只對食物有意義（服裝／背景固定一份）。 */
  onAct: (action: "buy", itemId: string, count?: number) => void;
}) {
  const [kind, setKind] = useState<ShopItemKind>("食物");
  const [selected, setSelected] = useState<string | null>(null);
  // 要買幾份（只有食物會用到）。選別的品項時歸 1，不要把上一個品項的數量帶過去。
  const [qty, setQty] = useState(1);
  // 直接打數字用的小鍵盤彈窗——不用原生 <input type="number">：它在手機上會跳出系統鍵盤，
  // 跟記帳本其他輸入金額的地方（新增交易、存入、對帳）用的自製鍵盤長得完全不一樣。
  const [qtyKeypadOpen, setQtyKeypadOpen] = useState(false);
  const items = PET_ITEMS.filter((i) => i.kind === kind);
  const selectedItem = selected ? petItemById(selected) : undefined;
  const selectedThumb = selectedItem ? petItemThumb(selectedItem) : null;
  const isFood = selectedItem?.kind === "食物";
  // 食物看的是「買這麼多份夠不夠」，不是單價夠不夠。
  const totalPrice = selectedItem ? selectedItem.price * (isFood ? qty : 1) : 0;
  const canAfford = selectedItem ? pet.coins >= totalPrice : false;

  function handleTileClick(item: PetItem) {
    // 已經買過的服裝／背景在商店裡只是標示「已擁有」，點了不做事——換裝是背包的工作
    // （見 PetBagModal）。本來點了會直接換上，結果同一個格子有時候扣錢有時候換裝，
    // 差別只在這件有沒有買過，猜錯就是星星幣飛走。
    if (itemOwned(item, pet)) return;
    setSelected(item.id);
    setQty(1);
  }

  async function confirmBuy() {
    if (!selectedItem) return;
    await onAct("buy", selectedItem.id, isFood ? qty : 1);
    // 服裝／背景買完收起選取面板（換裝回背包做，見上面的說明）；食物保持選取，方便
    // 連續多買幾份。
    if (selectedItem.kind !== "食物") setSelected(null);
  }

  return (
    <>
    <PetModal
      open={open}
      onClose={() => {
        setSelected(null);
        onClose();
      }}
      appearance="illustrated"
      headerIcon={ICON_PATHS.petDialogShop}
      title="商店"
      subtitle={<span className={petIllustrated.balance}><StarAmount amount={pet.coins} /></span>}
      footer={
        // 選好一格之後才長出來的購買列。釘在框底（PetModal 的 footer 不跟著捲），
        // 不然在十幾格的清單裡選完要按的按鈕會跟著內容捲走。
        selectedItem ? (
          <div className={petIllustrated.cart}>
            <div className="flex items-center gap-2">
              {selectedThumb ? (
                <span className="size-9 shrink-0 rounded-lg border border-[#E3D4F5]" style={{ background: selectedThumb }} />
              ) : (
                <IconImg src={selectedItem.image} alt={selectedItem.name} size={36} background={false} />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[#5B3B8C]">{selectedItem.name}</p>
                {/* 買好幾份時顯示的是總價——單價寫在商品格子上，這裡要回答的是「這次要花多少」。 */}
                <p className={petTileNoteClass}>{totalPrice === 0 ? "免費" : <StarAmount amount={totalPrice} />}</p>
              </div>
              {/* 數量：減、數字、加。數字本身可以點，開小鍵盤直接打（一次買 20 份時
                  按 19 下加號太荒謬）。只有食物有數量，服裝／背景買一份就永久擁有。 */}
              {isFood && (
                <span className="flex shrink-0 items-center gap-1">
                  <IconButton icon="minus" tone="soft" size={26} iconSize={10} aria-label="減少一份" disabled={qty <= 1} onClick={() => setQty((n) => Math.max(1, n - 1))} />
                  <button
                    type="button"
                    onClick={() => setQtyKeypadOpen(true)}
                    aria-label="輸入數量"
                    className="min-w-8 rounded-full bg-[#F1E7FD] px-2 py-1 text-xs font-bold tabular-nums text-[#5B3B8C]"
                  >
                    {qty}
                  </button>
                  <IconButton icon="plus" tone="soft" size={26} iconSize={10} aria-label="增加一份" disabled={qty >= 99} onClick={() => setQty((n) => Math.min(99, n + 1))} />
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <PetModalButton appearance="illustrated" tone="secondary" onClick={() => setSelected(null)}>
                取消
              </PetModalButton>
              <PetModalButton appearance="illustrated" disabled={!canAfford} onClick={confirmBuy}>
                {canAfford ? "購買" : "星星幣不夠"}
              </PetModalButton>
            </div>
          </div>
        ) : undefined
      }
    >
      <PetTabs
        value={kind}
        onChange={(next) => {
          setKind(next);
          setSelected(null);
        }}
        options={[
          { value: "食物", label: "食物" },
          { value: "服裝", label: "服裝" },
          { value: "背景", label: "背景" },
        ]}
      />

      {/* 食物、服裝與背景統一三欄；與背包共用縮圖與商品格排版。 */}
      {items.length === 0 ? (
        <p className="text-center text-xs text-[#9C7FC0]">準備中</p>
      ) : (
        <PetItemGrid>
          {items.map((item) => (
            <ShopTile key={item.id} item={item} pet={pet} level={level} selected={item.id === selected} onClick={() => handleTileClick(item)} />
          ))}
        </PetItemGrid>
      )}

    </PetModal>
    {/* 與商店同層，避免數量視窗落在商品捲動區或圓角裁切範圍內。
        key跟著數量，重新開啟仍使用目前數量。 */}
    <QtyKeypadModal key={`qty-${qty}`} open={qtyKeypadOpen} initial={qty} onClose={() => setQtyKeypadOpen(false)} onSave={setQty} />
    </>
  );
}

/** 直接打數量用的小鍵盤彈窗——跟記帳本其他輸入金額的地方（新增交易、存入、對帳）同一個
 *  AmountKeypad，不用原生 `<input type="number">`：那個在手機上跳的是系統鍵盤，跟整個
 *  記帳本的輸入體驗對不上，而且在這種第二層彈窗裡還會把版面頂掉。 */
function QtyKeypadModal({
  open,
  initial,
  onClose,
  onSave,
}: {
  open: boolean;
  initial: number;
  onClose: () => void;
  onSave: (qty: number) => void;
}) {
  const [expr, setExpr] = useState(String(initial));
  const value = evaluateExpr(expr);
  // 1～99，跟伺服器端的上限一致（見 app/api/expenses/pet/route.ts）。
  const canSave = Number.isFinite(value) && value >= 1 && value <= 99;

  return (
    // 跟商店、背包、簽到同一個插畫框：它是從商店裡再開一層的彈窗，長成白色表單的話，
    // 使用者會以為自己跳出遊戲畫面了（養成頁的彈窗統一走 PetModal）。
    <PetModal
      open={open}
      onClose={onClose}
      appearance="illustrated"
      headerIcon={ICON_PATHS.petDialogShop}
      title="要買幾份"
      footer={
        <div className="flex items-center gap-2">
          <PetModalButton appearance="illustrated" tone="secondary" onClick={onClose}>
            取消
          </PetModalButton>
          <PetModalButton
            appearance="illustrated"
            disabled={!canSave}
            onClick={() => {
              onSave(Math.floor(value));
              onClose();
            }}
          >
            確定
          </PetModalButton>
        </div>
      }
    >
      <AmountKeypad expr={expr} onExprChange={setExpr} label="數量" prefix="" />
    </PetModal>
  );
}

function ShopTile({
  item,
  pet,
  level,
  selected,
  onClick,
}: {
  item: PetItem;
  pet: ShopPetState;
  level: number;
  selected: boolean;
  onClick: () => void;
}) {
  const pendingReward = item.kind === "服裝" && item.price === 0 && !outfitUnlocked(item, level);
  const owned = itemOwned(item, pet) && !pendingReward;
  const count = item.kind === "食物" ? (pet.foodCounts[item.id] ?? 0) : 0;
  const thumb = petItemThumb(item);
  // 還沒孵化的造型照樣買得到（先買起來放），只是買完不會自動換上，格子上標幾級才穿得上。
  const unavailable = owned || pendingReward;

  return (
    <button type="button" onClick={onClick} disabled={unavailable} className={petTileClass({ selected: selected && !unavailable, locked: unavailable })}>
      {/* 背景跟服裝的縮圖都是那張大圖裁出來的（背景置中裁成方形、服裝取精靈圖的第一格），
          不走 IconImg——IconImg 是 contain，整張塞進方框會留白或縮成一排小人。
          寬度跟著格子走（兩欄的格子比食物那欄寬很多），高度用 aspect-square 鎖住比例。 */}
      <span className="relative block w-full">
        {thumb ? (
          <span className={"block " + petThumbClass} style={{ background: thumb }} />
        ) : (
          <IconImg src={item.image} alt={item.name} size={52} background={false} />
        )}
        {item.kind === "服裝" && item.minLevel && (
          <span className="absolute right-1.5 top-1.5 rounded-full bg-[#5B3B8C]/75 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">Lv.{item.minLevel}</span>
        )}
      </span>
      <span className={petTileLabelClass}>
        {item.name}
        {/* 持有數量接在名稱後面（飯糰 ×3），不另外做徽章——跟養成頁那排食物同一個寫法。 */}
        {count > 0 && <span className="tabular-nums"> ×{count}</span>}
      </span>
      <span className={`${petTileNoteClass} ${!unavailable && item.price > 0 ? petIllustrated.price : ""}`}>
        {pendingReward ? `Lv.${item.minLevel}獲得` : owned
          ? <span className="rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[#9C94C4]">已擁有</span>
          : item.price === 0 ? "免費" : <StarAmount amount={item.price} />}
      </span>
    </button>
  );
}

/** 「星星圖示 ＋ 數字」。本來是 emoji 的 ⭐，那顆在不同平台長得不一樣（而且都不是
 *  養成頁那套插畫裡的那顆星星），換成跟狀態列同一張 pet-star.png。 */
function StarAmount({ amount }: { amount: number }) {
  return (
    <span className="inline-flex items-center gap-1 align-middle">
      <InlineIcon icon={ICON_PATHS.petHelpStar} className="size-4" />
      <span className="tabular-nums">{amount.toLocaleString("zh-TW")}</span>
    </span>
  );
}
