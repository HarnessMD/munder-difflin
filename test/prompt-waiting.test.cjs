'use strict';

// A temp stuck on a dialog before its first prompt (#920, #1004 review): the screen shows a prompt that asks the
// person, the submitter tells it once after PROMPT_WAIT_NOTICE_MS, never types or presses into it, and tells again
// when the input box is back.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { promptOnScreen, firstRunDialogOnScreen } = loadTs('src/shared/providerAutomation.ts');
const { PtySubmitter, PROMPT_WAIT_NOTICE_MS, PROMPT_WAIT_EXEMPT_MAX_MS, promptWaitExempts } = loadTs('src/main/ptySubmit.ts');
const { statusOnPromptWaiting, statusOnPromptAnswered, PROMPT_WAITING_ACTION } = loadTs('src/renderer/src/hooks/promptWaitingStatus.ts');
const src = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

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

// A permission mid turn, with Claude's key hint: a prompt that asks the person, but not a first run dialog.
const PERMISSION = [' Claude Code v2.1.337', RULE, ' Bash command', '   npm test', ' Do you want to proceed?', ' \u276F 1. Yes', '   2. No', '', ' Esc to cancel'];

function rig() {
  let now = 1_000_000;
  let screen = IMPORTS_DIALOG;
  let pid = 42;
  const told = [];
  const writes = [];
  const logs = [];
  const submitter = new PtySubmitter({
    write: (_id, data) => { writes.push(data); return { ok: true }; },
    info: () => (pid === null ? null : { pid, cols: 80, rows: 24, hasOutput: true, startedAt: 0 }),
    probe: async () => (screen === null ? null : { lines: screen, safe: true, pooled: false }),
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
    show: (lines) => { screen = lines; },
    restart: (p) => { pid = p; }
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

// PR 1068 review, finding 1: only a first run dialog is told; a working temp approving a prompt is never marked.
test('a permission mid turn is a prompt but not a first run dialog, and is never told', async () => {
  assert.equal(promptOnScreen(PERMISSION), true);
  assert.equal(firstRunDialogOnScreen(PERMISSION), false);
  assert.equal(firstRunDialogOnScreen(IMPORTS_DIALOG), true);
  assert.equal(firstRunDialogOnScreen(BOX), false);
  const r = rig();
  r.show(PERMISSION);
  const grid = { cols: 80, rows: 24 };
  assert.equal(await r.submitter.boxBeforeTyping(r.req, grid), 'prompt-pending');
  r.advance(PROMPT_WAIT_NOTICE_MS * 3);
  assert.equal(await r.submitter.boxBeforeTyping(r.req, grid), 'prompt-pending');
  await r.submitter.readyNow(r.req, r.info, 0);
  assert.deepEqual(r.told, []);
});

test('the floor status: a hook-set question is kept, and the answer puts back what was shown, never idle blindly', () => {
  // A hook already shows it asking: the notice leaves it alone.
  assert.equal(statusOnPromptWaiting({ status: 'waiting', action: 'asking a question' }), null);
  assert.equal(statusOnPromptWaiting({ status: 'blocked', action: 'asking a question' }), null);
  // The notice marks it and keeps what it showed.
  const n = statusOnPromptWaiting({ status: 'idle', action: 'awaiting', carrying: undefined });
  assert.deepEqual(n.patch, { status: 'blocked', action: PROMPT_WAITING_ACTION, carrying: undefined });
  assert.deepEqual(n.before, { status: 'idle', action: 'awaiting', carrying: undefined });
  // Answered while the notice's status still shows: back to what it was.
  assert.deepEqual(statusOnPromptAnswered({ status: 'blocked', action: PROMPT_WAITING_ACTION }, n.before), n.before);
  // A temp at work (its hooks moved it on) stays at work: not idle, not awaiting.
  assert.equal(statusOnPromptAnswered({ status: 'working', action: 'Bash' }, n.before), null);
  assert.equal(statusOnPromptAnswered({ status: 'waiting', action: 'asking a question' }, n.before), null);
  // Never marked by the notice: nothing to put back.
  assert.equal(statusOnPromptAnswered({ status: 'blocked', action: PROMPT_WAITING_ACTION }, undefined), null);
});

// Finding 2: the wait ends from a screen read with no send pending, and the reaper exemption has a bound.
test('the wait ends from a screen read with no send, and nothing is typed', async () => {
  const r = rig();
  await r.submitter.readyNow(r.req, r.info, 0);
  r.advance(PROMPT_WAIT_NOTICE_MS);
  await r.submitter.readyNow(r.req, r.info, 0);
  assert.deepEqual(r.told.map((t) => t.waiting), [true]);
  // Still the dialog, or a screen that cannot be read: it still waits.
  assert.equal(await r.submitter.recheckAsking('worker-a'), true);
  r.show(null);
  assert.equal(await r.submitter.recheckAsking('worker-a'), true);
  assert.deepEqual(r.told.map((t) => t.waiting), [true]);
  // The person answered: the box is back, and main hears it with no send.
  r.show(BOX);
  assert.equal(await r.submitter.recheckAsking('worker-a'), false);
  assert.deepEqual(r.told.map((t) => t.waiting), [true, false]);
  assert.deepEqual(r.writes, []);
  // Nothing more to tell.
  assert.equal(await r.submitter.recheckAsking('worker-a'), false);
  assert.equal(r.told.length, 2);
});

test('the wait ends when another process runs under the terminal, or the terminal is gone', async () => {
  const r = rig();
  await r.submitter.readyNow(r.req, r.info, 0);
  r.advance(PROMPT_WAIT_NOTICE_MS);
  await r.submitter.readyNow(r.req, r.info, 0);
  r.restart(43);
  assert.equal(await r.submitter.recheckAsking('worker-a'), false);
  assert.deepEqual(r.told.map((t) => t.waiting), [true, false]);
  const q = rig();
  await q.submitter.readyNow(q.req, q.info, 0);
  q.advance(PROMPT_WAIT_NOTICE_MS);
  await q.submitter.readyNow(q.req, q.info, 0);
  q.restart(null);
  assert.equal(await q.submitter.recheckAsking('worker-a'), false);
});

test('the reaper exemption ends after PROMPT_WAIT_EXEMPT_MAX_MS', () => {
  assert.equal(promptWaitExempts(undefined, 5), false);
  assert.equal(promptWaitExempts(1000, 1000), true);
  assert.equal(promptWaitExempts(1000, 1000 + PROMPT_WAIT_EXEMPT_MAX_MS - 1), true);
  assert.equal(promptWaitExempts(1000, 1000 + PROMPT_WAIT_EXEMPT_MAX_MS), false);
  const main = src('src/main/index.ts');
  assert.match(main, /idleMs > idleTimeoutMs && !promptWaitExempts\(rec\.waitingForPersonSince, Date\.now\(\)\)/);
  assert.match(main, /ptySubmitter\.recheckAsking\(workerId\)/);
});

// Finding 3: a window that loads after the notice asks main which temps wait.
test('a reloaded or new window gets the waiting temps again', () => {
  const main = src('src/main/index.ts');
  assert.match(main, /ipcMain\.handle\('hive:promptWaitingNow', \(\) => promptWaitingNow\(\)\)/);
  assert.match(src('src/preload/index.ts'), /promptWaitingNow: \(\): Promise<string\[\]> => ipcRenderer\.invoke\('hive:promptWaitingNow'\)/);
  const hive = src('src/renderer/src/hooks/useHive.ts');
  assert.match(hive, /window\.cth\.promptWaitingNow\?\.\(\)\.then\(\(ids\) => \{ for \(const id of ids \?\? \[\]\) arm\(id\); \}\)/);
  // Main's own clear reaches the window too.
  assert.match(main, /wc\.send\('hive:promptWaiting', \{ agentId: rec\.workerId, waiting: false \}\)/);
});

// Minor: a pty that exits leaves nothing behind.
test('a terminal that exits is forgotten', async () => {
  const r = rig();
  await r.submitter.readyNow(r.req, r.info, 0);
  r.advance(PROMPT_WAIT_NOTICE_MS);
  await r.submitter.readyNow(r.req, r.info, 0);
  r.submitter.forget('worker-a');
  r.show(BOX);
  assert.equal(await r.submitter.recheckAsking('worker-a'), false);
  await r.submitter.readyNow(r.req, r.info, 0);
  assert.deepEqual(r.told.map((t) => t.waiting), [true]);
  assert.match(src('src/main/index.ts'), /function teardownPty[^]*?ptySubmitter\.forget\(id\)/);
});
