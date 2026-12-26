'use strict';
// Rovo CLI prints long before it takes input: its `rovo` launcher first runs an upgrade check (and may upgrade
// or ask), then the TUI sets up the terminal and draws its input. A hive seed typed on the old rule (first
// output plus a settle), 13.5 s after spawn, was lost, and the worker sat at its welcome screen. On a readable
// screen a Rovo send now waits for Rovo's own footer (terminalReadyLine).

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { PtySubmitter, READY_BOX_LIMIT_MS } = loadTs('src/main/ptySubmit.ts');
const { HookProofRecord } = loadTs('src/main/hookProof.ts');
const { terminalReadyLine } = loadTs('src/shared/providerAutomation.ts');

const ROVO_TUI = ['  Tell me what you can do', '', '╭──────────────────────────────╮', '│ Tip: /notifications shows your session alert │',
  '╰──────────────────────────────╯', '? for shortcuts.                Uses AI. Verify results.'];
const LAUNCHER = ['Checking for Rovo CLI updates…'];
const UPGRADE_QUESTION = ['A new version of Rovo CLI is available. Upgrade now? [y/N]'];

/** A pty whose screen is `screenAt(ms since start)`; records when the first byte was written. */
function rig(provider, screenAt) {
  const start = 1_000_000;
  let t = start;
  const now = () => t;
  const logs = [];
  const writes = [];
  let firstWriteAt = null;
  const sub = new PtySubmitter({
    write: (_id, data) => { if (firstWriteAt === null) firstWriteAt = t - start; writes.push(data); return { ok: true }; },
    info: () => ({ pid: 7, cols: 100, rows: 30, hasOutput: true, startedAt: 0 }),
    probe: async () => ({ lines: screenAt(t - start), safe: true, pooled: true }),
    proof: new HookProofRecord(now),
    claudeVersion: async () => null,
    log: (e) => logs.push(e),
    now,
    sleep: async (ms) => { t += ms; }
  });
  const seed = () => sub.submit({ ptyId: 'p1', agentId: 'rovo1', provider, source: 'seed', text: 'You are "Ryan" (rovo1), a worker in this hive.' });
  const readiness = () => logs.find((e) => e.kind === 'pty-submit' && e.readiness)?.readiness;
  return { seed, readiness, writes, firstWriteAt: () => firstWriteAt };
}

test('only Rovo CLI has a ready line, and it matches its footer', () => {
  assert.ok(terminalReadyLine('rovo').test(ROVO_TUI.at(-1)));
  assert.ok(!terminalReadyLine('rovo').test(LAUNCHER[0]));
  for (const p of ['claude', 'codex', 'crush', 'cursor', 'antigravity', 'kimi', 'copilot', 'custom']) {
    assert.equal(terminalReadyLine(p), null, p);
  }
});

test('Rovo: the seed waits through the launcher and types once its footer has been up for the settle', async () => {
  const r = rig('rovo', (ms) => (ms < 6_000 ? LAUNCHER : ROVO_TUI));
  await r.seed();
  assert.ok(r.firstWriteAt() >= 6_400, `typed at ${r.firstWriteAt()} ms, before the TUI had settled`);
  assert.ok(r.firstWriteAt() < 8_000, `typed at ${r.firstWriteAt()} ms, long after the TUI was up`);
  assert.equal(r.readiness(), 'screen');
  assert.ok(r.writes.some((w) => w.includes('You are "Ryan"')));
});

test('Rovo: an upgrade question past the 30 s limit gets no keys; the seed types when the TUI comes up', async () => {
  const r = rig('rovo', (ms) => (ms < 50_000 ? UPGRADE_QUESTION : ROVO_TUI));
  await r.seed();
  assert.ok(r.firstWriteAt() >= 50_400, `typed at ${r.firstWriteAt()} ms, into the launcher's question`);
  assert.equal(r.readiness(), 'screen');
});

test('Rovo: a screen that cannot be read keeps the old rule (first output plus a settle)', async () => {
  const r = rig('rovo', () => null);
  await r.seed();
  assert.ok(r.firstWriteAt() < 1_000, `typed at ${r.firstWriteAt()} ms`);
  assert.equal(r.readiness(), 'settle');
});

test('Rovo: with no footer by the box limit it types, as every engine does at its limit', async () => {
  const r = rig('rovo', () => LAUNCHER);
  await r.seed();
  assert.ok(r.firstWriteAt() >= READY_BOX_LIMIT_MS, `typed at ${r.firstWriteAt()} ms`);
  assert.equal(r.readiness(), 'timeout');
});

test('an engine with no ready line is unchanged: Crush types at first output plus the settle', async () => {
  const r = rig('crush', () => LAUNCHER);
  await r.seed();
  assert.ok(r.firstWriteAt() < 1_000, `typed at ${r.firstWriteAt()} ms`);
  assert.equal(r.readiness(), 'settle');
});
