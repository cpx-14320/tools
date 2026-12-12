"use client";
/* eslint-disable @next/next/no-location-assign-relative-destination -- 切換資料帳本須完整重載，以丟棄舊帳本的ID、日期狀態與進行中請求，避免跨帳本操作。 */
import { usePathname } from "next/navigation";
import { expenseEvent,expenseFetch } from "@/lib/expenses/request";
export function DemoBookBanner(){
 const pathname = usePathname();
 // 切換提示僅出現在帳本查閱頁，設定及其功能頁不顯示。
 const mainPages = ["/tools/expenses", "/tools/expenses/reports", "/tools/expenses/transactions", "/tools/expenses/assets"];
 if (!mainPages.includes(pathname) && !pathname.startsWith("/tools/expenses/assets/")) return null;
 return <div className="mb-4 rounded-xl border border-[var(--ex-line,#D5C7ED)] bg-[#FCFAFE] px-4 py-3 text-xs text-[#9C94C4]"><button type="button" className="underline underline-offset-2" onClick={()=>expenseEvent(async()=>{await expenseFetch("/api/expenses/book-source",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:"personal"})});window.location.assign("/tools/expenses");})()}>切換為個人帳本</button></div>;}
