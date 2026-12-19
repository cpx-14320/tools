const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');const r=process.cwd()+'/';
const data=JSON.parse(fs.readFileSync(r+'docs/transit/specification-data.json','utf8')),html=fs.readFileSync(r+'docs/transit/搭乘車開發規格書.html','utf8');
assert.equal(data.flows.length,9);assert.equal(data.schemas.filter(x=>x.name.startsWith('transit.')).length,6);
for(const flow of data.flows){for(const source of flow.sources)assert.ok(fs.existsSync(r+source));const ids=new Set(flow.nodes.map(n=>n.id));for(const e of flow.edges){assert.ok(ids.has(e.from));assert.ok(ids.has(e.to));}}
const embedded=html.match(/<script type="application\/json" id="spec-data">([\s\S]*?)<\/script>/);assert.deepEqual(JSON.parse(embedded[1]),data);
for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(script);
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),'Missing anchor '+id);
for(const [,file]of html.matchAll(/lib\/transit\/(accounts\.server\.ts|transactions\.server\.ts|book-source\.server\.ts)/g))assert.fail('Unrelated source '+file);
assert.ok(!html.includes('BYOK另有'));assert.ok(!html.includes('transit.demoBooks'));assert.ok(!html.includes('transit.meta'));assert.ok(!html.includes('companions'));assert.ok(!html.includes('basket.groups'));
console.log('PASS: JSON一致、9流程／6專屬集合、來源與邊節點、唯一ID與目錄、離線腳本語法、未混入記帳模型；未連DB或外部行情');
