import { withExpenseMutation } from "@/lib/expenses/mutation.server";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getSessionUser, requireTool } from "@/lib/auth";
import { buyFood, buyWearable, equipWearable, feedPet, redeemCode, settlePetRewards, signInToday, toggleState, todayInTaipei } from "@/lib/expenses/pet.server";
import { petItemById } from "@/lib/expenses/pet";

/** GET 會順便結算一次獎勵——養成頁本身就是使用者會回來看「我賺到幾顆星星幣」的地方，
 *  在這裡結算最直覺（layout 也會結算，兩邊都是冪等的，重複跑不會重複發）。
 *  今天的日期由前端傳，因為伺服器時區不一定跟使用者同一個。 */
export async function GET(request: Request) {
  const user = await requireTool("expenses");
  if (user instanceof NextResponse) return user;

  const { searchParams } = new URL(request.url);
  const today = searchParams.get("today") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) return NextResponse.json({ error: "today 格式要是 YYYY-MM-DD" }, { status: 400 });

  const pet = await settlePetRewards(new ObjectId((await getSessionUser())!.id), today);
  return NextResponse.json({ pet });
}

/** 連買 count 份食物。
 *
 *  一份一份呼叫 buyFood（它本身是原子的「錢夠才扣」），不是先算總價再一次扣：中途星星幣
 *  不夠時前面已經買到的那幾份算數、後面停下來，回傳的是當下真正的狀態。第一份就買不起
 *  才回報錯誤。 */
async function buyFoodBatch(userId: ObjectId, itemId: string, count: number) {
  let last = await buyFood(userId, itemId);
  if ("error" in last) return last;
  for (let i = 1; i < count; i++) {
    const next = await buyFood(userId, itemId);
    if ("error" in next) break;
    last = next;
  }
  return last;
}

async function handlePost(request: Request) {
  const user = await requireTool("expenses");
  if (user instanceof NextResponse) return user;

  const body = await request.json().catch(() => null);
  const action = body?.action;
  const userId = new ObjectId((await getSessionUser())!.id);

  // 簽到沒有品項，只有「今天」——日期由前端傳，伺服器時區不一定跟使用者同一個（跟 GET
  // 同一個理由）。
  if (action === "signin") {
    const today = typeof body?.today === "string" ? body.today : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) return NextResponse.json({ error: "today 格式要是 YYYY-MM-DD" }, { status: 400 });
    const result = await signInToday(userId, todayInTaipei());
    if ("error" in result) return NextResponse.json(result, { status: 409 });
    return NextResponse.json({ pet: result });
  }

  // 活動序號換星星幣。跟簽到一樣沒有品項，所以擋在 itemId 檢查之前。
  if (action === "redeem") {
    const result = await redeemCode(userId, typeof body?.code === "string" ? body.code : "");
    if ("error" in result) return NextResponse.json(result, { status: 409 });
    return NextResponse.json({ pet: result });
  }

  const itemId = typeof body?.itemId === "string" ? body.itemId : "";
  if (!itemId) return NextResponse.json({ error: "缺少 itemId" }, { status: 400 });

  // 食物可以一次買好幾份（商店的數量選擇器）。上限 99 是防呆，不是遊戲規則——沒有上限的話
  // 一個打錯的數字就會把星星幣全部花光。服裝／背景本來就只能有一份，忽略 count。
  const count = Math.min(99, Math.max(1, Math.floor(Number(body?.count) || 1)));
  // 「買」這個動作食物跟服裝／背景是兩條不同的路：食物買了先進背包（buyFood），服裝跟
  // 背景買進背包（buyWearable），不自動換上——由品項自己的 kind 決定要呼叫哪一個，前端不用分開傳。
  const item = petItemById(itemId);
  const result =
    action === "feed"
      ? await feedPet(userId, itemId)
      : action === "buy"
        ? item?.kind === "食物"
          ? await buyFoodBatch(userId, itemId, count)
          : await buyWearable(userId, itemId)
        : action === "equip"
          ? await equipWearable(userId, itemId)
          : action === "toggle"
            ? await toggleState(userId, itemId)
            : { error: "action 只能是 signin、redeem、feed、buy、equip 或 toggle" };

  if ("error" in result) return NextResponse.json(result, { status: 409 });
  return NextResponse.json({ pet: result });
}


export async function POST(request: Request) {
  return withExpenseMutation(request, () => handlePost(request));
}
