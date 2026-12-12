import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
const root = process.cwd();
const code = ts.transpileModule(fs.readFileSync(path.join(root, 'lib/mongodb.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
let passed = 0;
function fixture(options = {}) {
  const counts = { clients: 0, connects: 0, closes: 0, indexes: 0, writes: 0 };
  const errors = { connection: new Error('getaddrinfo ENOTFOUND test.invalid'), index: new Error('index initialization failed'), registry: new Error('registry unavailable') };
  const db = { collection(name) { return {
    async createIndex() { counts.indexes++; if (name === 'expenses.demoTemplates' && options.failIndex) { options.failIndex = false; throw errors.index; } },
    async updateOne() { counts.writes++; if (options.failRegistry) { options.failRegistry = false; throw errors.registry; } },
  }; } };
  class MongoClient {
    constructor() { counts.clients++; }
    async connect() { counts.connects++; if (options.failConnection) { options.failConnection = false; throw errors.connection; } return this; }
    async close() { counts.closes++; }
    db() { return db; }
  }
  const shared = options.shared ?? {};
  const testModule = { exports: {} };
  vm.runInNewContext(code, { module: testModule, exports: testModule.exports, require(name) { if (name === 'mongodb') return { MongoClient }; if (name === './tools-registry') return { TOOLS_REGISTRY: [{ toolId: 'test-only' }] }; throw new Error(name); }, globalThis: shared, process: { env: { MONGODB_URI: 'mongodb://test.invalid' } }, console });
  return { getDb: testModule.exports.getDb, counts, errors, db, shared };
}
(async () => {
  const good = fixture();
  const dbs = await Promise.all(Array.from({ length: 8 }, () => good.getDb()));
  assert.ok(dbs.every(db => db === good.db)); assert.equal(good.counts.connects, 1);
  const readyCount = good.counts.indexes; await good.getDb(); assert.equal(good.counts.indexes, readyCount); passed++;
  const connection = fixture({ failConnection: true });
  const rejected = await Promise.allSettled(Array.from({ length: 8 }, () => connection.getDb()));
  assert.ok(rejected.every(r => r.status === 'rejected' && r.reason === connection.errors.connection));
  assert.equal(connection.counts.closes, 1); assert.equal(connection.shared._mongoClientPromise, undefined);
  await connection.getDb(); assert.equal(connection.counts.connects, 2); passed++;
  const index = fixture({ failIndex: true });
  const results = await Promise.allSettled(Array.from({ length: 8 }, () => index.getDb()));
  assert.ok(results.every(r => r.status === 'rejected' && r.reason === index.errors.index));
  const beforeRetry = index.counts.indexes; await index.getDb(); assert.ok(index.counts.indexes > beforeRetry); assert.equal(index.counts.connects, 1); passed++;
  const registry = fixture({ failRegistry: true });
  await assert.rejects(registry.getDb(), e => e === registry.errors.registry);
  await registry.getDb(); assert.equal(registry.counts.writes, 2); passed++;
  const old = fixture(); await old.getDb();
  const failed = Promise.reject(new Error('old module failure')); failed.catch(() => {});
  old.shared._mongoClientPromise = failed;
  const reloaded = fixture({ shared: old.shared });
  await assert.rejects(reloaded.getDb(), /old module failure/);
  await reloaded.getDb(); assert.equal(reloaded.counts.connects, 1); passed++;
  console.log(`PASS: ${passed} MongoDB recovery scenarios (concurrency, connection failure, index failure, registry failure, HMR rejected cache); no database access`);
})().catch(error => { console.error(error); process.exitCode = 1; });
