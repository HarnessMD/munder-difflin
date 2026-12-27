'use strict';

// Issue #994: after a restart the orchestrator's row in roster.json read
// `isGod: false`. The path: the window drops the restored `god` card because
// its terminal is not live yet; main then starts the orchestrator itself (a
// wake on unread mail, agentDemand) and sends `hive:agentSpawned` with a
// SpawnedCard, which has no isGod; the window builds a new card from it with
// `isGod: false`. The window's own start is then refused as a duplicate, or
// finds the terminal already up, and both paths kept that card.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { spawnedCard } = loadTs('src/shared/spawnedCard.ts');
const { keptOnReconcile } = loadTs('src/renderer/src/store/reconcileKeep.ts');
const { agentFromSpawned, godFlagPatch } = loadTs('src/renderer/src/hooks/spawnedAgent.ts');

const GOD_ID = 'god';
const CAST = [{ name: 'michael', displayName: 'Michael' }, { name: 'jim', displayName: 'Jim' }];

// What main's agentDemand start sends for the orchestrator (index.ts start():
// spawnedCard({ ...registryRecord, id, ptyId, command, args, provider })).
const godRegistryRecord = { id: GOD_ID, name: 'Michael', provider: 'claude', cwd: '/Users/x/HarnessAgents', isGod: true, role: 'orchestrator (god)' };
const mainStartedGod = () => spawnedCard({ ...godRegistryRecord, ptyId: 'pty-god', command: 'claude', args: [], provider: 'claude' });

test('the bug path: the restored god card is dropped at start while its terminal is not live yet', () => {
  const restored = { id: GOD_ID, ptyId: 'pty-god', isGod: true };
  assert.equal(keptOnReconcile(restored, new Set(), new Set()), false,
    'precondition for #994: the card is gone before main\'s start is announced');
  assert.equal(keptOnReconcile(restored, new Set(['pty-god']), new Set()), true);
});

test('the bug path: main\'s spawned event for the orchestrator carries no isGod', () => {
  assert.equal('isGod' in mainStartedGod(), false,
    'precondition for #994: the window cannot learn it is the orchestrator from the event');
});

test('a card built from main\'s start of the orchestrator is the orchestrator\'s', () => {
  const card = agentFromSpawned(mainStartedGod(), CAST, 'jim', GOD_ID, 1);
  assert.equal(card.isGod, true);
});

test('a card built from main\'s start of a worker is not the orchestrator\'s', () => {
  const worker = spawnedCard({ id: 'jim-abc', name: 'Jim', provider: 'claude', cwd: '/w', ptyId: 'pty-jim-abc', command: 'claude' });
  assert.equal(agentFromSpawned(worker, CAST, 'jim', GOD_ID, 1).isGod, false);
});

test('an orchestrator card that says isGod false is corrected', () => {
  assert.deepEqual(godFlagPatch({ id: GOD_ID, isGod: false }, GOD_ID), { isGod: true });
  assert.deepEqual(godFlagPatch({ id: GOD_ID }, GOD_ID), { isGod: true });
});

test('a correct orchestrator card, a worker card and no card are left alone', () => {
  assert.equal(godFlagPatch({ id: GOD_ID, isGod: true }, GOD_ID), null);
  assert.equal(godFlagPatch({ id: 'jim-abc', isGod: false }, GOD_ID), null);
  assert.equal(godFlagPatch(undefined, GOD_ID), null);
});

// useHive.ts is a React hook whose import graph cannot load under node:test
// (see compact-latch.test.cjs), so its wiring is pinned by shape.
const hive = fs.readFileSync(path.resolve(__dirname, '..', 'src/renderer/src/hooks/useHive.ts'), 'utf8');

test('the spawned handler builds its card with the orchestrator id', () => {
  assert.match(hive, /agentFromSpawned\(rec, OFFICE_CAST, DEFAULT_CHARACTER, GOD_ID\)/);
});

test('"already running, keep restored entry" corrects a kept orchestrator card', () => {
  const branch = hive.slice(hive.indexOf("godRunning(listing, GOD_PTY) === 'yes'"));
  assert.match(branch.slice(0, 400), /fixGodCard\(\)/);
});

test('refusedBecauseAlive corrects an orchestrator card it finds instead of keeping it as is', () => {
  const branch = hive.slice(hive.indexOf('if (refusedBecauseAlive(res.error)) {'));
  assert.match(branch.slice(0, 400), /fixGodCard\(\)/);
});

test('fixGodCard applies godFlagPatch to the orchestrator\'s card', () => {
  assert.match(hive, /const fixGodCard = \(\) => \{[^}]*godFlagPatch\(useStore\.getState\(\)\.agents\.find\(\(a\) => a\.id === GOD_ID\), GOD_ID\)/);
});

test('the spawned event corrects an orchestrator card that is already listed', () => {
  const at = hive.indexOf('if (listed) {', hive.indexOf('Already carded: a row that is down'));
  assert.match(hive.slice(at, at + 500), /\{ \.\.\.startedRowPatch\(listed, rec\), \.\.\.godFlagPatch\(listed, GOD_ID\) \}/);
});
