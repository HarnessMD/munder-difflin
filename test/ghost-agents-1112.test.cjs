'use strict';
// #1112: agents a person removed from the floor stayed `archived: false` (and
// often `sleeping: true`) in registry.json, and fleet.json listed every
// sleeping agent, archived or not. The orchestrator's LIVE ROSTER, built from
// fleet.json, then named agents that were no longer on the floor.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const ROOT = path.resolve(__dirname, '..');
const live = loadTs('src/shared/agentLive.ts');
const { HiveManager } = loadTs('src/main/hive.ts');
const { writeFleet } = loadTs('src/core/fleet.ts');

async function floor(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-ghost-agents-'));
  t.after(() => removeHive(home));
  const hive = new HiveManager(() => home);
  await hive.ensureAgent({ id: 'michael', name: 'Michael', provider: 'claude', cwd: home, isGod: true });
  for (const [id, name] of [['dwight-1', 'Dwight'], ['jim-1', 'Jim'], ['pam-1', 'Pam'], ['ghost-1', 'Angela'], ['ghost-2', 'Creed']]) {
    await hive.ensureAgent({ id, name, provider: 'claude', cwd: home });
  }
  return { home, hive, regPath: path.join(home, 'hive', 'registry.json') };
}
const onDisk = (regPath) => JSON.parse(fs.readFileSync(regPath, 'utf8')).agents;

// ── setArchived clears sleeping ─────────────────────────────────────────────

test('archiving a sleeping agent clears its sleeping flag in registry.json', async (t) => {
  const { hive, regPath } = await floor(t);
  hive.setSleeping('jim-1', true);
  hive.setArchived('jim-1', true);
  const jim = onDisk(regPath)['jim-1'];
  assert.equal(jim.archived, true);
  assert.equal(jim.sleeping, false, 'an archived agent is not sleeping');
});

test('archiving an agent that is already archived but still sleeping clears sleeping', async (t) => {
  const { hive, regPath } = await floor(t);
  // The state older builds left behind: archived, yet sleeping.
  const reg = JSON.parse(fs.readFileSync(regPath, 'utf8'));
  reg.agents['pam-1'].archived = true;
  reg.agents['pam-1'].sleeping = true;
  fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));
  const fresh = new HiveManager(() => path.dirname(path.dirname(regPath)));
  fresh.setArchived('pam-1', true);
  assert.equal(onDisk(regPath)['pam-1'].sleeping, false);
  void hive;
});

test('setSleeping(id, true) does not put an archived agent to sleep', async (t) => {
  const { hive, regPath } = await floor(t);
  hive.setArchived('jim-1', true);
  hive.setSleeping('jim-1', true);
  assert.notEqual(onDisk(regPath)['jim-1'].sleeping, true);
});

// ── fleet.json ──────────────────────────────────────────────────────────────

function fleetIds(home, hive) {
  writeFleet({
    hive,
    telemetry: { snapshot: () => ({ usage: [], spans: {} }) },
    costTotals: { refresh: async () => {}, usdFor: () => null },
    breaker: { levelFor: () => 'ok' },
    hookHealth: () => ({}),
    contextFor: () => undefined,
    floor: () => 'open'
  });
  return JSON.parse(fs.readFileSync(path.join(home, 'hive', 'fleet.json'), 'utf8')).agents.map((a) => a.id).sort();
}

test('fleet.json leaves out an archived agent even when its sleeping flag is set', async (t) => {
  const { home, hive, regPath } = await floor(t);
  hive.setSleeping('dwight-1', true); // sleeping, on the floor: stays listed
  const reg = JSON.parse(fs.readFileSync(regPath, 'utf8'));
  reg.agents['ghost-1'].archived = true;
  reg.agents['ghost-1'].sleeping = true;
  fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));
  const ids = fleetIds(home, new HiveManager(() => home));
  assert.ok(ids.includes('dwight-1'), 'a sleeping agent on the floor is still listed');
  assert.ok(!ids.includes('ghost-1'), 'an archived + sleeping agent is a ghost, not on the floor');
});

// ── offFloorAgentIds ────────────────────────────────────────────────────────

const roster = (o = {}) => ({ agents: [], archived: [], restorable: [], ...o });
const registry = () => ({
  michael: { isGod: true, sleeping: true },
  'dwight-1': { sleeping: true },
  'jim-1': { sleeping: true },
  'ghost-1': { sleeping: true },
  'ghost-2': { stopped: true },
  'old-1': { archived: true, sleeping: true },
  helper: { isAssistant: true, sleeping: true },
  'worker-bob': { role: 'temp', sleeping: true }
});

test('offFloorAgentIds names non-archived registry agents with no card on the floor', () => {
  const ids = live.offFloorAgentIds(registry(), 'michael', roster({
    agents: [{ id: 'michael' }, { id: 'dwight-1' }],
    restorable: [{ id: 'jim-1' }],
    archived: [{ id: 'old-1' }]
  }));
  assert.deepEqual(ids.sort(), ['ghost-1', 'ghost-2', 'worker-bob']);
});

test('offFloorAgentIds archives nothing when roster.json is missing or empty', () => {
  assert.deepEqual(live.offFloorAgentIds(registry(), 'michael', null), []);
  assert.deepEqual(live.offFloorAgentIds(registry(), 'michael', roster()), []);
});

test('offFloorAgentIds never names god, the assistant, archived agents or live-PTY agents', () => {
  const ids = live.offFloorAgentIds(registry(), 'michael', roster({ archived: [{ id: 'old-1' }] }), ['ghost-2']);
  assert.ok(!ids.includes('michael'));
  assert.ok(!ids.includes('helper'));
  assert.ok(!ids.includes('old-1'));
  assert.ok(!ids.includes('ghost-2'), 'an agent with a live PTY is never archived');
  assert.ok(ids.includes('ghost-1'));
});

test('offFloorAgentIds counts a roster that only holds archived cards as populated', () => {
  const ids = live.offFloorAgentIds(registry(), 'michael', roster({ archived: [{ id: 'dwight-1' }] }));
  assert.ok(ids.includes('dwight-1'));
});

// ── boot reconciliation in the hive ─────────────────────────────────────────

test('archiveOffFloorAgents marks off-floor ghosts archived and not sleeping, and persists registry.json', async (t) => {
  const { hive, regPath } = await floor(t);
  hive.setSleeping('ghost-1', true);
  hive.setSleeping('ghost-2', true);
  hive.setSleeping('dwight-1', true);
  const done = hive.archiveOffFloorAgents(roster({ agents: [{ id: 'michael' }, { id: 'dwight-1' }], restorable: [{ id: 'jim-1' }, { id: 'pam-1' }] }));
  assert.deepEqual(done.sort(), ['ghost-1', 'ghost-2']);
  const agents = onDisk(regPath);
  for (const id of ['ghost-1', 'ghost-2']) {
    assert.equal(agents[id].archived, true, id);
    assert.equal(agents[id].sleeping, false, id);
  }
  assert.notEqual(agents['dwight-1'].archived, true, 'a sleeping agent on the floor is kept');
  assert.equal(agents['dwight-1'].sleeping, true);
  assert.notEqual(agents.michael.archived, true);
});

test('archiveOffFloorAgents leaves registry.json alone without a populated roster', async (t) => {
  const { hive, regPath } = await floor(t);
  const before = fs.readFileSync(regPath, 'utf8');
  assert.deepEqual(hive.archiveOffFloorAgents(null), []);
  assert.deepEqual(hive.archiveOffFloorAgents(roster()), []);
  assert.equal(fs.readFileSync(regPath, 'utf8'), before);
});

test('boot reconciliation runs in captureBootGate, before markStoppedAtBoot', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/main/index.ts'), 'utf8');
  const gate = src.slice(src.indexOf('function captureBootGate('), src.indexOf('function markStoppedAtBoot('));
  assert.match(gate, /archiveOffFloorAgents\(/, 'captureBootGate reconciles registry.json against roster.json');
  assert.ok(src.indexOf('captureBootGate();\n  markStoppedAtBoot()') > 0, 'captureBootGate still runs before markStoppedAtBoot');
});

// ── renderer store ──────────────────────────────────────────────────────────

const cache = new Map();
function resolveFrom(fromDir, req) {
  let base;
  if (req.startsWith('@/')) base = path.join(ROOT, 'src/renderer/src', req.slice(2));
  else if (req.startsWith('@shared/')) base = path.join(ROOT, 'src/shared', req.slice(8));
  else if (req.startsWith('.')) base = path.resolve(fromDir, req);
  else return null;
  for (const c of [base, base + '.ts', base + '.tsx', path.join(base, 'index.ts')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}
function loadRenderer(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const out = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
    fileName: file
  });
  const mod = { exports: {} };
  cache.set(file, mod);
  const req = (r) => {
    if (/\.(css|png|svg|webp)$/.test(r)) return {};
    const f = resolveFrom(path.dirname(file), r);
    return f ? loadRenderer(f) : require(r);
  };
  new Function('module', 'exports', 'require', '__filename', '__dirname', out.outputText)(mod, mod.exports, req, file, path.dirname(file));
  return mod.exports;
}

const archivedCalls = [];
const mem = new Map();
globalThis.window = {
  localStorage: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) },
  addEventListener() {},
  cth: { hiveSetArchived: (id, archived) => { archivedCalls.push([id, archived]); return Promise.resolve({ ok: true }); } }
};
globalThis.localStorage = globalThis.window.localStorage;
const { useStore } = loadRenderer(path.join(ROOT, 'src/renderer/src/store/store.ts'));

const card = (id, extra = {}) => ({ id, name: id, cwd: '/tmp/x', status: 'idle', ...extra });
function seed(state) {
  archivedCalls.length = 0;
  useStore.setState({ agents: [], archivedAgents: [], restorableAgents: [], ...state });
}

test('archiveAgent tells the registry, also for an agent with no live terminal', () => {
  seed({ agents: [card('michael', { isGod: true }), card('jim-1')] }); // sleeping: no ptyId
  useStore.getState().archiveAgent('jim-1');
  assert.deepEqual(useStore.getState().archivedAgents.map((a) => a.id), ['jim-1']);
  assert.deepEqual(archivedCalls, [['jim-1', true]]);
});

test('archiveAgent does nothing for an id that is not on the floor', () => {
  seed({ agents: [card('dwight-1')] });
  useStore.getState().archiveAgent('nobody');
  assert.deepEqual(archivedCalls, []);
});

test('dismissing a restorable card tells the registry it is archived', () => {
  seed({ restorableAgents: [card('ghost-1'), card('jim-1')] });
  useStore.getState().removeRestorableAgent('ghost-1');
  assert.deepEqual(useStore.getState().restorableAgents.map((a) => a.id), ['jim-1']);
  assert.deepEqual(archivedCalls, [['ghost-1', true]]);
});

test('retiring a restorable card because it is already live does not archive it', () => {
  seed({ restorableAgents: [card('dwight-1')] });
  useStore.getState().removeRestorableAgent('dwight-1', { archiveRegistry: false });
  assert.deepEqual(useStore.getState().restorableAgents, []);
  assert.deepEqual(archivedCalls, []);
});

test('retireRestorable tells the registry each retired agent is archived', () => {
  seed({ restorableAgents: [card('worker-bob'), card('pam-1'), card('jim-1')] });
  useStore.getState().retireRestorable(['worker-bob', 'pam-1', 'not-restorable']);
  assert.deepEqual(archivedCalls.map((c) => c[0]).sort(), ['pam-1', 'worker-bob']);
  assert.ok(archivedCalls.every((c) => c[1] === true));
});

test('removeArchivedAgent keeps the forgotten agent archived in the registry', () => {
  seed({ archivedAgents: [card('old-1', { archived: true })] });
  useStore.getState().removeArchivedAgent('old-1');
  assert.deepEqual(archivedCalls, [['old-1', true]]);
});

test('the store works without window.cth (unit tests, no bridge)', () => {
  const saved = globalThis.window.cth;
  globalThis.window.cth = undefined;
  try {
    seed({ agents: [card('jim-1')] });
    useStore.getState().archiveAgent('jim-1');
    assert.deepEqual(useStore.getState().archivedAgents.map((a) => a.id), ['jim-1']);
  } finally {
    globalThis.window.cth = saved;
  }
});

test('the already-live restore path keeps the agent unarchived in the registry', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/renderer/src/hooks/useRestoreTeam.ts'), 'utf8');
  assert.match(src, /removeRestorableAgent\(a\.id, \{ archiveRegistry: false \}\)/);
});
