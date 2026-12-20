import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { requireTool } from "@/lib/auth";
import { listHeroBanners, syncHeroBanners, type HeroBannerInput, type HeroBannerPage } from "@/lib/transit/hero-banners";

function requestedPage(request: Request): HeroBannerPage | null {
  const page = new URL(request.url).searchParams.get("page") ?? "home";
  return page === "home" || page === "settings" ? page : null;
}

export async function GET(request: Request) {
  const user = await requireTool("transit");
  if (user instanceof NextResponse) return user;

  const page = requestedPage(request);
  if (!page) return NextResponse.json({ error: "頁面格式錯誤" }, { status: 400 });
  const items = await listHeroBanners(new ObjectId(user.id), page);
  return NextResponse.json({ items });
}

export async function PUT(request: Request) {
  const user = await requireTool("transit");
  if (user instanceof NextResponse) return user;

  const page = requestedPage(request);
  if (!page) return NextResponse.json({ error: "頁面格式錯誤" }, { status: 400 });
  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.items)) return NextResponse.json({ error: "資料格式錯誤" }, { status: 400 });
  const rawItems = body.items;
  const items: HeroBannerInput[] = rawItems
    .map((item: { id?: unknown; title?: unknown; caption?: unknown; image?: unknown }) => ({
      id: typeof item?.id === "string" ? item.id : undefined,
      title: typeof item?.title === "string" ? item.title.trim() : "",
      caption: typeof item?.caption === "string" ? item.caption.trim() : "",
      image: typeof item?.image === "string" ? item.image.trim() : "",
    }));
  if (items.some((item) => !item.image)) return NextResponse.json({ error: "請選擇背景圖" }, { status: 400 });

  const result = await syncHeroBanners(new ObjectId(user.id), items, page);
  return NextResponse.json({ items: result });
}
