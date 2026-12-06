/** 記帳本色碼來源快照。靜態追蹤頁面引用的宣告、共用元件及CSS，不代表執行時可見結果。 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import postcss from "postcss";

const root = process.cwd();
const output = process.argv[2] ?? path.join(root, "app/tools/expenses/components/color-usage-data.ts");
const auditPath = path.join(root, "app/tools/expenses/components/audit-data.ts");
const audit = { exports: {} as { pageAudit: Page[] } };
new Function("module", "exports", ts.transpileModule(fs.readFileSync(auditPath, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(audit, audit.exports);
type Page = { id: string; label: string; source: string; href: string };
type Origin = { source: string; line: number; detail: string; kind: string; pages: Set<string>; directPages: Set<string> };
type Unit = { file: string; node: ts.Node; name: string };
type Module = { ast: ts.SourceFile; units: Map<string, Unit>; imports: Map<string, { file: string; name: string }> };
const palette = new Map<string, Map<string, Origin>>();
const modules = new Map<string, Module>();
const pageClasses = new Map<string, Set<string>>();
const cssFiles = new Set<string>();
const projectPath = (file: string) => path.relative(root, file).replaceAll("\\", "/");
const inScope = (file: string) => /^(components\/expenses\/|app\/tools\/expenses\/|lib\/expenses\/)/.test(projectPath(file)) && !projectPath(file).startsWith("app/tools/expenses/components/");
function resolve(from: string, request: string): string | null {
  if (!request.startsWith(".") && !request.startsWith("@/")) return null;
  const base = request.startsWith("@/") ? path.join(root, request.slice(2)) : path.resolve(path.dirname(from), request);
  for (const candidate of [base, base + ".tsx", base + ".ts", path.join(base, "index.tsx"), path.join(base, "index.ts")]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile() && inScope(candidate)) return candidate;
  }
  return null;
}
function unwrap(node: ts.Node): ts.Node {
  if (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node)) return unwrap(node.expression);
  return node;
}
function moduleAt(file: string): Module {
  const cached = modules.get(file); if (cached) return cached;
  const ast = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, file.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const mod: Module = { ast, units: new Map(), imports: new Map() }; modules.set(file, mod);
  for (const statement of ast.statements) {
    if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
      const target = resolve(file, statement.moduleSpecifier.text); if (!target) continue;
      if (target.endsWith(".css")) { cssFiles.add(target); continue; }
      if (statement.importClause?.isTypeOnly) continue;
      if (statement.importClause?.name) mod.imports.set(statement.importClause.name.text, { file: target, name: "default" });
      const bindings = statement.importClause?.namedBindings;
      if (bindings && ts.isNamedImports(bindings)) for (const binding of bindings.elements) {
        if (!binding.isTypeOnly) mod.imports.set(binding.name.text, { file: target, name: binding.propertyName?.text ?? binding.name.text });
      }
    } else if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) if (ts.isIdentifier(declaration.name)) {
        const name = declaration.name.text; mod.units.set(name, { file, node: declaration, name });
        if (declaration.initializer) {
          const value = unwrap(declaration.initializer);
          if (ts.isObjectLiteralExpression(value)) for (const property of value.properties) {
            if (ts.isPropertyAssignment(property) && (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) {
              mod.units.set(name + "." + property.name.text, { file, node: property.initializer, name: name + "." + property.name.text });
            }
          }
        }
      }
    } else if ((ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) && statement.name) {
      mod.units.set(statement.name.text, { file, node: statement, name: statement.name.text });
      if (statement.modifiers?.some(m => m.kind === ts.SyntaxKind.DefaultKeyword)) mod.units.set("default", { file, node: statement, name: "default" });
    } else if (ts.isExportAssignment(statement)) mod.units.set("default", { file, node: statement.expression, name: "default" });
  }
  return mod;
}
function normalize(hex: string): string {
  const h = hex.slice(1).toUpperCase(); return "#" + (h.length === 3 || h.length === 4 ? [...h].map(c => c + c).join("") : h);
}
function colorLiterals(value: string): string[] {
  const result: string[] = [];
  for (const match of value.matchAll(/(#[\da-f]{8}\b|#[\da-f]{6}\b|#[\da-f]{4}\b|#[\da-f]{3}\b)(?:\]\/(\d+(?:\.\d+)?))?/gi)) {
    const hex = normalize(match[1]);
    if (match[2] === undefined) result.push(hex);
    else {
      const alpha = (hex.length === 9 ? parseInt(hex.slice(7), 16) / 255 : 1) * Math.min(1, Number(match[2]) / 100);
      result.push(hex.slice(0, 7) + Math.round(alpha * 255).toString(16).padStart(2, "0").toUpperCase());
    }
  }
  for (const match of value.matchAll(/rgba?\(\s*(\d+(?:\.\d+)?)[,\s_]+(\d+(?:\.\d+)?)[,\s_]+(\d+(?:\.\d+)?)(?:[,\s_/]+([\d.]+)(%)?)?\s*\)/gi)) {
    const rgb = match.slice(1, 4).map(Number); if (rgb.some(n => n < 0 || n > 255)) continue;
    const alpha = match[4] === undefined ? 1 : Number(match[4]) / (match[5] ? 100 : 1);
    result.push("#" + rgb.map(n => Math.round(n).toString(16).padStart(2, "0")).join("").toUpperCase() + (alpha < 1 ? Math.round(alpha * 255).toString(16).padStart(2, "0").toUpperCase() : ""));
  }
  for (const match of value.matchAll(/(?:^|\s|:)(?:bg|text|border|outline|ring|fill|stroke|from|via|to)-(white|black|transparent)(?:\/(\d+))?(?=\s|$)/g)) {
    const rgb = match[1] === "white" ? "FFFFFF" : "000000";
    const alpha = match[1] === "transparent" ? 0 : match[2] ? Number(match[2]) / 100 : 1;
    result.push("#" + rgb + (alpha < 1 ? Math.round(alpha * 255).toString(16).padStart(2, "0").toUpperCase() : ""));
  }
  if (/^(white|black|transparent)$/i.test(value.trim())) result.push(value.trim().toLowerCase() === "white" ? "#FFFFFF" : value.trim().toLowerCase() === "black" ? "#000000" : "#00000000");
  return [...new Set(result)];
}
function add(hex: string, file: string, line: number, detail: string, kind: string, page?: Page) {
  const origins = palette.get(hex) ?? new Map<string, Origin>(); palette.set(hex, origins);
  const key = `${file}:${line}:${detail}:${kind}`;
  const origin = origins.get(key) ?? { source: projectPath(file), line, detail: detail.slice(0, 220), kind, pages: new Set<string>(), directPages: new Set<string>() };
  if (page) { origin.pages.add(page.id); if (projectPath(file) === page.source) origin.directPages.add(page.id); }
  origins.set(key, origin);
}
function scanUnit(unit: Unit, page: Page, visited: Set<string>) {
  const key = unit.file + ":" + unit.node.pos; if (visited.has(key)) return; visited.add(key);
  const mod = moduleAt(unit.file);
  function request(name: string, member?: string) {
    const imported = mod.imports.get(name); const file = imported?.file ?? unit.file; const target = moduleAt(file); const targetName = imported?.name ?? name;
    if (path.basename(file) === "theme.ts" && targetName === "notebookTheme") return; // 主題注入的是可用定義，不把所有色碼算成每頁使用。
    const ref = (member && target.units.get(targetName + "." + member)) || target.units.get(targetName); if (ref) scanUnit(ref, page, visited);
  }
  function walk(node: ts.Node) {
    if (ts.isTypeNode(node)) return;
    if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) { request(node.expression.text, node.name.text); return; }
    if (ts.isElementAccessExpression(node) && ts.isIdentifier(node.expression) && node.argumentExpression && ts.isStringLiteral(node.argumentExpression)) { request(node.expression.text, node.argumentExpression.text); return; }
    if (ts.isIdentifier(node)) {
      if ((ts.isPropertyAssignment(node.parent) || ts.isPropertyAccessExpression(node.parent)) && node.parent.name === node) return;
      request(node.text);
    }
    if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node) || ts.isJsxText(node)) {
      const value = node.text, classes = pageClasses.get(page.id)!;
      for (const cls of value.match(/\bex-[\w-]+/g) ?? []) classes.add(cls);
      const line = mod.ast.getLineAndCharacterOfPosition(node.getStart(mod.ast)).line + 1;
      for (const hex of colorLiterals(value)) add(hex, unit.file, line, unit.name + " · " + value.trim(), path.basename(unit.file) === "theme.ts" ? "共用文字／色彩樣式" : "頁面或元件", page);
    }
    ts.forEachChild(node, walk);
  }
  walk(unit.node);
}
const pages = audit.exports.pageAudit;
for (const page of pages) {
  pageClasses.set(page.id, new Set()); const file = path.join(root, page.source), mod = moduleAt(file), visited = new Set<string>();
  // 頁面內全部頂層宣告都計入；共用檔案只追蹤被引用的宣告。涵蓋條件分支及彈窗，不等於同時可見。
  for (const [name, unit] of mod.units) if (!name.includes(".")) scanUnit(unit, page, visited);
  const shell = path.join(root, "components/expenses/expenses-mobile-shell.tsx"); const shellUnit = moduleAt(shell).units.get("ExpensesMobileShell"); if (shellUnit) scanUnit(shellUnit, page, visited);
}
const themeFile = path.join(root, "components/expenses/theme.ts"),theme = { exports: {} as { notebookTheme: Record<string, string> } };
new Function("module", "exports", ts.transpileModule(fs.readFileSync(themeFile, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(theme, theme.exports);
const themeAst = moduleAt(themeFile).ast;
function definitions(node: ts.Node) {
  if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) for (const hex of colorLiterals(node.text)) add(hex, themeFile, themeAst.getLineAndCharacterOfPosition(node.getStart()).line + 1, node.text, "主題定義");
  ts.forEachChild(node, definitions);
} definitions(themeAst);
cssFiles.add(path.join(root, "components/expenses/notebook.css"));
for (const file of cssFiles) {
  const css = postcss.parse(fs.readFileSync(file, "utf8"));
  css.walkDecls(decl => {
    const selector = decl.parent?.type === "rule" ? (decl.parent as postcss.Rule).selector : "";
    const classNames = [...selector.matchAll(/\.([\w-]+)/g)].map(m => m[1]);
    const referenced = decl.value.replace(/var\((--[\w-]+)(?:,\s*([^()]+))?\)/g, (_, key: string, fallback: string) => theme.exports.notebookTheme[key] ?? fallback ?? "");
    for (const hex of colorLiterals(referenced)) {
      const detail = `${selector} · ${decl.prop}: ${decl.value}`; add(hex, file, decl.source?.start?.line ?? 1, detail, "CSS定義");
      for (const page of pages) if (classNames.some(name => pageClasses.get(page.id)!.has(name))) add(hex, file, decl.source?.start?.line ?? 1, detail, "CSS條件來源", page);
    }
  });
}
function hsl(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255),max = Math.max(r, g, b),min = Math.min(r, g, b),d = max - min,l = (max + min) / 2;
  let h = 0; if (d) h = (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  return { h, s: d ? d / (1 - Math.abs(2 * l - 1)) : 0, l, alpha: hex.length === 9 ? parseInt(hex.slice(7), 16) / 255 : 1 };
}
function family(hex: string) {
  const {h, s, l, alpha} = hsl(hex); if (alpha === 0) return "白色、灰色與透明";
  if (s < .13 || l > .965 || l < .07) return "白色、灰色與透明";
  if (h >= 240 && h < 295) return "紫色系";
  if (h >= 295 && h < 345) return "粉色系";
  if (h >= 345 || h < 15) return "紅色系";
  if (h >= 15 && h < 75) return "黃橙與棕色系";
  if (h >= 75 && h < 175) return "綠色系";
  return "藍與青色系";
}
const order = ["紫色系", "粉色系", "紅色系", "黃橙與棕色系", "綠色系", "藍與青色系", "白色、灰色與透明"];
const rows = [...palette].map(([hex, origins]) => {
  const sources = [...origins.values()].map(o => ({...o,pages:[...o.pages],directPages:[...o.directPages]}));
  return { hex, family: family(hex), opacity: Math.round(hsl(hex).alpha * 100), swatchClass: `bg-[${hex}]`, pages: [...new Set(sources.flatMap(s => s.pages))], directPages: [...new Set(sources.flatMap(s => s.directPages))], sources };
}).sort((a, b) => order.indexOf(a.family) - order.indexOf(b.family) || hsl(a.hex).l - hsl(b.hex).l || a.hex.localeCompare(b.hex));
const data = {
  date: "2026-12-06",
  scope: "16個記帳本頁面的可達宣告、共用元件、外殼及notebook.css／theme.ts；排除展示頁、註解、圖片像素及外部套件。",
  method: "靜態引用分析：頁面直接、共用元件及CSS條件來源分開列出，包含彈窗、hover、停用、響應式及資料分支的可能使用；不是瀏覽器可見色或computed style驗證。主題注入僅列定義，不自動歸給所有頁面。",
  caveats: "動態使用者自訂顏色、className傳入值與動態匯入可能無法完整追蹤；CSS依頁面可達class推估候選，尚未驗證完整選擇器、覆蓋與執行條件。RGB/RGBA與短色碼轉成HEX合併，半透明值保留獨立色碼；同色系分組不表示建議合併。",
};
fs.mkdirSync(path.dirname(output), {recursive:true});
fs.writeFileSync(output, "// 由 scripts/expenses-color-audit.mts 產生；請重新執行產生器更新來源行號。\n" + Object.entries({ colorUsageInfo: data, colorFamilies: order, colorUsageAudit: rows }).map(([name, value]) => `export const ${name} = ${JSON.stringify(value, null, 2)};`).join("\n\n") + "\n");
console.log(JSON.stringify({ colors: rows.length, pages: pages.length, sourceFiles: modules.size, cssFiles: cssFiles.size, entries: rows.reduce((n, r) => n + r.sources.length, 0) }));
