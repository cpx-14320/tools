"use client";

import { useState } from "react";
import Link from "next/link";
import { pageAudit } from "./audit-data";
import { colorFamilies, colorUsageAudit, colorUsageInfo } from "./color-usage-data";
import { fieldInputClass } from "@/components/expenses/modal";

/** 依色系比較並追溯頁面。資料為靜態來源候選，不宣稱各狀態同時顯示。 */
export function ColorUsage() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState("");
  const [family, setFamily] = useState("");
  const [scope, setScope] = useState("all");
  const search = query.trim().toLowerCase();
  const rows = colorUsageAudit.filter(row => {
    if (family && row.family !== family) return false;
    if (page && !(scope === "direct" ? row.directPages : row.pages).includes(page)) return false;
    if (scope === "direct" && row.directPages.length === 0) return false;
    if (scope === "definitions" && row.pages.length > 0) return false;
    if (/^#?[0-9a-f]{3,8}$/.test(search)) return row.hex.toLowerCase().startsWith(search.startsWith("#") ? search : "#" + search);
    return !search || [row.hex, row.family, ...row.pages.map(id => pageAudit.find(p => p.id === id)?.label ?? id), ...row.sources.map(s => s.source + " " + s.detail)].join(" ").toLowerCase().includes(search);
  });
  const groups = colorFamilies.map(name => ({name, rows: rows.filter(row => row.family === name)})).filter(group => group.rows.length);
  return <section className="min-w-0 rounded-2xl border border-[#D5C7ED] bg-white p-4 sm:p-6">
    <h2 className="text-lg font-bold text-[#4A3B7C]">色碼、同色系與使用頁面</h2>
    <p className="mt-2 text-sm text-[#82729E]">盤點日期 {colorUsageInfo.date}・共 {colorUsageAudit.length} 個色碼，分為 {colorFamilies.length} 個色系。同色碼合併來源，同色系依深淺排列；半透明色保留為獨立色碼。</p>
    <p className="mt-2 text-xs text-[#82729E]">{colorUsageInfo.method}</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <label className="flex min-w-0 flex-col gap-1 text-xs text-[#82729E]">搜尋色碼、頁面或來源<input aria-label="搜尋色碼、頁面或來源" value={query} onChange={e => setQuery(e.target.value)} placeholder="#9C94C4、首頁、description…" className={fieldInputClass} /></label>
      <label className="flex min-w-0 flex-col gap-1 text-xs text-[#82729E]">使用頁面<select aria-label="色碼使用頁面" value={page} onChange={e => setPage(e.target.value)} className={fieldInputClass}><option value="">所有頁面／定義</option>{pageAudit.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}</select></label>
      <label className="flex min-w-0 flex-col gap-1 text-xs text-[#82729E]">色系<select aria-label="色碼色系" value={family} onChange={e => setFamily(e.target.value)} className={fieldInputClass}><option value="">所有色系</option>{colorFamilies.map(name => <option key={name}>{name}</option>)}</select></label>
      <label className="flex min-w-0 flex-col gap-1 text-xs text-[#82729E]">來源範圍<select aria-label="色碼來源範圍" value={scope} onChange={e => setScope(e.target.value)} className={fieldInputClass}><option value="all">直接、共用與定義</option><option value="direct">頁面直接寫入</option><option value="definitions">尚未追到頁面的定義</option></select></label>
    </div>
    <p className="mt-3 text-xs text-[#82729E]">符合 {rows.length} 個色碼。「直接」表示頁面檔本身有色碼；「共用／條件」表示從共用元件、外殼、彈窗或 CSS 追到的候選。</p>
    <div className="mt-5 flex flex-col gap-6">{groups.map(group => <div key={group.name}>
      <h3 className="mb-3 text-base font-medium">{group.name}（{group.rows.length}）</h3>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{group.rows.map(row => <article key={row.hex} className="min-w-0 rounded-xl border border-[#ECE4FA] p-3">
        <div className="flex items-center gap-3"><span aria-hidden className="relative flex size-10 shrink-0 overflow-hidden rounded-lg border border-[#D5C7ED]"><span className="w-1/2 bg-white" /><span className="w-1/2 bg-[#4A3B7C]" /><span className={`absolute inset-0 ${row.swatchClass}`} /></span><div><h4 className="font-mono text-sm font-medium">{row.hex}</h4><p className="text-xs text-[#82729E]">不透明度 {row.opacity}%</p></div></div>
        {row.opacity < 100 && <p className="mt-1 text-xs text-[#82729E]">透明色會隨底色改變呈現。</p>}
        <p className="mt-3 text-xs font-medium">使用頁面（{row.pages.length}）</p>
        {row.pages.length ? <div className="mt-2 flex flex-wrap gap-2">{row.pages.map(id => { const p = pageAudit.find(p => p.id === id); return p ? <Link key={id} prefetch={false} href={p.href} className="rounded-lg bg-[#F3EFFC] px-2 py-1 text-xs text-[#665098]">{p.label}・{row.directPages.includes(id) ? "直接" : "共用／條件"}</Link> : null; })}</div> : <p className="mt-1 text-xs text-[#82729E]">僅定義或尚未追蹤到；不表示可以刪除。</p>}
        <details className="mt-3 text-xs"><summary className="cursor-pointer text-[#665098]">來源與用途（{row.sources.length}）</summary><ul className="mt-2 flex flex-col gap-3">{row.sources.filter(s => !page || s.pages.includes(page) || s.kind.endsWith("定義")).map((s, i) => <li key={i} className="min-w-0 border-t border-[#ECE4FA] pt-2"><code className="block break-all">{s.source}:{s.line}</code><p className="mt-1 text-[#82729E]">{s.kind}{s.pages.length ? "・" + s.pages.map(id => pageAudit.find(p => p.id === id)?.label ?? id).join("、") : ""}</p><p className="mt-1 break-all font-mono text-[#82729E]">{s.detail}</p></li>)}</ul></details>
      </article>)}</div>
    </div>)}</div>
    {rows.length === 0 && <p className="mt-5 text-sm text-[#82729E]">沒有符合條件的色碼。</p>}
    <details className="mt-5 text-xs text-[#82729E]"><summary className="cursor-pointer">盤點範圍、限制與更新方式</summary><p className="mt-2">{colorUsageInfo.scope}</p><p className="mt-2">{colorUsageInfo.caveats}</p><p className="mt-2">相近色系只供比較，不會自動合併或改色。檔案來源行號由產生器更新；指令：<code>npx tsx scripts/expenses-color-audit.mts</code>。</p></details>
  </section>;
}
