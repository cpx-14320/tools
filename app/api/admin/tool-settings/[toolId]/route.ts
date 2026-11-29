import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { normalizeAccess, TOOL_ID } from "@/lib/gamebundle/access";
import { getGamebundleSettings, saveGamebundleAccess } from "@/lib/gamebundle/settings.server";

/** 工具層級的設定（目前只有聚會遊戲室用）。
 *
 *  只有管理員能改——跟 app/api/admin/users 同一套檢查。這支改的是**誰進得來**，
 *  所以權限判斷不能只靠畫面上有沒有顯示那張卡。 */
async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) return { user: null, response: NextResponse.json({ error: "請先登入" }, { status: 401 }) };
  if (!user.isAdmin) return { user: null, response: NextResponse.json({ error: "需要管理者權限" }, { status: 403 }) };
  return { user, response: null };
}

export async function GET(_req: Request, { params }: { params: Promise<{ toolId: string }> }) {
  const { toolId } = await params;
  const { response } = await requireAdmin();
  if (response) return response;
  if (toolId !== TOOL_ID) return NextResponse.json({ error: "這個工具沒有可調整的設定" }, { status: 404 });

  const settings = await getGamebundleSettings();
  return NextResponse.json({ access: settings.access, updatedAt: settings.updatedAt, updatedBy: settings.updatedBy });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ toolId: string }> }) {
  const { toolId } = await params;
  const { user, response } = await requireAdmin();
  if (response) return response;
  if (toolId !== TOOL_ID) return NextResponse.json({ error: "這個工具沒有可調整的設定" }, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as { access?: unknown };
  // normalizeAccess 會把看不懂的值換成預設（往嚴格的那邊倒），所以這裡不用再逐欄檢查。
  const access = normalizeAccess(body.access);
  await saveGamebundleAccess(access, user?.username ?? "unknown");

  return NextResponse.json({ access });
}
