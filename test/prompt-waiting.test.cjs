'use strict';

// A temp stuck on a dialog before its first prompt (#920, #1004 review): the screen shows a prompt that asks the
// person, the submitter tells it once after PROMPT_WAIT_NOTICE_MS, never types or presses into it, and tells again
// when the input box is back.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');
const { promptOnScreen } = loadTs('src/shared/providerAutomation.ts');
const { PtySubmitter, PROMPT_WAIT_NOTICE_MS } = loadTs('src/main/ptySubmit.ts');

const RULE = '\u2500'.repeat(80);
// The dialog as Claude Code 2.1.337 drew it (#1004), with no key hint under it.
const IMPORTS_DIALOG = [
  ' Claude Code v2.1.337',
  RULE,
  ' Allow external CLAUDE.md file imports?',
  '',
  " This project's CLAUDE.md or .claude/rules imports files outside the current working directory.",
  ' External imports: C:\\Users\\me\\club\\AGENTS.md',
  '',
  ' \u276F No, disable external imports',
  '   Yes, allow external imports'
];
const BOX = [' Claude Code v2.1.337', RULE, '\u276F ', RULE, '  ? for shortcuts'];

test('the external CLAUDE.md imports dialog is a prompt that asks the person', () => {
  assert.equal(promptOnScreen(IMPORTS_DIALOG), true);
  assert.equal(promptOnScreen(BOX), false);
  // Its words in the transcript above the box are not a prompt on screen.
  assert.equal(promptOnScreen([' Allow external CLAUDE.md file imports?', ...BOX]), false);
});

function rig() {
  let now = 1_000_000;
  let screen = IMPORTS_DIALOG;
  const told = [];
  const writes = [];
  const logs = [];
  const submitter = new PtySubmitter({
    write: (_id, data) => { writes.push(data); return { ok: true }; },
    info: () => ({ pid: 42, cols: 80, rows: 24, hasOutput: true, startedAt: 0 }),
    probe: async () => ({ lines: screen, safe: true, pooled: false }),
    proof: { lastEventAt: () => 1, activitySeen: () => false, promptSeen: () => false, eventSeen: () => false, askOpen: () => false },
    claudeVersion: async () => null,
    promptWaiting: (req, waiting) => told.push({ ptyId: req.ptyId, waiting }),
    log: (e) => logs.push(e),
    now: () => now,
    sleep: async (ms) => { now += ms; }
  });
  const req = { ptyId: 'worker-a', agentId: 'worker-a', provider: 'claude', text: 'brief', source: 'queue' };
  const info = { pid: 42, cols: 80, rows: 24, hasOutput: true, startedAt: 0 };
  return {
    submitter, req, info, told, writes, logs,
    advance: (ms) => { now += ms; },
    show: (lines) => { screen = lines; }
  };
}

test('a dialog in place of the box is told once after the wait, and again when the box is back', async () => {
  const r = rig();
  assert.equal(await r.submitter.readyNow(r.req, r.info, 0), null);
  r.advance(PROMPT_WAIT_NOTICE_MS - 1);
  await r.submitter.readyNow(r.req, r.info, 0);
  assert.deepEqual(r.told, []);
  r.advance(1);
  await r.submitter.readyNow(r.req, r.info, 0);
  r.advance(60_000);
  await r.submitter.readyNow(r.req, r.info, 0);
  assert.deepEqual(r.told, [{ ptyId: 'worker-a', waiting: true }]);
  r.show(BOX);
  assert.equal(await r.submitter.readyNow(r.req, r.info, 0), 'box');
  assert.deepEqual(r.told, [{ ptyId: 'worker-a', waiting: true }, { ptyId: 'worker-a', waiting: false }]);
  assert.deepEqual(r.writes, [], 'nothing is typed or pressed into the dialog');
  assert.deepEqual(r.logs.map((l) => l.readiness), ['prompt-waiting', 'prompt-answered']);
});

test('a dialog answered before the wait is never told', async () => {
  const r = rig();
  await r.submitter.readyNow(r.req, r.info, 0);
  r.advance(5_000);
  r.show(BOX);
  await r.submitter.readyNow(r.req, r.info, 0);
  r.advance(PROMPT_WAIT_NOTICE_MS);
  await r.submitter.readyNow(r.req, r.info, 0);
  assert.deepEqual(r.told, []);
});

test('the box check before typing holds on the dialog and tells it after the wait', async () => {
  const r = rig();
  const grid = { cols: 80, rows: 24 };
  assert.equal(await r.submitter.boxBeforeTyping(r.req, grid), 'prompt-pending');
  r.advance(PROMPT_WAIT_NOTICE_MS);
  assert.equal(await r.submitter.boxBeforeTyping(r.req, grid), 'prompt-pending');
  assert.deepEqual(r.told, [{ ptyId: 'worker-a', waiting: true }]);
  r.show(BOX);
  assert.equal(await r.submitter.boxBeforeTyping(r.req, grid), null);
  assert.deepEqual(r.told.map((t) => t.waiting), [true, false]);
});
