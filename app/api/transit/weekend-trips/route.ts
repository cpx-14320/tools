import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { requireTool } from "@/lib/auth";
import { listWeekendTrips, syncWeekendTrips, type WeekendTripInput } from "@/lib/transit/weekend-trips";

export async function GET() {
  const user = await requireTool("transit");
  if (user instanceof NextResponse) return user;

  const items = await listWeekendTrips(new ObjectId(user.id));
  return NextResponse.json({ items });
}

export async function PUT(request: Request) {
  const user = await requireTool("transit");
  if (user instanceof NextResponse) return user;

  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.items)) return NextResponse.json({ error: "資料格式錯誤" }, { status: 400 });
  const rawItems = body.items;
  const items: WeekendTripInput[] = rawItems
    .map((item: { id?: unknown; title?: unknown; caption?: unknown; image?: unknown }) => ({
      id: typeof item?.id === "string" ? item.id : undefined,
      title: typeof item?.title === "string" ? item.title.trim() : "",
      caption: typeof item?.caption === "string" ? item.caption.trim() : "",
      image: typeof item?.image === "string" ? item.image.trim() : "",
    }));
  if (items.some((item) => !item.image)) return NextResponse.json({ error: "請選擇背景圖" }, { status: 400 });

  const result = await syncWeekendTrips(new ObjectId(user.id), items);
  return NextResponse.json({ items: result });
}
