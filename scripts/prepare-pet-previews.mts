import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { PET_ITEMS, SPRITE_COLS, SPRITE_ROWS } from "../lib/expenses/pet";

// 原生尺寸裁切PNG保留於素材包；只有網站版縮至250px並轉WebP。動畫與完整場景不覆寫。
const args = process.argv.slice(2);
const options = { source: "", originals: "", output: "public/expenses", mirror: "", assets: "", size: 250, write: false };
const flags = { "--source-dir": "source", "--original-dir": "originals", "--out-dir": "output", "--mirror-dir": "mirror", "--asset-root": "assets", "--size": "size" } as const;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--write") { options.write = true; continue; }
  if (args[i] === "--help") {
    console.log("npm run assets:pet -- --source-dir <原始精靈圖與背景資料夾> --original-dir <裁切原圖備份> [--out-dir public/expenses] [--mirror-dir <網站輸出備份>] [--asset-root <素材包>] [--size 250] [--write]\n預設只預覽；服裝裁第一格，孵化裁第2列第4格，背景頂端置中裁正方形");
    process.exit(0);
  }
  const key = flags[args[i] as keyof typeof flags];
  const value = args[++i];
  if (!key || !value) throw new Error("不明或缺少參數");
  if (key === "size") options.size = Number(value);
  else options[key] = path.resolve(value);
}
if (!options.source || !options.originals || !Number.isInteger(options.size) || options.size < 1) throw new Error("請提供 --source-dir、--original-dir 與有效尺寸");
const hash = (buffer: Buffer) => createHash("sha256").update(buffer).digest("hex");
const sourceDir = path.resolve(options.source);
const outputDir = path.resolve(options.output);
const items = PET_ITEMS.filter(item => item.kind !== "食物");
// 先完整讀取與驗證，再寫入，避免來源缺漏時產出半套素材。
const inputs = await Promise.all(items.map(async item => {
  const sourceFile = path.join(sourceDir, path.basename(item.image));
  const input = await readFile(sourceFile);
  const meta = await sharp(input).metadata();
  if (!meta.width || !meta.height) throw new Error(`圖片尺寸無效：${sourceFile}`);
  if (item.kind !== "背景" && (meta.width % SPRITE_COLS || meta.height % SPRITE_ROWS)) throw new Error(`精靈圖格數不符：${sourceFile}`);
  return { item, sourceFile, input, width: meta.width, height: meta.height };
}));
const images: Record<string, string> = {};
const records = [];
for (const { item, sourceFile, input, width, height } of inputs) {
  const cellWidth = width / SPRITE_COLS, cellHeight = height / SPRITE_ROWS;
  const side = Math.min(width, height);
  const hatch = item.kind === "狀態" && !item.action;
  const crop = item.kind === "背景"
    ? { left: Math.floor((width - side) / 2), top: 0, width: side, height: side }
    : { left: (hatch ? 3 : 0) * cellWidth, top: (hatch ? 1 : 0) * cellHeight, width: cellWidth, height: cellHeight };
  const name = `pet-preview-${item.id}`;
  const png = await sharp(input).extract(crop).png().toBuffer();
  const result = await sharp(png).resize({ width: options.size, height: options.size, fit: "contain", background: "#FFFFFF00", withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toBuffer({ resolveWithObject: true });
  const originalFile = path.join(options.originals, name + ".png");
  const outputFile = path.join(outputDir, name + ".webp");
  images[item.id] = `/expenses/${name}.webp`;
  records.push({ id: item.id, name: item.name, kind: item.kind, sourceFile, sourceWidth: width, sourceHeight: height, sourceBytes: input.length, sourceSha256: hash(input), crop, originalFile, originalSha256: hash(png), originalBytes: png.length, outputFile, publicPath: images[item.id], width: result.info.width, height: result.info.height, outputBytes: result.data.length, outputSha256: hash(result.data) });
  if (options.write) {
    await mkdir(options.originals, { recursive: true });
    await mkdir(outputDir, { recursive: true });
    await writeFile(originalFile, png);
    await writeFile(outputFile, result.data);
    if (options.mirror) { await mkdir(options.mirror, { recursive: true }); await writeFile(path.join(options.mirror, name + ".webp"), result.data); }
  }
}
if (options.write) {
  await writeFile(path.resolve("lib/expenses/pet-previews.json"), JSON.stringify({ images }, null, 2) + "\n");
  if (options.assets) {
    const relative = (file: string) => path.relative(options.assets, file).replaceAll("\\", "/");
    const recordFile = path.join(options.assets, "生成紀錄/養成預覽裁切.json");
    await mkdir(path.dirname(recordFile), { recursive: true });
    const entries = records.map(record => ({ ...record, sourceFile: relative(record.sourceFile), originalFile: relative(record.originalFile), outputFile: relative(record.outputFile) }));
    await writeFile(recordFile, JSON.stringify({ updatedAt: new Date().toISOString(), policy: "原生尺寸裁切PNG不縮小；網站用250px WebP；背景取頂端置中", records: entries }, null, 2) + "\n");
    const indexFile = path.join(options.assets, "最新版素材清單.json");
    const index = JSON.parse(await readFile(indexFile, "utf8"));
    index.petPreviews = entries;
    index.updatedAt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date());
    await writeFile(indexFile, JSON.stringify(index, null, 2) + "\n");
    const overviewFile = path.join(options.assets, "最新版素材總覽.html");
    let overview = await readFile(overviewFile, "utf8");
    const section = `<section id="pet-previews"><h2>養成預覽裁切原圖</h2><p>PNG保留原生裁切尺寸，網頁使用250px WebP；完整動畫與場景原圖保留</p><div class="grid">${entries.map(entry => `<article data-name="${entry.id}"><a href="${encodeURI(entry.originalFile)}"><img loading="lazy" src="${encodeURI(entry.originalFile)}" alt="${entry.name}"></a><p>${entry.name} · ${entry.crop.width} × ${entry.crop.height}</p></article>`).join("")}</div></section>`;
    overview = overview.includes('id="pet-previews"') ? overview.replace(/<section id="pet-previews">[\s\S]*?<\/section>/, section) : overview.replace("</main>", section + "</main>");
    await writeFile(overviewFile, overview);
  }
}
const sourceBytes = records.reduce((sum, record) => sum + record.sourceBytes, 0);
const outputBytes = records.reduce((sum, record) => sum + record.outputBytes, 0);
console.log(JSON.stringify({ mode: options.write ? "write" : "preview", count: records.length, sourceBytes, outputBytes, reduction: `${((1 - outputBytes / sourceBytes) * 100).toFixed(1)}%`, originals: options.originals, records: records.map(({ id, crop, outputBytes }) => ({ id, crop, outputBytes })) }, null, 2));
