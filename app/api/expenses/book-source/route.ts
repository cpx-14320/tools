import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getSessionUser,hasToolAccess } from "@/lib/auth";
import { resolveExpenseBookId } from "@/lib/expenses/book-source.server";
import { getDb } from "@/lib/mongodb";
import { seedExpensesPresets } from "@/lib/expenses/presets.server";
export async function POST(request:Request){
 const user=await getSessionUser();if(!user)return NextResponse.json({error:"請先登入"},{status:401});if(!hasToolAccess(user,"expenses"))return NextResponse.json({error:"沒有記帳本權限"},{status:403});
 const body=await request.json().catch(()=>null);if(body?.mode!=="demo"&&body?.mode!=="personal")return NextResponse.json({error:"請選擇個人或範例帳本"},{status:400});
 const ownerId=new ObjectId(user.id);await seedExpensesPresets(ownerId,{includeDemoData:false});
 const expected=request.headers.get("X-Expense-Book-Id");
 if(expected&&expected!==(await resolveExpenseBookId(ownerId)).toHexString())return NextResponse.json({error:"帳本已在其他分頁切換，請重新整理後再操作"},{status:409});
 const meta=(await getDb()).collection("expenses.meta");
 const previous=await meta.findOne({userId:ownerId});
 await meta.updateOne({userId:ownerId},{$set:{bookMode:body.mode,...(body.mode==="personal"?{personalBookStartedAt:previous?.personalBookStartedAt??new Date()}:{})}});return NextResponse.json({ok:true});
}
