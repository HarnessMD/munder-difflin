'use strict';

// On a console that drops Claude's CSI u Enter, a plain Return is pressed once the screen shows the CLI has read the
// text (the first press gate in typeAndSubmit). Runs on a simulated CLI with a virtual clock.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  CLAUDE_SUBMIT_KEY,
  INGEST_STABLE_READS,
  PLAIN_RETURN_KEY,
  PTY_INGEST_WAIT_MS,
  PTY_PROOF_POLL_MS,
  PTY_RETRY_AFTER_MS,
  PTY_SUBMIT_DELAY_MS,
  promptTail,
  submitEncodingFor,
  submitKeyName,
  tailMatches,
  typeAndSubmit,
  withSubmitKeyPolicy
} = loadTs('src/shared/providerAutomation.ts');
const { NO_KEY_REPLACEMENTS, consoleInputProfileFor, submitKeyPolicyFor } = loadTs('src/shared/consoleInput.ts');
const { PtySubmitter, submitKeyLogFields } = loadTs('src/main/ptySubmit.ts');
const { pressFactsComplete } = loadTs('src/shared/submitKeyMemory.ts');

const CLAUDE_VERSION = [2, 1, 317];
const BOX_RULE = '─'.repeat(60);
const MESSAGE = 'Check your inbox: 2 new messages from pam about the release notes draft (msg-7f3a).';
const WINDOWS_10_POLICY = submitKeyPolicyFor(consoleInputProfileFor({ platform: 'win32', osRelease: '10.0.19045', usesBundledConpty: false }), undefined, undefined);
const WINDOWS_11_POLICY = submitKeyPolicyFor(consoleInputProfileFor({ platform: 'win32', osRelease: '10.0.26300', usesBundledConpty: false }), undefined, undefined);

/**
 * A Claude Code input box on a virtual clock:
 *  - text written at t shows in the box at t + readAfterMs (the reader is frozen until then);
 *  - a key the host drops (`droppedKeys`) never arrives;
 *  - a plain Return read in the same read as the text is a newline inside the paste: the text stays, unsent (the
 *    0.5.5 slow-machine bug). CSI u is Enter even then;
 *  - an Enter on text in the box submits it: the box empties and UserPromptSubmit (SessionStart for /clear) fires.
 * `render` draws the box's content row from the text in it, to misread or collapse it; `screenReadable` false is a
 * screen that cannot be read (null); `events` schedules a person's own Enter or a cleared box.
 */
function simulatedClaude(options = {}) {
  const {
    readAfterMs = 0,
    droppedKeys = [],
    screenReadable = true,
    render = (boxText) => boxText,
    hookChannel = true,
    initialBox = null,
    events = []
  } = options;
  let clock = 10_000;
  const writes = [];
  const sleeps = [];
  const hooks = [];
  const box = { text: initialBox, visibleAt: initialBox === null ? Infinity : 0 };
  let screenReads = 0;
  const applyEvents = () => {
    for (const event of events) {
      if (event.done || clock < event.at) continue;
      event.done = true;
      if (event.kind === 'person-enter' && box.text !== null && clock >= box.visibleAt) submitBox();
      if (event.kind === 'person-clear') box.text = null;
    }
  };
  const submitBox = () => {
    const isClear = box.text.trim() === '/clear';
    hooks.push({ at: clock, event: isClear ? 'SessionStart' : 'UserPromptSubmit', tail: promptTail(box.text) });
    box.text = null;
  };
  const io = {
    write: async (data) => {
      applyEvents();
      writes.push({ at: clock, data });
      if (data === CLAUDE_SUBMIT_KEY || data === PLAIN_RETURN_KEY) {
        if (droppedKeys.includes(data) || box.text === null) return;
        const readTogether = clock < box.visibleAt;
        if (data === PLAIN_RETURN_KEY && readTogether) return; // a newline inside the paste
        box.visibleAt = Math.min(box.visibleAt, clock);
        submitBox();
        return;
      }
      const text = data.split('\x1b[200~').join('').split('\x1b[201~').join('');
      box.text = (box.text ?? '') + text;
      box.visibleAt = clock + readAfterMs;
    },
    screen: async () => {
      applyEvents();
      screenReads += 1;
      if (!screenReadable) return null;
      const shown = box.text !== null && clock >= box.visibleAt ? render(box.text) : '';
      return ['● Done.', '', BOX_RULE, `❯ ${shown}`, BOX_RULE, '  ? for shortcuts'];
    },
    sleep: async (ms) => { sleeps.push({ at: clock, ms }); clock += ms; applyEvents(); },
    now: () => clock,
    hookChannel: () => hookChannel,
    promptSeen: (since, tail) => hooks.some((hook) => hook.at >= since && hook.event === 'UserPromptSubmit' && tailMatches(hook.tail, tail)),
    activitySeen: (since) => hooks.some((hook) => hook.at >= since),
    eventSeen: (since, names) => hooks.some((hook) => hook.at >= since && names.includes(hook.event)),
    safeToType: async () => true,
    safeToPress: async () => true
  };
  return { io, writes, sleeps, hooks, startedAt: clock, screenReads: () => screenReads, boxText: () => box.text };
}

const keyWrites = (writes) => writes.filter((entry) => entry.data === CLAUDE_SUBMIT_KEY || entry.data === PLAIN_RETURN_KEY);
const claudeEncoding = (text, policy) => withSubmitKeyPolicy(submitEncodingFor('claude', text, CLAUDE_VERSION), policy.replaceDropped);

test('withSubmitKeyPolicy swaps a dropped key for a plain Return and gates the first press', () => {
  const plain = submitEncodingFor('claude', MESSAGE, CLAUDE_VERSION);
  const swapped = withSubmitKeyPolicy(plain, WINDOWS_10_POLICY.replaceDropped);
  assert.equal(swapped.key, PLAIN_RETURN_KEY);
  assert.equal(swapped.replacedKey, CLAUDE_SUBMIT_KEY);
  assert.equal(swapped.firstPressGate, 'ingest');
  for (const field of ['payload', 'bracketed', 'pastes', 'slash']) assert.deepEqual(swapped[field], plain[field], field);
});

test('withSubmitKeyPolicy returns the same object where nothing is replaced', () => {
  const claude = submitEncodingFor('claude', MESSAGE, CLAUDE_VERSION);
  assert.equal(withSubmitKeyPolicy(claude, NO_KEY_REPLACEMENTS), claude);
  assert.equal(withSubmitKeyPolicy(claude, WINDOWS_11_POLICY.replaceDropped), claude);
  // Keys that are a Return already: Codex, and a Claude older than the CSI u floor.
  const codex = submitEncodingFor('codex', MESSAGE);
  assert.equal(withSubmitKeyPolicy(codex, WINDOWS_10_POLICY.replaceDropped), codex);
  const oldClaude = submitEncodingFor('claude', MESSAGE, [2, 1, 200]);
  assert.equal(withSubmitKeyPolicy(oldClaude, WINDOWS_10_POLICY.replaceDropped), oldClaude);
});

test('submitKeyName names each key, and any other as other', () => {
  assert.equal(submitKeyName(CLAUDE_SUBMIT_KEY), 'csi-u');
  assert.equal(submitKeyName(PLAIN_RETURN_KEY), 'cr');
  assert.equal(submitKeyName('\x1b[13;2u'), 'other');
  assert.equal(submitKeyName('toString'), 'other');
});

test('#695 as it was: a host that drops CSI u leaves the text in the box after every press', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_11_POLICY), idle: true });
  assert.equal(result.outcome, 'stuck');
  assert.equal(result.presses, 4);
  assert.equal(cli.boxText(), MESSAGE);
  assert.equal(result.firstPressGate, undefined);
});

test('#695 fixed: the same host submits on the first press, a Return once the text shows', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.proof, 'hook');
  assert.equal(result.presses, 1);
  assert.equal(result.firstPressGate, 'ingested');
  assert.equal(result.gateMs, 0);
  assert.deepEqual(cli.writes.map((entry) => entry.data.endsWith('\x1b[201~') ? 'payload' : submitKeyName(entry.data)), ['payload', 'cr']);
  assert.equal(cli.writes[1].at - cli.writes[0].at, PTY_SUBMIT_DELAY_MS);
});

test('the slow machine: a Return sent on time into a frozen reader is a newline; gated, it submits', async () => {
  // Raw text (no paste markers) into a reader frozen for 1 s.
  const raw = { payload: MESSAGE, key: PLAIN_RETURN_KEY, bracketed: false, pastes: 0, slash: false };
  const ungated = simulatedClaude({ readAfterMs: 1000 });
  const lost = await typeAndSubmit(ungated.io, { text: MESSAGE, encoding: raw, idle: true });
  assert.equal(lost.presses, 2, 'the first Return was eaten; the 4 s retry sent it');
  const gated = simulatedClaude({ readAfterMs: 1000 });
  const sent = await typeAndSubmit(gated.io, { text: MESSAGE, encoding: { ...raw, firstPressGate: 'ingest' }, idle: true });
  assert.equal(sent.outcome, 'submitted');
  assert.equal(sent.presses, 1);
  assert.equal(sent.firstPressGate, 'ingested');
  const gateReads = Math.ceil((1000 - PTY_SUBMIT_DELAY_MS) / PTY_PROOF_POLL_MS);
  assert.equal(sent.gateMs, gateReads * PTY_PROOF_POLL_MS);
});

test('a text that shows on the third read is pressed right after it', async () => {
  const cli = simulatedClaude({ readAfterMs: PTY_SUBMIT_DELAY_MS + 2 * PTY_PROOF_POLL_MS, droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.firstPressGate, 'ingested');
  assert.equal(result.gateMs, 2 * PTY_PROOF_POLL_MS);
  assert.equal(result.presses, 1);
  assert.equal(INGEST_STABLE_READS, 1);
});

test('no rule matched: the bytes and their timing are exactly as before (regression anchor)', async () => {
  const encoding = claudeEncoding(MESSAGE, WINDOWS_11_POLICY);
  assert.equal(encoding.firstPressGate, undefined);
  const cli = simulatedClaude();
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding, idle: true });
  assert.deepEqual(cli.writes.map((entry) => [entry.at - cli.startedAt, entry.data]), [[0, encoding.payload], [PTY_SUBMIT_DELAY_MS, CLAUDE_SUBMIT_KEY]]);
  assert.deepEqual(cli.sleeps.slice(0, 1).map((entry) => entry.ms), [PTY_SUBMIT_DELAY_MS]);
  assert.deepEqual(Object.keys(result).sort(), ['ms', 'outcome', 'presses', 'proof']);
});

test('a screen that cannot be read: the Return goes when the wait ends, about 4 s after the text', async () => {
  const cli = simulatedClaude({ screenReadable: false, droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.firstPressGate, 'timeout');
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  const firstKey = keyWrites(cli.writes)[0];
  assert.equal(firstKey.data, PLAIN_RETURN_KEY);
  assert.ok(firstKey.at - cli.startedAt >= PTY_INGEST_WAIT_MS, `pressed at ${firstKey.at - cli.startedAt} ms`);
  assert.ok(firstKey.at - cli.startedAt < PTY_INGEST_WAIT_MS + PTY_PROOF_POLL_MS, `pressed at ${firstKey.at - cli.startedAt} ms`);
});

test('a box misread as not holding the text: timeout, one Return, and no blind retries', async () => {
  // V6: an SI or a swallowed character in the last 24 cells reads as "not ours". The CLI here takes no key at all,
  // so what the submitter does after the first press shows: a box without our text gets no more Enters.
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY], render: () => 'something else entirely' });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.firstPressGate, 'timeout');
  assert.equal(result.presses, 1);
  assert.equal(result.outcome, 'unconfirmed');
});

test('a person presses Enter while the gate waits: submitted with no press of ours', async () => {
  const cli = simulatedClaude({
    screenReadable: false,
    droppedKeys: [CLAUDE_SUBMIT_KEY],
    events: [{ kind: 'person-enter', at: 10_000 + 1_000 }]
  });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.proof, 'hook');
  assert.equal(result.presses, 0);
  assert.equal(result.firstPressGate, 'proved');
  assert.equal(keyWrites(cli.writes).length, 0);
});

test('a slash command is gated too and still pressed once', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: '/clear', encoding: claudeEncoding('/clear', WINDOWS_10_POLICY), idle: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.firstPressGate, 'ingested');
  assert.deepEqual(keyWrites(cli.writes).map((entry) => submitKeyName(entry.data)), ['cr']);
  assert.equal(cli.hooks[0].event, 'SessionStart');
});

test('a slash command the CLI never takes gets no second Return (it may have opened a menu)', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY] });
  const result = await typeAndSubmit(cli.io, { text: '/model', encoding: claudeEncoding('/model', WINDOWS_10_POLICY), idle: true });
  assert.equal(result.presses, 1);
  assert.equal(result.outcome, 'unconfirmed');
});

test('a press only pass is not gated: a Return at once on the text already in the box', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true, pressOnly: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.firstPressGate, undefined);
  assert.deepEqual(cli.writes.map((entry) => [entry.at - cli.startedAt, submitKeyName(entry.data)]), [[0, 'cr']]);
});

test("a collapsed paste counts as the text: Claude's [Pasted text #1 +7 lines]", async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], render: () => '[Pasted text #1 +7 lines]' });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.firstPressGate, 'ingested');
  assert.equal(result.presses, 1);
});

test('an SI drawn right after the text still reads as the text (the gate reads "in", not "end")', async () => {
  // V6: Windows 10's console can leave a \x0F after the last character; boxHoldsTail(..., 'end') is false there.
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], render: (boxText) => `${boxText}\x0F` });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true });
  assert.equal(result.firstPressGate, 'ingested');
  assert.equal(result.gateMs, 0);
});

test('the 1394 character, 8 line message of #695: four pastes, one Return, all of it submitted', async () => {
  const line = 'Pam asked for the release notes to be checked against the merged pull requests before Friday.';
  const text = Array.from({ length: 8 }, (_, index) => `${index + 1}. ${line} ${'x'.repeat(70)}`).join('\n').slice(0, 1394);
  const encoding = claudeEncoding(text, WINDOWS_10_POLICY);
  assert.equal(encoding.pastes, 4);
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text, encoding, idle: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.firstPressGate, 'ingested');
});

test('the gate never waits past PTY_INGEST_WAIT_MS, which is the first retry gap', () => {
  assert.equal(PTY_INGEST_WAIT_MS, PTY_RETRY_AFTER_MS);
});

test('the pty-submit line names the keys and the gate, and only where they apply', () => {
  const plain = submitEncodingFor('claude', MESSAGE, CLAUDE_VERSION);
  assert.deepEqual(submitKeyLogFields(plain, { outcome: 'submitted', proof: 'hook', presses: 1, ms: 300 }), { key: 'csi-u' });
  assert.deepEqual(submitKeyLogFields(submitEncodingFor('codex', MESSAGE), { outcome: 'submitted', proof: 'hook', presses: 1, ms: 300 }), { key: 'cr' });
  const swapped = withSubmitKeyPolicy(plain, WINDOWS_10_POLICY.replaceDropped);
  assert.deepEqual(
    submitKeyLogFields(swapped, { outcome: 'submitted', proof: 'hook', presses: 1, ms: 300, firstPressGate: 'ingested', gateMs: 30 }),
    { key: 'cr', replaced: 'csi-u', firstPressGate: 'ingested', gateMs: 30 }
  );
});

/** A PtySubmitter whose terminal never had text typed into it: a press only request ends `gone` at once. */
function freshSubmitter(submitKeyPolicy, log) {
  return new PtySubmitter({
    write: () => ({ ok: true }),
    info: () => ({ pid: 4242, cols: 120, rows: 40, hasOutput: true, startedAt: 0 }),
    probe: async () => undefined,
    proof: { promptSeen: () => false },
    claudeVersion: async () => CLAUDE_VERSION,
    log,
    ...(submitKeyPolicy ? { submitKeyPolicy: () => submitKeyPolicy } : {})
  });
}

test('PtySubmitter logs its submit key policy once, at the first delivery', async () => {
  const lines = [];
  const submitter = freshSubmitter(WINDOWS_10_POLICY, (entry) => lines.push(entry));
  const request = { ptyId: 'pty-1', agentId: 'stanley', provider: 'claude', text: MESSAGE, source: 'nudge', pressOnly: true };
  assert.equal((await submitter.submit(request)).outcome, 'gone');
  await submitter.submit(request);
  const policyLines = lines.filter((entry) => entry.kind === 'submit-key-policy');
  assert.equal(policyLines.length, 1);
  assert.deepEqual(policyLines[0].replaces, ['csi-u→cr']);
  assert.equal(policyLines[0].windowsBuild, 19045);
});

test('a policy line the log refuses is tried again, and never fails the delivery', async () => {
  let refuse = true;
  const lines = [];
  const submitter = freshSubmitter(WINDOWS_10_POLICY, (entry) => {
    if (refuse && entry.kind === 'submit-key-policy') throw new Error('hive not bootstrapped');
    lines.push(entry);
  });
  const request = { ptyId: 'pty-1', provider: 'claude', text: MESSAGE, source: 'queue', pressOnly: true };
  assert.equal((await submitter.submit(request)).outcome, 'gone');
  refuse = false;
  await submitter.submit(request);
  assert.equal(lines.filter((entry) => entry.kind === 'submit-key-policy').length, 1);
});

test('a policy that cannot be read replaces nothing, says so once, and never fails the delivery', async () => {
  const lines = [];
  const submitter = new PtySubmitter({
    write: () => ({ ok: true }),
    info: () => ({ pid: 4242, cols: 120, rows: 40, hasOutput: true, startedAt: 0 }),
    probe: async () => undefined,
    proof: { promptSeen: () => false },
    claudeVersion: async () => CLAUDE_VERSION,
    log: (entry) => lines.push(entry),
    submitKeyPolicy: () => { const e = new Error('config unreadable: C:\\Users\\pam\\config.json'); e.code = 'EACCES'; throw e; }
  });
  const request = { ptyId: 'pty-1', provider: 'claude', text: MESSAGE, source: 'queue', pressOnly: true };
  assert.equal((await submitter.submit(request)).outcome, 'gone');
  await submitter.submit(request);
  // The fault's kind, never its message: a message can quote a path.
  assert.deepEqual(lines.filter((entry) => entry.kind === 'submit-key-policy'), [{ kind: 'submit-key-policy', replaces: [], error: 'EACCES' }]);
});

test('a PtySubmitter with no policy logs none', async () => {
  const lines = [];
  const submitter = freshSubmitter(undefined, (entry) => lines.push(entry));
  await submitter.submit({ ptyId: 'pty-1', provider: 'claude', text: MESSAGE, source: 'queue', pressOnly: true });
  assert.equal(lines.some((entry) => entry.kind === 'submit-key-policy'), false);
});

// ---------------------------------------------------------------------------------------------------------------
// #980: on any other Windows host, the first press is CSI u as always and every later press a plain Return.

const { PTY_FINAL_WAIT_MS, PTY_SUBMIT_MAX_PRESSES } = loadTs('src/shared/providerAutomation.ts');
const MAC_POLICY = submitKeyPolicyFor(consoleInputProfileFor({ platform: 'darwin', osRelease: '24.1.0', usesBundledConpty: false }), undefined, undefined);
const policyEncoding = (text, policy) =>
  withSubmitKeyPolicy(submitEncodingFor('claude', text, CLAUDE_VERSION), policy.replaceDropped, policy.retryWith);
const retryEncoding = (text) => policyEncoding(text, WINDOWS_11_POLICY);
const keyNames = (writes) => keyWrites(writes).map((entry) => submitKeyName(entry.data));
/** A SubmitPlan.onPress that keeps what it hears. */
const listener = () => { const facts = []; return { facts, onPress: (fact) => { facts.push(fact); } }; };
/** The key pressed on a box not read yet (the first press of a send with no gate), or not readable. */
const KEY_UNREAD = { slot: 'key', pending: null };
/** The retry key pressed on our text at the end of the box. */
const RETRY_ON_TEXT = { slot: 'retryKey', pending: true };
/** Hooks the CLI fires stay unseen until `at` (a slow machine, an antivirus): the box shows the truth meanwhile. */
const hooksLateUntil = (cli, at) => ({
  ...cli.io,
  promptSeen: (since, tail) => cli.io.now() >= at && cli.io.promptSeen(since, tail),
  activitySeen: (since) => cli.io.now() >= at && cli.io.activitySeen(since),
  eventSeen: (since, names) => cli.io.now() >= at && cli.io.eventSeen(since, names)
});

test("withSubmitKeyPolicy gives Claude's CSI u a plain Return retry key, and nothing else changes", () => {
  const plain = submitEncodingFor('claude', MESSAGE, CLAUDE_VERSION);
  const retried = withSubmitKeyPolicy(plain, WINDOWS_11_POLICY.replaceDropped, WINDOWS_11_POLICY.retryWith);
  assert.equal(retried.key, CLAUDE_SUBMIT_KEY);
  assert.equal(retried.retryKey, PLAIN_RETURN_KEY);
  assert.equal(retried.replacedKey, undefined);
  assert.equal(retried.firstPressGate, undefined);
  for (const field of ['payload', 'bracketed', 'pastes', 'slash']) assert.deepEqual(retried[field], plain[field], field);
  // Keys that are a Return already: Codex, and a Claude older than the CSI u floor. The same object back.
  const codex = submitEncodingFor('codex', MESSAGE);
  assert.equal(withSubmitKeyPolicy(codex, WINDOWS_11_POLICY.replaceDropped, WINDOWS_11_POLICY.retryWith), codex);
  const oldClaude = submitEncodingFor('claude', MESSAGE, [2, 1, 200]);
  assert.equal(withSubmitKeyPolicy(oldClaude, WINDOWS_11_POLICY.replaceDropped, WINDOWS_11_POLICY.retryWith), oldClaude);
});

test('a replaced key has no retry key: a Windows 10 replacement wins, on retries nowhere, and macOS gets the same object back', () => {
  const plain = submitEncodingFor('claude', MESSAGE, CLAUDE_VERSION);
  const swapped = withSubmitKeyPolicy(plain, WINDOWS_10_POLICY.replaceDropped, WINDOWS_10_POLICY.retryWith);
  assert.equal(swapped.key, PLAIN_RETURN_KEY);
  assert.equal(swapped.firstPressGate, 'ingest');
  assert.equal(swapped.retryKey, undefined);
  const forced = submitKeyPolicyFor(consoleInputProfileFor({ platform: 'win32', osRelease: '10.0.26300', usesBundledConpty: false }), 'on', undefined);
  assert.equal(withSubmitKeyPolicy(plain, forced.replaceDropped, forced.retryWith).retryKey, undefined);
  assert.equal(withSubmitKeyPolicy(plain, MAC_POLICY.replaceDropped, MAC_POLICY.retryWith), plain);
});

test('#980 fixed: a Windows 11 host that drops CSI u submits on the second press, a plain Return 4 s on', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const heard = listener();
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.proof, 'hook');
  assert.equal(result.presses, 2);
  assert.equal(result.provedBy, 'cr');
  // CSI u before any read of the box; the Return on our text at its end: what the key memory learns from.
  assert.deepEqual(heard.facts, [KEY_UNREAD, RETRY_ON_TEXT]);
  assert.equal(result.retryOnText, true);
  assert.equal(result.firstPressGate, undefined);
  assert.deepEqual(keyNames(cli.writes), ['csi-u', 'cr']);
  const [first, second] = keyWrites(cli.writes);
  // The first press as always; the Return at the first retry, within one poll of PTY_RETRY_AFTER_MS.
  assert.equal(first.at - cli.startedAt, PTY_SUBMIT_DELAY_MS);
  const gap = second.at - first.at;
  assert.ok(gap >= PTY_RETRY_AFTER_MS && gap < PTY_RETRY_AFTER_MS + PTY_PROOF_POLL_MS, String(gap));
  assert.equal(cli.hooks.length, 1);
  assert.equal(cli.hooks[0].tail, promptTail(MESSAGE));
});

test('a host that takes CSI u submits on the first press and never presses a Return', async () => {
  const cli = simulatedClaude();
  const heard = listener();
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.provedBy, 'csi-u');
  assert.deepEqual(heard.facts, [KEY_UNREAD]);
  assert.equal(result.retryOnText, undefined);
  assert.deepEqual(keyNames(cli.writes), ['csi-u']);
  assert.equal(keyWrites(cli.writes)[0].at - cli.startedAt, PTY_SUBMIT_DELAY_MS);
});

test('a late hook on a CSI u that went in: the box is empty at 4 s, so no Return is pressed', async () => {
  const cli = simulatedClaude();
  const io = hooksLateUntil(cli, cli.startedAt + PTY_SUBMIT_DELAY_MS + PTY_RETRY_AFTER_MS + 2_000);
  const heard = listener();
  const result = await typeAndSubmit(io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.provedBy, 'csi-u');
  assert.deepEqual(heard.facts, [KEY_UNREAD]);
  assert.equal(result.retryOnText, undefined);
  assert.deepEqual(keyNames(cli.writes), ['csi-u']);
});

test('a retry on an unread screen (hook channel up) is the key itself: the bytes and times of a send with no retry key', async () => {
  // Nothing after our text can be seen there, so a plain Return could send a `[13u` that a dropped key left in the box.
  const run = async (encoding) => {
    const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], screenReadable: false });
    const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding, idle: true });
    return { cli, result };
  };
  const retried = await run(retryEncoding(MESSAGE));
  const before = await run(policyEncoding(MESSAGE, MAC_POLICY));
  assert.equal(retried.result.outcome, 'stuck');
  assert.deepEqual(keyNames(retried.cli.writes), ['csi-u', 'csi-u', 'csi-u', 'csi-u']);
  assert.deepEqual(retried.cli.writes, before.cli.writes);
  assert.deepEqual(retried.result, before.result);
  assert.deepEqual(retried.cli.hooks, []);
});

test('a press only pass on an unread screen presses the key itself, never the retry key', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY], screenReadable: false });
  await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, pressOnly: true });
  assert.equal(keyNames(cli.writes)[0], 'csi-u');
  assert.equal(keyNames(cli.writes).includes('cr'), false);
  assert.equal(cli.boxText(), MESSAGE);
});

test('a Return on a box that showed our text only after CSI u went out still counts: the read before the press decides', async () => {
  // The text shows late (a slow reader): CSI u lands on nothing, the box shows the text at the retry, the Return sends it.
  const cli = simulatedClaude({ readAfterMs: PTY_SUBMIT_DELAY_MS + 1_000, droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const heard = listener();
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.provedBy, 'cr');
  assert.deepEqual(heard.facts, [KEY_UNREAD, RETRY_ON_TEXT]);
  assert.equal(result.retryOnText, true);
});

test('no key works: CSI u once, then a Return at each retry, and the text is stuck', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY] });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true });
  assert.equal(result.outcome, 'stuck');
  assert.equal(result.presses, PTY_SUBMIT_MAX_PRESSES);
  assert.equal(result.provedBy, undefined);
  assert.deepEqual(keyNames(cli.writes), ['csi-u', 'cr', 'cr', 'cr']);
  assert.equal(cli.boxText(), MESSAGE);
});

test('the one more look after the last press presses the retry key, on the text it reads still in the box', async () => {
  // The screen cannot be read through the loop, its last read included: every press there is the key itself. The look
  // after it reads the text still there, and its plain Return sends it.
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  let keysDropped = 0;
  let lastPressAt = Infinity;
  let loopEnded = false;
  const io = {
    ...cli.io,
    screen: async () => {
      if (!loopEnded) {
        // The loop's read at its final wait is its last: unread. The next read is the look's.
        if (keysDropped === PTY_SUBMIT_MAX_PRESSES && cli.io.now() >= lastPressAt + PTY_FINAL_WAIT_MS) loopEnded = true;
        return null;
      }
      return cli.io.screen();
    },
    hookChannel: () => true,
    write: async (data) => {
      if (data === CLAUDE_SUBMIT_KEY) { keysDropped += 1; lastPressAt = cli.io.now(); }
      return cli.io.write(data);
    }
  };
  const heard = listener();
  const result = await typeAndSubmit(io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress: heard.onPress });
  assert.equal(keysDropped, PTY_SUBMIT_MAX_PRESSES);
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, PTY_SUBMIT_MAX_PRESSES + 1);
  assert.equal(result.provedBy, 'cr');
  assert.deepEqual(keyNames(cli.writes), ['csi-u', 'csi-u', 'csi-u', 'csi-u', 'cr']);
  // Every press of the key on an unread box; the look's Return on what it read just before it.
  assert.deepEqual(heard.facts, [KEY_UNREAD, KEY_UNREAD, KEY_UNREAD, KEY_UNREAD, RETRY_ON_TEXT]);
});

test("a first press a person's typing refused leaves the next press on CSI u", async () => {
  const cli = simulatedClaude();
  let asked = 0;
  const io = { ...cli.io, safeToPress: async () => (asked += 1) > 1 };
  const heard = listener();
  const result = await typeAndSubmit(io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.provedBy, 'csi-u');
  assert.deepEqual(keyNames(cli.writes), ['csi-u']);
  // The refused press is not heard of; the first one written is the key, on the box the loop read since.
  assert.deepEqual(heard.facts.map((f) => f.slot), ['key']);
});

test('a press only pass with a retry key starts on the Return: its text already sat in the box unsent', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const heard = listener();
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, pressOnly: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.provedBy, 'cr');
  // Its first press is the retry key, read first: no press of the key went out in this pass.
  assert.deepEqual(heard.facts, [RETRY_ON_TEXT]);
  assert.equal(result.retryOnText, undefined);
  assert.deepEqual(cli.writes.map((entry) => [entry.at - cli.startedAt, submitKeyName(entry.data)]), [[0, 'cr']]);
});

test('a press only pass whose first Return a person refused: the Return written next is the one heard of', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY] });
  let asked = 0;
  const io = { ...cli.io, safeToPress: async () => (asked += 1) > 1 };
  const heard = listener();
  const result = await typeAndSubmit(io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, pressOnly: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 1);
  assert.equal(result.provedBy, 'cr');
  assert.deepEqual(heard.facts, [RETRY_ON_TEXT]);
  assert.equal(result.retryOnText, undefined);
  assert.deepEqual(keyNames(cli.writes), ['cr']);
});

test('a press only pass on an unread screen: its press of the key itself is heard of as the key, on an unread box', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY], screenReadable: false });
  const heard = listener();
  await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, pressOnly: true, onPress: heard.onPress });
  assert.deepEqual(heard.facts[0], KEY_UNREAD);
  assert.equal(heard.facts.every((f) => f.slot === 'key'), true);
});

test('a retry key press skipped on text after ours is not heard of: only presses written are', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY], render: (boxText) => `${boxText}[13u` });
  const heard = listener();
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, pressOnly: true, onPress: heard.onPress });
  assert.equal(result.presses, 0);
  assert.deepEqual(heard.facts, []);
});

test('a learned key: every press after the first is the key again, heard of on our text', async () => {
  // Windows 10's rule or a learned key: the Return from the first press, gated; the second one lost once.
  const cli = simulatedClaude({ droppedKeys: [] });
  let returns = 0;
  const io = { ...cli.io, write: async (data) => { if (data === PLAIN_RETURN_KEY && (returns += 1) === 1) { cli.writes.push({ at: cli.io.now(), data }); return; } return cli.io.write(data); } };
  const heard = listener();
  const result = await typeAndSubmit(io, { text: MESSAGE, encoding: claudeEncoding(MESSAGE, WINDOWS_10_POLICY), idle: true, onPress: heard.onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.firstPressGate, 'ingested');
  assert.deepEqual(heard.facts, [{ slot: 'key', pending: true }, { slot: 'key', pending: true }]);
});

test('a listener that throws on a press leaves that press out of its record: the record is not whole', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const facts = [];
  const onPress = (fact) => { if (facts.length === 1 && !onPress.threw) { onPress.threw = true; throw new Error('listener'); } facts.push(fact); };
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, onPress });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 2);
  assert.deepEqual(facts, [KEY_UNREAD]);
  assert.equal(pressFactsComplete(facts, result.presses), false);
});

test('a listener changes nothing in a send: the same writes, waits, reads and result with one or none, or one that throws', async () => {
  const scenarios = [
    ['drops CSI u', () => simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] }), retryEncoding, {}],
    ['takes CSI u', () => simulatedClaude(), retryEncoding, {}],
    ['unread, stuck', () => simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], screenReadable: false }), retryEncoding, {}],
    ['press only', () => simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY] }), retryEncoding, { pressOnly: true }],
    ['slow reader', () => simulatedClaude({ readAfterMs: PTY_SUBMIT_DELAY_MS + 1_000, droppedKeys: [CLAUDE_SUBMIT_KEY] }), retryEncoding, {}],
    ['Windows 10 rule', () => simulatedClaude({ readAfterMs: 600 }), (text) => claudeEncoding(text, WINDOWS_10_POLICY), {}],
    ['macOS', () => simulatedClaude(), (text) => policyEncoding(text, MAC_POLICY), {}]
  ];
  for (const [name, make, encodingOf, extra] of scenarios) {
    const run = async (onPress) => {
      const cli = make();
      const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: encodingOf(MESSAGE), idle: true, ...extra, ...(onPress ? { onPress } : {}) });
      return { result, writes: cli.writes, sleeps: cli.sleeps, reads: cli.screenReads(), hooks: cli.hooks };
    };
    const none = await run(null);
    const heard = listener();
    assert.deepEqual(await run(heard.onPress), none, name);
    assert.equal(heard.facts.length, none.result.presses, name);
    assert.deepEqual(await run(() => { throw new Error('listener'); }), none, name);
  }
});

test('a press only pass with a retry key reads the box first: text after ours (a CSI u turned into [13u) gets no Return', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE, droppedKeys: [CLAUDE_SUBMIT_KEY], render: (boxText) => `${boxText}[13u` });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true, pressOnly: true });
  assert.equal(result.outcome, 'stuck');
  assert.deepEqual(keyNames(cli.writes), []);
  assert.equal(cli.boxText(), MESSAGE);
});

test('a press only pass with no retry key presses the key as before (macOS)', async () => {
  const cli = simulatedClaude({ initialBox: MESSAGE });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: policyEncoding(MESSAGE, MAC_POLICY), idle: true, pressOnly: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.provedBy, undefined);
  assert.deepEqual(keyNames(cli.writes), ['csi-u']);
});

test('a slash command with a retry key whose CSI u is dropped gets one Return on its text still in the box', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const result = await typeAndSubmit(cli.io, { text: '/clear', encoding: retryEncoding('/clear'), idle: true });
  assert.equal(result.outcome, 'submitted');
  assert.equal(result.presses, 2);
  assert.equal(result.provedBy, 'cr');
  assert.deepEqual(keyNames(cli.writes), ['csi-u', 'cr']);
  assert.equal(cli.hooks[0].event, 'SessionStart');
});

test('a slash command with a retry key that went in (no proof event, box empty) gets no Return, and ends as one press does', async () => {
  // /model fires no event we wait for: every hook hidden, the box shows it went.
  const run = async (encoding) => {
    const cli = simulatedClaude();
    const result = await typeAndSubmit(hooksLateUntil(cli, Infinity), { text: '/model', encoding, idle: true });
    return { cli, result };
  };
  const b = await run(retryEncoding('/model'));
  assert.equal(b.result.outcome, 'unconfirmed');
  assert.equal(b.result.presses, 1);
  assert.deepEqual(keyNames(b.cli.writes), ['csi-u']);
  // The same timing as a slash command with no retry key (v0.6.0).
  const before = await run(policyEncoding('/model', MAC_POLICY));
  assert.equal(b.result.ms, before.result.ms);
  assert.deepEqual(b.cli.writes.map((entry) => entry.at), before.cli.writes.map((entry) => entry.at));
});

test('a slash command with a retry key and an unread screen gets no Return, even with a working hook channel', async () => {
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], screenReadable: false, hookChannel: true });
  const result = await typeAndSubmit(cli.io, { text: '/remote-control', encoding: retryEncoding('/remote-control'), idle: true });
  assert.equal(result.outcome, 'unconfirmed');
  assert.equal(result.presses, 1);
  assert.deepEqual(keyNames(cli.writes), ['csi-u']);
});

test('a box with text after ours (a CSI u turned into [13u) gets no Return: the send stays stuck, as before', async () => {
  // A host that passes CSI u through as the text [13u: a Return would send it with the message.
  const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], render: (boxText) => `${boxText}[13u` });
  const result = await typeAndSubmit(cli.io, { text: MESSAGE, encoding: retryEncoding(MESSAGE), idle: true });
  assert.equal(result.outcome, 'stuck');
  assert.equal(result.presses, 1);
  assert.deepEqual(keyNames(cli.writes), ['csi-u']);
  assert.equal(result.retryOnText, undefined);
  const slash = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY], render: (boxText) => `${boxText}[13u` });
  const command = await typeAndSubmit(slash.io, { text: '/remote-control', encoding: retryEncoding('/remote-control'), idle: true });
  assert.equal(command.presses, 1);
  assert.deepEqual(keyNames(slash.writes), ['csi-u']);
});

test('a slash command with a retry key that sees activity and no prompt ends when one press would, not 4 s later', async () => {
  // Activity at 3.9 s after typing, no prompt taken: the agent moved, so no retry, and the send ends at the same time
  // as a slash command with no retry key.
  const run = async (encoding) => {
    const cli = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
    const activityAt = cli.io.now() + 3_900;
    const io = { ...cli.io, activitySeen: () => cli.io.now() >= activityAt };
    const result = await typeAndSubmit(io, { text: '/compact', encoding, idle: true });
    return { cli, result };
  };
  const b = await run(retryEncoding('/compact'));
  assert.equal(b.result.moved, true);
  assert.equal(b.result.presses, 1);
  assert.deepEqual(keyNames(b.cli.writes), ['csi-u']);
  const before = await run(policyEncoding('/compact', MAC_POLICY));
  assert.equal(before.result.moved, true);
  assert.equal(b.result.ms, before.result.ms);
});

test('macOS and Linux anchor: the bytes, times and result of a dropped send are those of v0.6.0', async () => {
  const encoding = policyEncoding(MESSAGE, MAC_POLICY);
  assert.equal(encoding.retryKey, undefined);
  const a = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const b = simulatedClaude({ droppedKeys: [CLAUDE_SUBMIT_KEY] });
  const viaPolicy = await typeAndSubmit(a.io, { text: MESSAGE, encoding, idle: true });
  const plain = await typeAndSubmit(b.io, { text: MESSAGE, encoding: submitEncodingFor('claude', MESSAGE, CLAUDE_VERSION), idle: true });
  assert.deepEqual(viaPolicy, plain);
  assert.deepEqual(a.writes, b.writes);
  assert.deepEqual(keyNames(a.writes), ['csi-u', 'csi-u', 'csi-u', 'csi-u']);
});

test('the pty-submit line names the retry key and provedBy, only where they apply', () => {
  const retried = retryEncoding(MESSAGE);
  const proved = { outcome: 'submitted', proof: 'hook', presses: 2, ms: 4300, provedBy: 'cr' };
  assert.deepEqual(submitKeyLogFields(retried, proved), { key: 'csi-u', retryKey: 'cr', provedBy: 'cr' });
  assert.deepEqual(submitKeyLogFields(retried, { outcome: 'stuck', proof: 'none', presses: 4, ms: 32_000 }), { key: 'csi-u', retryKey: 'cr' });
  assert.equal(/\x1b|\r/.test(JSON.stringify(submitKeyLogFields(retried, proved))), false);
});

/**
 * A whole PtySubmitter on a terminal that drops CSI u, a Claude box on a virtual clock. A plain Return on text in the
 * box submits it. `term.readable` turns the screen read off and on (a window busy elsewhere).
 */
function terminalDroppingCsiU(policy) {
  let clock = 50_000;
  const hooks = [];
  const writes = [];
  const logs = [];
  const term = { box: '', readable: true, unreadableAfter: null };
  const lines = () => ['● Done.', '', BOX_RULE, `❯ ${term.box}`, BOX_RULE, '  ? for shortcuts'];
  const submitter = new PtySubmitter({
    write: (ptyId, data) => {
      writes.push({ at: clock, data });
      if (data === CLAUDE_SUBMIT_KEY) return { ok: true };
      if (data === PLAIN_RETURN_KEY) {
        if (term.box) { hooks.push({ at: clock, event: 'UserPromptSubmit', tail: promptTail(term.box) }); term.box = ''; }
        return { ok: true };
      }
      term.box += data.split('\x1b[200~').join('').split('\x1b[201~').join('');
      if (term.unreadableAfter !== null && term.box.includes(term.unreadableAfter)) term.readable = false;
      return { ok: true };
    },
    info: () => ({ pid: 4242, cols: 120, rows: 40, hasOutput: true, startedAt: 0 }),
    probe: async () => ({ lines: term.readable ? lines() : null, safe: true, pooled: false }),
    proof: {
      promptSeen: (agentId, since, tail) => hooks.some((h) => h.at >= since && h.event === 'UserPromptSubmit' && tailMatches(h.tail, tail)),
      activitySeen: (agentId, since) => hooks.some((h) => h.at >= since),
      eventSeen: (agentId, since, names) => hooks.some((h) => h.at >= since && names.includes(h.event)),
      lastEventAt: () => -Infinity,
      askOpen: () => false,
      compactRunningSince: () => 0
    },
    claudeVersion: async () => CLAUDE_VERSION,
    log: (entry) => logs.push(entry),
    submitKeyPolicy: () => policy,
    now: () => clock,
    sleep: async (ms) => { clock += ms; }
  });
  return { submitter, term, writes, hooks, logs };
}

const FIRST = 'First message for stanley about the quarterly paper order, please confirm (msg-1a2b).';
const SECOND = 'Second message for stanley about the paper order delivery date and the invoice (msg-3c4d).';

/** The first send ends unconfirmed in the box: its screen goes unread once typed, and no hook has come yet. The
 *  second finds it there again: R7's one Enter goes first. Returns the key of that Enter. */
async function earlierSendPress(t) {
  t.term.unreadableAfter = FIRST;
  const first = await t.submitter.submit({ ptyId: 'pty-1', agentId: 'stanley', provider: 'claude', text: FIRST, source: 'nudge', idle: true });
  assert.equal(first.outcome, 'unconfirmed');
  assert.equal(t.term.box, FIRST);
  t.term.unreadableAfter = null;
  t.term.readable = true;
  const pressesBefore = keyNames(t.writes).length;
  const second = await t.submitter.submit({ ptyId: 'pty-1', agentId: 'stanley', provider: 'claude', text: SECOND, source: 'nudge', idle: true });
  return { key: keyNames(t.writes)[pressesBefore], second };
}

test('R7 with a retry key: the one Enter on an earlier unproved send is the plain Return', async () => {
  const t = terminalDroppingCsiU(WINDOWS_11_POLICY);
  const { key, second } = await earlierSendPress(t);
  assert.equal(key, 'cr');
  assert.equal(t.logs.find((entry) => entry.earlier === true).outcome, 'submitted');
  assert.ok(t.hooks.some((h) => h.tail === promptTail(FIRST)));
  // The second, typed after it, goes in on its own Return retry, and its line says so.
  assert.equal(second.outcome, 'submitted');
  assert.equal(second.provedBy, 'cr');
  const line = t.logs.filter((entry) => entry.kind === 'pty-submit' && !entry.earlier).pop();
  assert.equal(line.key, 'csi-u');
  assert.equal(line.retryKey, 'cr');
  assert.equal(line.provedBy, 'cr');
});

test('R7 with a retry key: an earlier send with text after it in the box (a CSI u turned into [13u) gets no Return', async () => {
  const t = terminalDroppingCsiU(WINDOWS_11_POLICY);
  t.term.unreadableAfter = FIRST;
  assert.equal((await t.submitter.submit({ ptyId: 'pty-1', agentId: 'stanley', provider: 'claude', text: FIRST, source: 'nudge', idle: true })).outcome, 'unconfirmed');
  t.term.unreadableAfter = null;
  t.term.readable = true;
  t.term.box = `${FIRST}[13u`;
  const pressesBefore = keyNames(t.writes).length;
  const second = await t.submitter.submit({ ptyId: 'pty-1', agentId: 'stanley', provider: 'claude', text: SECOND, source: 'nudge', idle: true });
  // Nothing pressed and nothing typed onto it: the next send waits, as it did when this Enter was a CSI u.
  assert.equal(second.outcome, 'held');
  assert.equal(keyNames(t.writes).length, pressesBefore);
  assert.equal(t.term.box, `${FIRST}[13u`);
  assert.equal(t.hooks.length, 0);
});

test('R7 with no retry key presses the key as before (macOS)', async () => {
  const t = terminalDroppingCsiU(MAC_POLICY);
  const { key } = await earlierSendPress(t);
  assert.equal(key, 'csi-u');
});
