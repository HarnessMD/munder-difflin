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
