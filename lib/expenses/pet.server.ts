import { todayInTaipei } from "./date-filter";
import { ObjectId } from "mongodb";
import { getDb } from "../mongodb";
import {
  DEFAULT_BACKGROUND_ID,
  DEFAULT_HATCHED_OUTFIT_ID,
  DEFAULT_OUTFIT_ID,
  EGG_OUTFIT_ID,
  PET_HATCH_LEVEL,
  PET_ITEMS,
  levelFromXp,
  outfitUnlocked,
  petItemById,
  signinCoins,
  signinKey,
  signinStreakDay,
  type PetReward,
} from "./pet";

interface PetDoc {
  _id: ObjectId;
  userId: ObjectId;
  coins: number;
  xp: number;
  /** 目前穿在身上的服裝 id。 */
  outfitId: string;
  /** 已經買過的服裝（一次性購買，可以重複換穿，不會用掉）。 */
  ownedOutfitIds: string[];
  /** 目前的場地背景 id／已經買過的背景。規則跟服裝一樣，欄位分開存。
   *  舊文件沒有這兩個欄位（背景商品加進來之前建的），讀出來時用預設值補齊。 */
  backgroundId?: string;
  ownedBackgroundIds?: string[];
  /** 食物庫存：買了先進背包，要自己點了餵才會消耗、換成經驗值——不是買了就直接吃掉。
   *  舊文件可能沒有這個欄位（這個欄位加進來之前建的），讀出來時用 ?? {} 補齊。 */
  foodCounts?: Record<string, number>;
  /** 已經買到的動作狀態／目前勾起來會隨機演出的那幾個。狀態可以同時勾很多個（跟服裝
   *  背景只能擇一不同），所以 current 這一側也是陣列。舊文件沒有這兩個欄位。 */
  ownedStateIds?: string[];
  activeStateIds?: string[];
  /** 已經發過的獎勵 key——結算每次進記帳本都會跑，靠這個確保同一筆獎勵只發一次。 */
  claimedKeys: string[];
  createdAt: Date;
}

export interface PetStateDTO {
  coins: number;
  xp: number;
  outfitId: string;
  ownedOutfitIds: string[];
  backgroundId: string;
  ownedBackgroundIds: string[];
  foodCounts: Record<string, number>;
  ownedStateIds: string[];
  activeStateIds: string[];
  /** 今天已簽到時是連續簽到的第幾天；尚未主動簽到為0，讀取不會自動發獎勵。 */
  signinStreak: number;
  /** 這一次結算剛發出去的獎勵，給畫面上跳提示用。 */
  justEarned: PetReward[];
  /** 這一次結算剛好跨過孵化等級——畫面要播一次孵化動畫再回到待機（見 pet-view.tsx）。
   *  只有真的孵化的那一次是 true，重新整理之後就不會再是了。 */
  justHatched: boolean;
}

function collection() {
  return getDb().then((db) => db.collection<PetDoc>("expenses.pet"));
}

/** 跟固定收支那邊同一套：一律用台北時區的今天，不是伺服器所在時區的今天。 */
export { todayInTaipei } from "./date-filter";

function toDTO(doc: PetDoc, justEarned: PetReward[] = [], today = todayInTaipei(), justHatched = false): PetStateDTO {
  const claimed = new Set(doc.claimedKeys);
  return {
    coins: doc.coins,
    xp: doc.xp,
    outfitId: doc.outfitId,
    ownedOutfitIds: ownedList(doc, "服裝"),
    backgroundId: doc.backgroundId ?? DEFAULT_BACKGROUND_ID,
    ownedBackgroundIds: ownedList(doc, "背景"),
    foodCounts: doc.foodCounts ?? {},
    ownedStateIds: ownedList(doc, "狀態"),
    activeStateIds: doc.activeStateIds ?? [],
    signinStreak: claimed.has(signinKey(today)) ? signinStreakDay(claimed, today) : 0,
    justEarned,
    justHatched,
  };
}

/** 商店下架的食物（改版前買的壽司之類）留在背包裡只會變成「看不到也餵不了」的孤兒數量
 *  ——餵食鍵只畫 PET_ITEMS 裡的食物，feedPet 又查不到這個 id。所以讀到就順手 $unset
 *  清掉，清過一次之後這段就不會再做事。 */
async function dropRetiredFoods(doc: PetDoc): Promise<PetDoc> {
  const retired = Object.keys(doc.foodCounts ?? {}).filter((id) => petItemById(id)?.kind !== "食物");
  if (retired.length === 0) return doc;
  const col = await collection();
  const updated = await col.findOneAndUpdate(
    { _id: doc._id },
    { $unset: Object.fromEntries(retired.map((id) => [`foodCounts.${id}`, ""])) },
    { returnDocument: "after" },
  );
  return updated ?? doc;
}

/** 讀取（沒有就建一個初始狀態）。第一次進養成頁的人直接有一套預設服裝、0 幣 0 經驗。 */
async function ensurePet(userId: ObjectId): Promise<PetDoc> {
  const col = await collection();
  const existing = await col.findOne({ userId });
  if (existing) return dropRetiredFoods(existing);
  const doc: PetDoc = {
    _id: userId,
    userId,
    coins: 0,
    xp: 0,
    outfitId: DEFAULT_OUTFIT_ID,
    ownedOutfitIds: [DEFAULT_OUTFIT_ID],
    backgroundId: DEFAULT_BACKGROUND_ID,
    ownedBackgroundIds: [DEFAULT_BACKGROUND_ID],
    foodCounts: {},
    ownedStateIds: [],
    activeStateIds: [],
    claimedKeys: [],
    createdAt: new Date(),
  };
  await col.updateOne({ _id: userId, userId }, { $setOnInsert: doc }, { upsert: true });
  return (await col.findOne({ userId })) ?? doc;
}

/** 養成與帳本無關：簽到與活動序號由各自操作發星星，讀取不結算收支／預算獎勵。 */
export async function settlePetRewards(userId: ObjectId, today: string): Promise<PetStateDTO> {
  const pet = await ensurePet(userId);
  const hatched = await maybeHatch(pet);
  const updated = hatched ? await (await collection()).findOne({ _id: pet._id }) : pet;
  return toDTO(updated ?? pet, [], today, hatched);
}

/** 孵化那一次的自動換裝（見 settlePetRewards 裡的說明）。回傳有沒有真的換到。 */
const HATCHED_KEY = "hatched";

async function maybeHatch(pet: PetDoc): Promise<boolean> {
  if (levelFromXp(pet.xp).level < PET_HATCH_LEVEL) return false;
  if (pet.claimedKeys.includes(HATCHED_KEY)) return false;
  const col = await collection();
  // 身上還是蛋、或存著一個已經不存在的造型（改版前的 outfit-mint 之類）才換——
  // 已經自己挑過造型的人不要被蓋掉。
  const current = petItemById(pet.outfitId);
  const takeDefault = current?.kind !== "服裝" || pet.outfitId === EGG_OUTFIT_ID;
  const res = await col.updateOne(
    { _id: pet._id, claimedKeys: { $ne: HATCHED_KEY } },
    { $push: { claimedKeys: HATCHED_KEY }, ...(takeDefault ? { $set: { outfitId: DEFAULT_HATCHED_OUTFIT_ID } } : {}) },
  );
  return res.modifiedCount === 1;
}

// 買／餵／買服裝這三個都是「先讀出來檢查夠不夠，再 $inc 扣掉」。那個先讀後寫之間有
// 空隙：同一個人連點兩下、或兩個分頁同時按，兩個請求會讀到同一份餘額、各自都通過檢查、
// 然後各扣一次——星星幣會被扣成負的，背包數量也會。（跟 settlePetRewards 當初重複發獎
// 是同一種 TOCTOU。）
//
// 所以條件直接寫進 updateOne 的 filter 裡，由資料庫在同一個原子操作裡判斷：條件不成立
// 就不會有任何一筆被改到，回傳的 matchedCount 是 0，那時才回報錯誤。findOneAndUpdate
// 一併把更新後的文件拿回來，不用自己在記憶體裡算一份可能已經過期的狀態。

/** 今日簽到——按鈕按下去才發，不是打開記帳本就自動算。
 *
 *  「還沒簽過」寫進 updateOne 的 filter 裡，由資料庫在同一個原子操作判斷：連點兩下的
 *  第二下匹配不到（第一下已經把 key push 進去了），不會重複加幣。拿到的幣數看的是
 *  「這是連續第幾天」，所以要先算 streak 再寫入。 */
export async function signInToday(userId: ObjectId, today: string): Promise<PetStateDTO | { error: string }> {
  const pet = await ensurePet(userId);
  const key = signinKey(today);
  if (pet.claimedKeys.includes(key)) return { error: "今天已經簽到過了" };

  // signinStreakDay 吃的是「還沒簽到」的狀態，回傳的就是今天會算第幾天。
  const streakDay = signinStreakDay(new Set(pet.claimedKeys), today);
  const coins = signinCoins(streakDay);

  const col = await collection();
  const updated = await col.findOneAndUpdate(
    { _id: pet._id, claimedKeys: { $ne: key } },
    { $inc: { coins }, $push: { claimedKeys: key } },
    { returnDocument: "after" },
  );
  if (!updated) return { error: "今天已經簽到過了" };
  return toDTO(updated, [{ key, coins, label: streakDay > 1 ? `連續簽到第 ${streakDay} 天` : "今日簽到" }], today);
}

/** 買食物——先進背包，不會立刻吃掉，要另外呼叫 feedPet 才會消耗。 */
export async function buyFood(userId: ObjectId, itemId: string): Promise<PetStateDTO | { error: string }> {
  const item = petItemById(itemId);
  if (!item || item.kind !== "食物") return { error: "找不到這個食物" };

  const pet = await ensurePet(userId);
  const col = await collection();
  // coins: { $gte: price } 是「錢夠才扣」的條件，不是先查再扣。
  const updated = await col.findOneAndUpdate(
    { _id: pet._id, coins: { $gte: item.price } },
    { $inc: { coins: -item.price, [`foodCounts.${itemId}`]: 1 } },
    { returnDocument: "after" },
  );
  if (!updated) return { error: "星星幣不夠" };
  return toDTO(updated);
}

/** 餵食——只能餵背包裡已經買好的，吃掉一份換成經驗值，不另外扣星星幣（買的時候已經扣過了）。 */
export async function feedPet(userId: ObjectId, itemId: string): Promise<PetStateDTO | { error: string }> {
  const item = petItemById(itemId);
  if (!item || item.kind !== "食物" || !item.xp) return { error: "找不到這個食物" };

  const pet = await ensurePet(userId);
  const col = await collection();
  // 「背包裡至少還有一份」當成更新條件，連點兩下的第二下會匹配不到、直接失敗，
  // 不會把數量扣成負的。
  const updated = await col.findOneAndUpdate(
    { _id: pet._id, [`foodCounts.${itemId}`]: { $gte: 1 } },
    { $inc: { xp: item.xp, [`foodCounts.${itemId}`]: -1 } },
    { returnDocument: "after" },
  );
  if (!updated) return { error: "背包裡沒有這個食物，先去商店買" };
  return toDTO(updated);
}

/** 服裝跟背景的規則完全一樣：買一次就永久擁有、可以無限次換來換去、換的時候不用再付錢，
 *  差別只在存進文件的哪兩個欄位。所以共用同一段邏輯，不要為了兩種東西複製兩份。 */
const WEARABLES = {
  服裝: { owned: "ownedOutfitIds", current: "outfitId", missing: "還沒有這件服裝", duplicate: "這件已經有了" },
  背景: { owned: "ownedBackgroundIds", current: "backgroundId", missing: "還沒有這個背景", duplicate: "這個背景已經有了" },
  // 狀態也是「買一次就永久擁有」，差別在它可以同時勾很多個，所以沒有 current 這個欄位
  // ——要勾／取消勾用 toggleState，不是 equipWearable。
  狀態: { owned: "ownedStateIds", current: null, missing: "還沒有這個狀態", duplicate: "這個狀態已經有了" },
} as const;

/** 服裝／背景目前擁有哪些。
 *
 *  免費的那一件（預設服裝、預設背景）一律算擁有，不管有沒有真的在清單裡——它們是每個人
 *  的起點，不該因為資料是舊格式、或 $push 在沒有這個欄位的文件上建了一個只有新東西的
 *  陣列，就變成「要再買一次」。 */
function ownedList(pet: PetDoc, kind: keyof typeof WEARABLES): string[] {
  const stored = kind === "服裝" ? pet.ownedOutfitIds : kind === "背景" ? (pet.ownedBackgroundIds ?? []) : (pet.ownedStateIds ?? []);
  const free = PET_ITEMS.filter((i) => i.kind === kind && i.price === 0).map((i) => i.id);
  return [...new Set([...free, ...(stored ?? [])])];
}

/** 買服裝或背景（已經有的不能重複買）。
 *
 *  **買完不會自動換上**：商店只負責花錢，換裝一律是背包的事（見 equipWearable）。
 *  以前買完會直接換上，同一個格子有時候扣錢有時候換裝，差別只在這件有沒有買過——
 *  使用者記不住、而且猜錯會花掉星星幣；拆開之後商店裡的每一格一定是花錢，要換穿
 *  哪一套、換哪個場地都回到背包自己挑，兩邊的動作不會混在一起。
 *
 *  還沒孵化就買的造型一樣可以買（穿不上，見 equipWearable）：星星幣是記帳賺來的，
 *  不該因為等級還沒到就連買都不能買；等孵化了再去背包換上。 */
export async function buyWearable(userId: ObjectId, itemId: string): Promise<PetStateDTO | { error: string }> {
  const item = petItemById(itemId);
  if (item?.kind !== "服裝" && item?.kind !== "背景") return { error: "找不到這個商品" };
  const fields = WEARABLES[item.kind];

  const pet = await ensurePet(userId);
  if (ownedList(pet, item.kind).includes(itemId)) return { error: fields.duplicate };

  const col = await collection();
  // 跟 buyFood 同一個道理：錢夠不夠、以及「還沒買過」都寫進 filter，連點兩下的第二下
  // 匹配不到（第一下已經把 itemId $push 進去了），不會扣兩次錢也不會在清單裡存兩筆。
  const updated = await col.findOneAndUpdate(
    { _id: pet._id, coins: { $gte: item.price }, [fields.owned]: { $ne: itemId } },
    { $inc: { coins: -item.price }, $push: { [fields.owned]: itemId } },
    { returnDocument: "after" },
  );
  if (!updated) return { error: pet.coins < item.price ? "星星幣不夠" : fields.duplicate };
  return toDTO(updated);
}

/** 勾起／取消勾選一個動作狀態。
 *
 *  跟服裝、背景不一樣：狀態可以同時勾很多個，養成頁的角色會從勾起來的那幾個裡隨機挑
 *  一個演，所以這裡是 $addToSet／$pull 一個陣列，不是 $set 一個欄位。
 *  $addToSet 本身就擋掉重複，連點兩下不會存兩筆。 */
export async function toggleState(userId: ObjectId, itemId: string): Promise<PetStateDTO | { error: string }> {
  const item = petItemById(itemId);
  if (item?.kind !== "狀態" || !item.action) return { error: "找不到這個狀態" };

  const pet = await ensurePet(userId);
  if (!ownedList(pet, "狀態").includes(itemId)) return { error: "還沒有這個狀態" };

  const col = await collection();
  const active = pet.activeStateIds ?? [];
  const updated = await col.findOneAndUpdate(
    { _id: pet._id },
    active.includes(itemId) ? { $pull: { activeStateIds: itemId } } : { $addToSet: { activeStateIds: itemId } },
    { returnDocument: "after" },
  );
  return toDTO(updated ?? pet);
}

/** 換上已經擁有的服裝或背景。 */
export async function equipWearable(userId: ObjectId, itemId: string): Promise<PetStateDTO | { error: string }> {
  const item = petItemById(itemId);
  // 狀態不走這條（它是複選，見 toggleState）。
  if (!item || (item.kind !== "服裝" && item.kind !== "背景")) return { error: "找不到這個商品" };
  const fields = WEARABLES[item.kind];

  const pet = await ensurePet(userId);
  if (!ownedList(pet, item.kind).includes(itemId)) return { error: fields.missing };
  // 等級不夠的造型穿不上。前端的格子已經點不動了，這裡再擋一次——API 是公開的，
  // 而且畫面會依 effectiveOutfitId 退回蛋，存進去只會變成「資料說穿著、畫面是顆蛋」。
  if (item.kind === "服裝" && !outfitUnlocked(item, levelFromXp(pet.xp).level)) {
    return { error: `Lv.${PET_HATCH_LEVEL} 孵化之後才能換造型` };
  }

  const col = await collection();
  await col.updateOne({ _id: pet._id }, { $set: { [fields.current]: itemId } });
  return toDTO({ ...pet, [fields.current]: itemId });
}

/** 活動序號可以換到的星星幣。 */
export const REDEEM_COINS = 100_000;

/** 目前有效的活動序號。寫成一組而不是一個字串：之後要發第二組、或把舊的停掉，
 *  改這一份就好，不用動底下的邏輯。比對一律轉小寫＋去頭尾空白——使用者是用手打的，
 *  大小寫跟多打一個空格不該算錯。 */
const REDEEM_CODES = new Set(["cpx1104"]);

/** 輸入活動序號換星星幣。
 *
 *  **刻意可以重複輸入**：這組序號是自己人在用的（調整存量、試畫面用），不是對外的
 *  一次性兌換碼，所以不記「誰換過了」。真的要做成一人一次的活動碼時，再在 pet 文件上
 *  加一個 redeemedCodes 陣列、用 `$ne` 當條件擋重複（做法跟簽到的 claimedKeys 一樣）。 */
export async function redeemCode(userId: ObjectId, code: string): Promise<PetStateDTO | { error: string }> {
  const normalized = code.trim().toLowerCase();
  if (!normalized) return { error: "請輸入活動序號" };
  if (!REDEEM_CODES.has(normalized)) return { error: "序號不正確，請確認後再試一次" };

  const pet = await ensurePet(userId);
  const col = await collection();
  const updated = await col.findOneAndUpdate({ _id: pet._id }, { $inc: { coins: REDEEM_COINS } }, { returnDocument: "after" });
  if (!updated) return { error: "兌換失敗，請稍後再試" };
  return toDTO(updated);
}
