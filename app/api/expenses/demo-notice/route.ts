import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getSessionUser, hasToolAccess } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
export async function POST() {
 const user = await getSessionUser();
 if (!user) return NextResponse.json({error:"請先登入"},{status:401});
 if (!hasToolAccess(user,"expenses")) return NextResponse.json({error:"沒有記帳本權限"},{status:403});
 const result = await (await getDb()).collection("expenses.meta").updateOne({userId:new ObjectId(user.id)},{$set:{demoNoticeDismissed:true}});
 if (!result.matchedCount) return NextResponse.json({error:"請重新載入帳本後再試"},{status:409});
 return NextResponse.json({ok:true});
}
