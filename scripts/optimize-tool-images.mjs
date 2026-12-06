import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

// 預設僅預覽；--write 才輸出。保留原圖、不放大、不裁切，WebP保留透明度。
const args = process.argv.slice(2);
const options = { dir: 'public/expenses', outDir: '', size: 256, sourceSize: 1254, heroWidth: 860, heroes: [], quality: 90, write: false, manifest: '', prefix: '' };
const flags = { '--dir': 'dir', '--out-dir': 'outDir', '--size': 'size', '--source-size': 'sourceSize', '--hero-width': 'heroWidth', '--heroes': 'heroes', '--quality': 'quality', '--manifest': 'manifest', '--url-prefix': 'prefix' };
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--write') { options.write = true; continue; }
  if (args[i] === '--help') { console.log('node scripts/optimize-tool-images.mjs --dir public/expenses --size 256 --source-size 1254 --heroes setting-hero,main-kv-01 --hero-width 860 [--out-dir public/expenses] [--quality 90] [--url-prefix /expenses] [--manifest lib/expenses/optimized-images.json] [--write]\n預設預覽；保留PNG原圖。--heroes接受逗號分隔檔名（可省略副檔名）。'); process.exit(0); }
  const key = flags[args[i]];
  if (!key || args[i + 1] === undefined) throw new Error(`Unknown/incomplete argument: ${args[i]}`);
  const value = args[++i];
  options[key] = ['size','sourceSize','heroWidth','quality'].includes(key) ? Number(value) : key === 'heroes' ? value.split(',').filter(Boolean).map(n => n.replace(/\.png$/i, '')) : value;
}
for (const key of ['size','sourceSize','heroWidth']) if (!Number.isInteger(options[key]) || options[key] < 1) throw new Error(`Invalid ${key}`);
if (!Number.isInteger(options.quality) || options.quality < 1 || options.quality > 100) throw new Error('Quality must be 1..100');
const dir = path.resolve(options.dir);
const outDir = options.outDir ? path.resolve(options.outDir) : dir;
if (options.write) await mkdir(outDir, { recursive: true });
const prefix = (options.prefix || '/' + path.basename(outDir)).replace(/\/$/, '');
const files = (await readdir(dir, {withFileTypes:true})).filter(d => d.isFile() && /\.png$/i.test(d.name)).map(d => d.name).sort();
for (const hero of options.heroes) if (!files.some(n => path.parse(n).name === hero)) throw new Error(`Missing hero PNG: ${hero}`);
const images = {}, records = [];
for (const name of files) {
  const source = await readFile(path.join(dir, name));
  const metadata = await sharp(source).metadata();
  const hero = options.heroes.includes(path.parse(name).name);
  if (!hero && (metadata.width !== options.sourceSize || metadata.height !== options.sourceSize)) continue;
  const outputName = path.parse(name).name + '.webp';
  const result = await sharp(source).resize({ width: hero ? options.heroWidth : options.size, withoutEnlargement: true }).webp({quality:options.quality, alphaQuality:100, effort:6}).toBuffer({resolveWithObject:true});
  const target = path.join(outDir, outputName);
  if (options.write) {
    const previous = await readFile(target).catch(error => { if (error.code === 'ENOENT') return null; throw error; });
    if (!previous || !previous.equals(result.data)) await writeFile(target, result.data);
  }
  images[`${prefix}/${name}`] = `${prefix}/${outputName}`;
  records.push({name,sourceFile:path.relative(process.cwd(),path.join(dir,name)).replaceAll("\\","/"),outputName,kind:hero?'hero':'icon',width:result.info.width,height:result.info.height,sourceWidth:metadata.width,sourceHeight:metadata.height,sourceBytes:source.length,outputBytes:result.data.length,sourceSha256:createHash('sha256').update(source).digest('hex'),outputSha256:createHash('sha256').update(result.data).digest('hex')});
}
if (options.manifest && options.write) { const target=path.resolve(options.manifest); await mkdir(path.dirname(target),{recursive:true}); const content=JSON.stringify({images,records},null,2)+'\n'; const old=await readFile(target,'utf8').catch(error=>{if(error.code==='ENOENT')return '';throw error});if(old!==content)await writeFile(target,content); }
const input=records.reduce((s,x)=>s+x.sourceBytes,0),output=records.reduce((s,x)=>s+x.outputBytes,0);
console.log(JSON.stringify({mode:options.write?'write':'preview',directory:dir,outputDirectory:outDir,icons:records.filter(x=>x.kind==='icon').length,heroes:records.filter(x=>x.kind==='hero').map(({name,width,height})=>({name,width,height})),sourceBytes:input,webpBytes:output,reduction:input?`${((1-output/input)*100).toFixed(1)}%`:'0%',originalsRetained:true},null,2));
