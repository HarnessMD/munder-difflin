'use strict';

// Remembering the submit key (#980): a Windows host that dropped CSI u on one send presses a plain Return from the
// first press on the next. Pure parts first, then a whole PtySubmitter on simulated terminals with a virtual clock.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  CLAUDE_SUBMIT_KEY,
  PLAIN_RETURN_KEY,
  PTY_INGEST_WAIT_MS,
  PTY_RETRY_AFTER_MS,
  PTY_SUBMIT_DELAY_MS,
  promptTail,
  submitEncodingFor,
  submitKeyName,
  tailMatches,
  withSubmitKeyPolicy
} = loadTs('src/shared/providerAutomation.ts');
const { consoleInputProfileFor, submitKeyPolicyFor } = loadTs('src/shared/consoleInput.ts');
const {
  InMemorySubmitKeyStore,
  SUBMIT_KEY_MEMORY_HOST_PROOFS,
  SUBMIT_KEY_MEMORY_MAX_HOSTS,
  SUBMIT_KEY_MEMORY_MAX_LEARNS,
  SUBMIT_KEY_MEMORY_MAX_PROCESSES,
  SubmitKeyMemory,
  classifyKeyTrial,
  keyTrialFor,
  pressFactsComplete,
  submitKeyHostId,
  submitKeyHostPrint
} = loadTs('src/shared/submitKeyMemory.ts');
const { PtySubmitter } = loadTs('src/main/ptySubmit.ts');

const CLAUDE_VERSION = [2, 1, 335];
const BOX_RULE = '─'.repeat(60);
const profileOf = (platform, osRelease) => consoleInputProfileFor({ platform, osRelease, usesBundledConpty: false });
const WINDOWS_11 = profileOf('win32', '10.0.26300');
const WINDOWS_11_POLICY = submitKeyPolicyFor(WINDOWS_11, undefined, undefined);
const WINDOWS_10_POLICY = submitKeyPolicyFor(profileOf('win32', '10.0.19045'), undefined, undefined);
const MAC_POLICY = submitKeyPolicyFor(profileOf('darwin', '24.1.0'), undefined, undefined);
const LINUX_POLICY = submitKeyPolicyFor(profileOf('linux', '6.8.0'), undefined, undefined);
const OFF_POLICY = submitKeyPolicyFor(WINDOWS_11, 'off', undefined);
const ON_POLICY = submitKeyPolicyFor(WINDOWS_11, 'on', undefined);
const HOST = submitKeyHostPrint('claude', CLAUDE_VERSION, WINDOWS_11);
const PROC = { ptyId: 'pty-1', pid: 4242 };
const DROPPED = { kind: 'first-key-dropped', key: CLAUDE_SUBMIT_KEY, retryKey: PLAIN_RETURN_KEY };
const TOOK = { kind: 'first-key-took', key: CLAUDE_SUBMIT_KEY };
const FAILED = { kind: 'learned-key-failed', key: CLAUDE_SUBMIT_KEY };
/** A second terminal on the same console: its drop is the second proof a host hint needs. */
const PROC_2 = { ptyId: 'pty-2', pid: 5151 };
const retryEncoding = (text) => withSubmitKeyPolicy(submitEncodingFor('claude', text, CLAUDE_VERSION), new Map(), WINDOWS_11_POLICY.retryWith);
const learnedEncoding = (text) => withSubmitKeyPolicy(submitEncodingFor('claude', text, CLAUDE_VERSION), new Map([[CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY]]));
const names = (map) => [...map].map(([key, to]) => `${submitKeyName(key)}→${submitKeyName(to)}`);

// ---------------------------------------------------------------------------------------------------------------
// The pure parts.

test('policy: only where a send retries with a plain Return does it learn (Windows other than the Windows 10 rule, auto)', () => {
  assert.equal(WINDOWS_11_POLICY.learn, true);
  for (const policy of [WINDOWS_10_POLICY, MAC_POLICY, LINUX_POLICY, OFF_POLICY, ON_POLICY]) assert.equal(policy.learn, false);
});

// A press of the encoding's key, or of its retry key, with whether the last read of the box before it showed our text.
const keyPress = (pending = null) => ({ slot: 'key', pending });
const retryPress = (pending = true) => ({ slot: 'retryKey', pending });
const PROBE = { kind: 'probe', key: CLAUDE_SUBMIT_KEY, retryKey: PLAIN_RETURN_KEY };
const VERIFY = { kind: 'verify', replacedKey: CLAUDE_SUBMIT_KEY };
const SENT = { outcome: 'submitted' };

test('keyTrialFor: a send with a retry key is a probe of its key; one with a learned key verifies it', () => {
  assert.deepEqual(keyTrialFor(WINDOWS_11_POLICY, retryEncoding('hello'), null, false), PROBE);
  assert.deepEqual(keyTrialFor(WINDOWS_11_POLICY, learnedEncoding('hello'), 'process', false), VERIFY);
  assert.deepEqual(keyTrialFor(WINDOWS_11_POLICY, learnedEncoding('hello'), 'host', false), VERIFY);
  // A learned key that fails in a press only pass is still forgotten.
  assert.deepEqual(keyTrialFor(WINDOWS_11_POLICY, learnedEncoding('hello'), 'process', true), VERIFY);
});

test('keyTrialFor: a press only pass is no probe: its first press is a retry, or the key only because the box was unread', () => {
  assert.equal(keyTrialFor(WINDOWS_11_POLICY, retryEncoding('hello'), null, true), null);
});

test('keyTrialFor: no trial where the policy does not learn, or with no retry key (macOS, Linux, Windows 10, off, on)', () => {
  for (const policy of [WINDOWS_10_POLICY, MAC_POLICY, LINUX_POLICY, OFF_POLICY, ON_POLICY]) {
    const enc = withSubmitKeyPolicy(submitEncodingFor('claude', 'hello', CLAUDE_VERSION), policy.replaceDropped, policy.retryWith);
    for (const pressOnly of [false, true]) assert.equal(keyTrialFor(policy, enc, null, pressOnly), null);
  }
  // Windows 10's rule and on replace the key from the first press, as a learned key does: still no trial.
  assert.equal(keyTrialFor(ON_POLICY, learnedEncoding('hello'), null, false), null);
  // A policy that does not learn: no trial, whatever the keys.
  assert.equal(keyTrialFor(OFF_POLICY, retryEncoding('hello'), null, false), null);
  assert.equal(keyTrialFor(OFF_POLICY, learnedEncoding('hello'), 'process', false), null);
  assert.equal(keyTrialFor(WINDOWS_11_POLICY, submitEncodingFor('claude', 'hello', CLAUDE_VERSION), null, false), null);
});

test('keyTrialFor: keys with no log name of their own are never probed (both would name as other); a learned one is still verified', () => {
  const unnamedFirst = { ...retryEncoding('hello'), key: '\x1b[13;1u' };
  const unnamedRetry = { ...retryEncoding('hello'), retryKey: '\x1b\r' };
  const bothUnnamed = { ...retryEncoding('hello'), key: '\x1b[13;1u', retryKey: '\x1b\r' };
  assert.equal(submitKeyName(bothUnnamed.key), submitKeyName(bothUnnamed.retryKey));
  for (const enc of [unnamedFirst, unnamedRetry, bothUnnamed]) assert.equal(keyTrialFor(WINDOWS_11_POLICY, enc, null, false), null);
  // A learned key that ends stuck is still forgotten: forgetting is always safe.
  const learnedUnnamed = withSubmitKeyPolicy({ ...submitEncodingFor('claude', 'hello', CLAUDE_VERSION), key: '\x1b[13;1u' }, new Map([['\x1b[13;1u', PLAIN_RETURN_KEY]]));
  const trial = keyTrialFor(WINDOWS_11_POLICY, learnedUnnamed, 'process', false);
  assert.deepEqual(trial, { kind: 'verify', replacedKey: '\x1b[13;1u' });
  assert.deepEqual(classifyKeyTrial(trial, [keyPress(), keyPress(true)], { outcome: 'stuck' }), { kind: 'learned-key-failed', key: '\x1b[13;1u' });
});

test('classifyKeyTrial probe: the retry key, pressed last on our text at the end of the box, proved a dropped key', () => {
  assert.deepEqual(classifyKeyTrial(PROBE, [keyPress(), retryPress()], SENT), DROPPED);
  // A press of the key itself in between, on a box that could not be read: the retry key still sent it.
  assert.deepEqual(classifyKeyTrial(PROBE, [keyPress(), keyPress(), retryPress()], SENT), DROPPED);
});

test('classifyKeyTrial probe: the key that sent on its one press is a key taken', () => {
  assert.deepEqual(classifyKeyTrial(PROBE, [keyPress()], SENT), TOOK);
  assert.equal(classifyKeyTrial(PROBE, [keyPress(), keyPress()], SENT), null);
});

test('classifyKeyTrial probe: anything not listed says nothing', () => {
  for (const outcome of ['held', 'unconfirmed', 'stuck', 'gone']) {
    assert.equal(classifyKeyTrial(PROBE, [keyPress(), retryPress()], { outcome }), null);
  }
  assert.equal(classifyKeyTrial(PROBE, [], SENT), null);
  // The key pressed last (the box unread at the retry): the late hook may be the first press's.
  assert.equal(classifyKeyTrial(PROBE, [keyPress(), retryPress(), keyPress()], SENT), null);
  // The key pressed last on our text at the end of the box: no retry key proved anything.
  assert.equal(classifyKeyTrial(PROBE, [keyPress(), keyPress(true)], SENT), null);
  // Shapes no send of a probe writes, kept out all the same: a first press of the retry key, a retry key press on a
  // box not seen to hold our text.
  assert.equal(classifyKeyTrial(PROBE, [retryPress()], SENT), null);
  assert.equal(classifyKeyTrial(PROBE, [keyPress(), retryPress(null)], SENT), null);
});

test('classifyKeyTrial verify: a stuck send with a press written is a failed learned key', () => {
  assert.deepEqual(classifyKeyTrial(VERIFY, [keyPress(), keyPress(true), keyPress(true), keyPress(true)], { outcome: 'stuck' }), FAILED);
  // Every press refused (a person typing, a prompt on screen): stuck with no press, and the learned key never went out.
  assert.equal(classifyKeyTrial(VERIFY, [], { outcome: 'stuck' }), null);
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(true)], SENT), null);
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(), keyPress(true)], { outcome: 'unconfirmed' }), null);
});

test('classifyKeyTrial verify: a gate that timed out, and a later press that found the text still in the box, is a failed learned key', () => {
  const gated = (gate) => ({ outcome: 'submitted', ...(gate ? { firstPressGate: gate } : {}) });
  // The first Return went out before the screen showed the text read, and the text was still there after it.
  assert.deepEqual(classifyKeyTrial(VERIFY, [keyPress(), keyPress(true)], gated('timeout')), FAILED);
  // Sent on that one Return, the key did its job, whatever the box showed before it.
  assert.equal(classifyKeyTrial(VERIFY, [keyPress()], gated('timeout')), null);
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(true)], gated('timeout')), null);
  // A later press on an unread screen: a late hook looks the same as a Return that did not send.
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(), keyPress(null)], gated('timeout')), null);
  // The gate saw the text read (a slow hook took the second press), or there was no gate (a press only pass).
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(true), keyPress(true)], gated('ingested')), null);
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(true), keyPress(true)], gated()), null);
  assert.equal(classifyKeyTrial(VERIFY, [keyPress(), keyPress(true)], { ...gated('timeout'), outcome: 'unconfirmed' }), null);
});

test('pressFactsComplete: one fact for each press written, nothing else', () => {
  assert.equal(pressFactsComplete([], 0), true);
  assert.equal(pressFactsComplete([keyPress(), retryPress()], 2), true);
  // A listener that threw left a press out, or a fact with no press behind it.
  assert.equal(pressFactsComplete([keyPress()], 2), false);
  assert.equal(pressFactsComplete([keyPress(), retryPress()], 1), false);
  for (const presses of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) assert.equal(pressFactsComplete([], presses), false);
});

test('classifyKeyTrial: a kind of trial it has no rules for learns nothing', () => {
  assert.equal(classifyKeyTrial({ kind: 'other', key: CLAUDE_SUBMIT_KEY, retryKey: PLAIN_RETURN_KEY }, [keyPress()], SENT), null);
  assert.equal(classifyKeyTrial({ kind: 'other' }, [keyPress(), retryPress()], { outcome: 'stuck' }), null);
});

test('submitKeyHostPrint: unknown version or profile gives no print; equal prints give equal ids', () => {
  for (const version of [null, undefined, [], [2, 'x'], [2, -1], [2.5]]) assert.equal(submitKeyHostPrint('claude', version, WINDOWS_11), null);
  assert.equal(submitKeyHostPrint('claude', CLAUDE_VERSION, null), null);
  assert.deepEqual(HOST, { provider: 'claude', providerVersion: '2.1.335', hostKind: 'inbox-conhost', windowsBuild: 26300 });
  assert.equal(submitKeyHostId(HOST), submitKeyHostId({ windowsBuild: 26300, hostKind: 'inbox-conhost', providerVersion: '2.1.335', provider: 'claude' }));
  assert.notEqual(submitKeyHostId(HOST), submitKeyHostId({ ...HOST, providerVersion: '2.1.336' }));
});

test('memory: nothing learned is the policy as it is', () => {
  const memory = new SubmitKeyMemory();
  assert.deepEqual(memory.replacementsFor(PROC, HOST), { replacements: new Map(), layer: null });
});

test(`memory: a dropped key is learned for the process at once, and for its host after ${SUBMIT_KEY_MEMORY_HOST_PROOFS} sends`, () => {
  assert.equal(SUBMIT_KEY_MEMORY_HOST_PROOFS, 2);
  const memory = new SubmitKeyMemory(undefined, undefined, () => 1000);
  assert.deepEqual(memory.record(PROC, HOST, DROPPED), [
    { change: 'learned', layer: 'process', from: 'csi-u', to: 'cr', reason: 'first-key-dropped' }
  ]);
  const own = memory.replacementsFor(PROC, HOST);
  assert.equal(own.layer, 'process');
  assert.deepEqual(names(own.replacements), ['csi-u→cr']);
  // One send is not a host: it may have been a slow CLI. Another terminal on the console gets no hint yet.
  assert.equal(memory.replacementsFor(PROC_2, HOST).layer, null);
  // A second send shows it: the host hint.
  assert.deepEqual(memory.record(PROC_2, HOST, DROPPED), [
    { change: 'learned', layer: 'process', from: 'csi-u', to: 'cr', reason: 'first-key-dropped' },
    { change: 'learned', layer: 'host', from: 'csi-u', to: 'cr', reason: 'first-key-dropped' }
  ]);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-3', pid: 6161 }, HOST).layer, 'host');
  // The same observation again changes nothing and says nothing.
  assert.deepEqual(memory.record(PROC, HOST, DROPPED), []);
});

test('memory: a key taken, or a learned key that failed, on the host in between starts its count again', () => {
  const memory = new SubmitKeyMemory();
  memory.record(PROC, HOST, DROPPED);
  memory.record({ ptyId: 'pty-9', pid: 9191 }, HOST, TOOK);
  assert.deepEqual(memory.record(PROC_2, HOST, DROPPED).map((c) => c.layer), ['process']);
  memory.record(PROC_2, HOST, FAILED);
  assert.deepEqual(memory.record({ ptyId: 'pty-3', pid: 6161 }, HOST, DROPPED).map((c) => c.layer), ['process']);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-4', pid: 7171 }, HOST).layer, null);
});

test('memory: a restart under the same id drops the process entry; a new Claude version misses the host hint', () => {
  const memory = new SubmitKeyMemory();
  memory.record(PROC, HOST, DROPPED);
  memory.record(PROC_2, HOST, DROPPED);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 9999 }, HOST).layer, 'host');
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 9999 }, { ...HOST, providerVersion: '2.1.336' }).layer, null);
  // With no print (version unknown), only the process layer exists.
  assert.equal(memory.replacementsFor(PROC, null).layer, 'process');
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 9999 }, null).layer, null);
});

test('memory: with no pid only the host layer learns; with neither nothing does', () => {
  const memory = new SubmitKeyMemory();
  assert.deepEqual(memory.record(null, HOST, DROPPED), []);
  assert.deepEqual(memory.record(null, HOST, DROPPED).map((c) => c.layer), ['host']);
  const none = new SubmitKeyMemory();
  assert.deepEqual(none.record(null, null, DROPPED), []);
  assert.equal(none.replacementsFor(PROC, HOST).layer, null);
});

test('memory: a learned key that ends stuck is forgotten in both layers', () => {
  const memory = new SubmitKeyMemory();
  memory.record(PROC_2, HOST, DROPPED);
  memory.record(PROC, HOST, DROPPED);
  assert.deepEqual(memory.record(PROC, HOST, FAILED), [
    { change: 'cleared', layer: 'process', from: 'csi-u', reason: 'learned-key-failed' },
    { change: 'cleared', layer: 'host', from: 'csi-u', reason: 'learned-key-failed' }
  ]);
  assert.equal(memory.replacementsFor(PROC, HOST).layer, null);
});

test('memory: a process that took the key ignores the host hint, and withdraws it', () => {
  const memory = new SubmitKeyMemory();
  const other = { ptyId: 'pty-2', pid: 5151 };
  // pty-2 took CSI u before any hint: it keeps the policy's keys whatever the hint says later.
  assert.deepEqual(memory.record(other, HOST, TOOK), []);
  memory.record(PROC, HOST, DROPPED);
  memory.record({ ptyId: 'pty-4', pid: 7171 }, HOST, DROPPED);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-5', pid: 8181 }, HOST).layer, 'host');
  assert.equal(memory.replacementsFor(other, HOST).layer, null);
  // It takes CSI u again while the hint stands: the hint is withdrawn for everyone; pty-1 keeps its own entry.
  assert.deepEqual(memory.record(other, HOST, TOOK), [{ change: 'conflict', layer: 'host', from: 'csi-u', reason: 'first-key-took' }]);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-3', pid: 6161 }, HOST).layer, null);
  assert.equal(memory.replacementsFor(PROC, HOST).layer, 'process');
});

test(`memory: a process learns at most ${SUBMIT_KEY_MEMORY_MAX_LEARNS} times, then stops and keeps the policy's keys`, () => {
  const memory = new SubmitKeyMemory();
  for (let i = 0; i < SUBMIT_KEY_MEMORY_MAX_LEARNS; i++) {
    assert.equal(memory.record(PROC, null, DROPPED)[0].change, 'learned');
    assert.equal(memory.record(PROC, null, FAILED)[0].change, 'cleared');
  }
  assert.deepEqual(memory.record(PROC, null, DROPPED), [{ change: 'stopped', layer: 'process', from: 'csi-u', reason: 'max-learns' }]);
  assert.deepEqual(memory.record(PROC, HOST, DROPPED), []);
  // A stopped process ignores the host hint too; a restart starts afresh.
  memory.record(PROC_2, HOST, DROPPED);
  memory.record({ ptyId: 'pty-3', pid: 6161 }, HOST, DROPPED);
  assert.equal(memory.replacementsFor(PROC, HOST).layer, null);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 9999 }, HOST).layer, 'host');
});

test(`memory: at most ${SUBMIT_KEY_MEMORY_MAX_HOSTS} host hints, the oldest going first`, () => {
  let clock = 0;
  const hosts = new InMemorySubmitKeyStore();
  const memory = new SubmitKeyMemory(undefined, hosts, () => ++clock);
  for (let build = 0; build <= SUBMIT_KEY_MEMORY_MAX_HOSTS; build++) {
    for (let proof = 0; proof < SUBMIT_KEY_MEMORY_HOST_PROOFS; proof++) memory.record(null, { ...HOST, windowsBuild: 30000 + build }, DROPPED);
  }
  assert.equal(hosts.ids().length, SUBMIT_KEY_MEMORY_MAX_HOSTS);
  assert.equal(memory.replacementsFor(null, { ...HOST, windowsBuild: 30000 }).layer, null);
  assert.equal(memory.replacementsFor(null, { ...HOST, windowsBuild: 30000 + SUBMIT_KEY_MEMORY_MAX_HOSTS }).layer, 'host');
});

test(`memory: at most ${SUBMIT_KEY_MEMORY_MAX_PROCESSES} terminals, the oldest going first; a lookup adds none`, () => {
  let clock = 0;
  const processes = new InMemorySubmitKeyStore();
  const memory = new SubmitKeyMemory(processes, undefined, () => ++clock);
  // Looking up terminals that never learned keeps nothing for them.
  for (let n = 0; n < SUBMIT_KEY_MEMORY_MAX_PROCESSES * 2; n++) memory.replacementsFor({ ptyId: `look-${n}`, pid: 100 + n }, HOST);
  assert.equal(processes.ids().length, 0);
  for (let n = 0; n <= SUBMIT_KEY_MEMORY_MAX_PROCESSES; n++) memory.record({ ptyId: `pty-${n}`, pid: 100 + n }, null, DROPPED);
  assert.equal(processes.ids().length, SUBMIT_KEY_MEMORY_MAX_PROCESSES);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-0', pid: 100 }, null).layer, null);
  assert.equal(memory.replacementsFor({ ptyId: `pty-${SUBMIT_KEY_MEMORY_MAX_PROCESSES}`, pid: 100 + SUBMIT_KEY_MEMORY_MAX_PROCESSES }, null).layer, 'process');
});

test('memory: a process that stopped learning stays stopped however many other terminals are looked up', () => {
  const memory = new SubmitKeyMemory();
  for (let n = 0; n <= SUBMIT_KEY_MEMORY_MAX_LEARNS; n++) {
    memory.record(PROC, null, DROPPED);
    memory.record(PROC, null, FAILED);
  }
  assert.deepEqual(memory.record(PROC, null, DROPPED), []);
  // A lookup adds no count, so it never pushes this one out.
  for (let n = 0; n <= SUBMIT_KEY_MEMORY_MAX_PROCESSES; n++) memory.replacementsFor({ ptyId: `look-${n}`, pid: 100 + n }, HOST);
  assert.deepEqual(memory.record(PROC, null, DROPPED), []);
  assert.equal(memory.replacementsFor(PROC, null).layer, null);
});

test(`memory: a terminal's learned key goes with its count when ${SUBMIT_KEY_MEMORY_MAX_PROCESSES} other terminals push the count out`, () => {
  const processes = new InMemorySubmitKeyStore();
  const memory = new SubmitKeyMemory(processes);
  memory.record(PROC, null, DROPPED);
  assert.equal(memory.replacementsFor(PROC, null).layer, 'process');
  // Terminals that took CSI u each add a count, and no learned key.
  for (let n = 0; n < SUBMIT_KEY_MEMORY_MAX_PROCESSES; n++) memory.record({ ptyId: `took-${n}`, pid: 100 + n }, null, TOOK);
  assert.deepEqual(processes.ids(), []);
  assert.equal(memory.replacementsFor(PROC, null).layer, null);
});

test('memory: an eviction whose store refuses the delete leaves that terminal whole, and the next fresh count evicts it', () => {
  const processes = new InMemorySubmitKeyStore();
  const storeDelete = processes.delete.bind(processes);
  let refuseDelete = false;
  processes.delete = (id) => {
    if (refuseDelete) { const e = new Error('disk said no: C:\\secret\\path'); e.code = 'EBUSY'; throw e; }
    storeDelete(id);
  };
  const memory = new SubmitKeyMemory(processes);
  memory.record(PROC, null, DROPPED);
  for (let n = 1; n < SUBMIT_KEY_MEMORY_MAX_PROCESSES; n++) memory.record({ ptyId: `took-${n}`, pid: 100 + n }, null, TOOK);
  refuseDelete = true;
  assert.deepEqual(memory.record({ ptyId: 'took-new', pid: 99 }, null, TOOK), [{ change: 'failed', layer: 'all', from: 'csi-u', reason: 'first-key-took', error: 'EBUSY' }]);
  assert.equal(memory.replacementsFor(PROC, null).layer, 'process');
  refuseDelete = false;
  assert.deepEqual(memory.record({ ptyId: 'took-new', pid: 99 }, null, TOOK), []);
  assert.deepEqual(processes.ids(), []);
  assert.equal(memory.replacementsFor(PROC, null).layer, null);
});

/** A store whose every call throws: what a store on disk might do. */
const brokenStore = () => {
  const fault = () => { const e = new Error('disk said no: C:\\secret\\path'); e.code = 'EPERM'; throw e; };
  return { get: fault, set: fault, delete: fault, clear: fault, ids: fault };
};

test('memory: a store that throws never throws out; it reads as nothing learned and says which fault, not its text', () => {
  const memory = new SubmitKeyMemory(brokenStore(), brokenStore());
  assert.deepEqual(memory.replacementsFor(PROC, HOST), { replacements: new Map(), layer: null, error: 'EPERM' });
  assert.deepEqual(memory.record(PROC, HOST, DROPPED), [{ change: 'failed', layer: 'all', from: 'csi-u', reason: 'first-key-dropped', error: 'EPERM' }]);
  assert.deepEqual(memory.clear(), { ok: false, error: 'EPERM' });
});

test('memory: clear forgets both layers', () => {
  const memory = new SubmitKeyMemory();
  memory.record(PROC, HOST, DROPPED);
  assert.deepEqual(memory.clear(), { ok: true });
  assert.equal(memory.replacementsFor(PROC, HOST).layer, null);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-2', pid: 5151 }, HOST).layer, null);
});

// ---------------------------------------------------------------------------------------------------------------
// A whole PtySubmitter.

/**
 * Claude terminals on one console, on a virtual clock. `drops` lists the keys this console drops (CSI u by default);
 * `literalCsiU` turns CSI u into the text `[13u` instead. A plain Return, or a CSI u that gets through, on text in the
 * box submits it. Each terminal has its own box and pid; `t.restart(ptyId)` gives it a new pid.
 */
function console_(policy, options = {}) {
  const { drops = [CLAUDE_SUBMIT_KEY], literalCsiU = false, memory, version = CLAUDE_VERSION } = options;
  let clock = 50_000;
  const hooks = [];
  const writes = [];
  const logs = [];
  const terms = new Map();
  const term = (ptyId) => {
    if (!terms.has(ptyId)) terms.set(ptyId, { box: '', pid: 4242 + terms.size });
    return terms.get(ptyId);
  };
  const t = { versionNow: version };
  const frozen = () => clock < (t.frozenUntil ?? -Infinity);
  // A hook of this terminal's, come by now and no older than `since`.
  const heard = (hook, agentId, since) => hook.ptyId === agentId && hook.at >= since && hook.at <= clock;
  const submitter = new PtySubmitter({
    write: (ptyId, data) => {
      const box = term(ptyId);
      writes.push({ at: clock, ptyId, data });
      if (data === CLAUDE_SUBMIT_KEY && literalCsiU) { box.box += '[13u'; return { ok: true }; }
      if (data === CLAUDE_SUBMIT_KEY || data === PLAIN_RETURN_KEY) {
        if (drops.includes(data)) return { ok: true };
        // `t.frozenUntil`: Claude reads nothing until then, and a plain Return read with the text is a newline in it.
        if (data === PLAIN_RETURN_KEY && frozen()) { box.box += '\n'; return { ok: true }; }
        // `t.dropNextReturn`: the next plain Return is lost once, the text left as it was.
        if (data === PLAIN_RETURN_KEY && t.dropNextReturn) { t.dropNextReturn = false; return { ok: true }; }
        // `t.hookDelayMs`: the prompt's hook comes that long after the Return that sent it.
        if (box.box) { hooks.push({ at: clock + (t.hookDelayMs ?? 0), ptyId, event: 'UserPromptSubmit', tail: promptTail(box.box), text: box.box }); box.box = ''; }
        return { ok: true };
      }
      box.box += data.split('\x1b[200~').join('').split('\x1b[201~').join('');
      return { ok: true };
    },
    info: (ptyId) => ({ pid: term(ptyId).pid, cols: 120, rows: 40, hasOutput: true, startedAt: 0 }),
    // `t.unreadable`: the screen cannot be read.
    probe: async (ptyId) => ({ lines: t.unreadable === true ? null : ['● Done.', '', BOX_RULE, ...`❯ ${frozen() ? '' : term(ptyId).box}`.split('\n'), BOX_RULE, '  ? for shortcuts'], safe: true, pooled: false }),
    proof: {
      promptSeen: (agentId, since, tail) => hooks.some((h) => heard(h, agentId, since) && tailMatches(h.tail, tail)),
      activitySeen: (agentId, since) => hooks.some((h) => heard(h, agentId, since)),
      eventSeen: (agentId, since, events) => hooks.some((h) => heard(h, agentId, since) && events.includes(h.event)),
      lastEventAt: () => -Infinity,
      askOpen: () => false,
      compactRunningSince: () => 0
    },
    claudeVersion: async () => t.versionNow,
    log: (entry) => logs.push(entry),
    submitKeyPolicy: () => policy,
    ...(memory ? { submitKeyMemory: memory } : {}),
    // `t.refusePresses`: a person holds the input once our text is in the box, so every press is refused.
    inputHeld: (agentId) => t.refusePresses === true && term(agentId).box !== '',
    now: () => clock,
    sleep: async (ms) => { clock += ms; }
  });
  Object.assign(t, {
    submitter, writes, hooks, logs,
    now: () => clock,
    restart: (ptyId) => { term(ptyId).pid += 1000; term(ptyId).box = ''; },
    // The agent id is the pty id here, so each terminal's hooks are its own.
    // A beat between messages, as there always is: a hook from the last send is never as new as the next one's start.
    send: (ptyId, text, extra = {}) => { clock += 1000; return submitter.submit({ ptyId, agentId: ptyId, provider: 'claude', text, source: 'queue', idle: true, ...extra }); },
    keysOf: (ptyId) => writes.filter((w) => w.ptyId === ptyId && (w.data === CLAUDE_SUBMIT_KEY || w.data === PLAIN_RETURN_KEY)).map((w) => submitKeyName(w.data)),
    sendLines: () => logs.filter((e) => e.kind === 'pty-submit' && !e.earlier),
    memoryLines: () => logs.filter((e) => e.kind === 'submit-key-memory')
  });
  return t;
}

const msg = (n) => `Message ${n} for stanley about the quarterly paper order and the invoice dates (msg-${n}a2b).`;

test('#980 with memory: the first send waits for the Return retry; every later one goes on its first press', async () => {
  const t = console_(WINDOWS_11_POLICY);
  const first = await t.send('pty-1', msg(1));
  assert.equal(first.outcome, 'submitted');
  assert.equal(first.presses, 2);
  assert.equal(first.provedBy, 'cr');
  assert.ok(first.ms >= PTY_SUBMIT_DELAY_MS + PTY_RETRY_AFTER_MS, String(first.ms));
  // The process learns at once; one send is not yet a host.
  assert.deepEqual(t.memoryLines().map((e) => [e.change, e.layer, e.from, e.to, e.ptyId]), [
    ['learned', 'process', 'csi-u', 'cr', 'pty-1']
  ]);
  const keysBefore = t.keysOf('pty-1').length;
  for (const n of [2, 3, 4]) {
    const later = await t.send('pty-1', msg(n));
    assert.equal(later.outcome, 'submitted');
    assert.equal(later.presses, 1);
    assert.equal(later.firstPressGate, 'ingested');
    assert.ok(later.ms < 1000, String(later.ms));
  }
  assert.deepEqual(t.keysOf('pty-1').slice(keysBefore), ['cr', 'cr', 'cr']);
  const line = t.sendLines().pop();
  assert.equal(line.key, 'cr');
  assert.equal(line.replaced, 'csi-u');
  assert.equal(line.keySource, 'process');
  assert.equal('retryKey' in line, false);
  // Each message arrived whole, once.
  assert.deepEqual(t.hooks.map((h) => h.text), [1, 2, 3, 4].map(msg));
});

test("once two terminals on the console showed the drop, the next one uses the host hint from its first message (a worker's seed)", async () => {
  const t = console_(WINDOWS_11_POLICY);
  await t.send('god', '/remote-control', { source: 'remote-control' });
  assert.deepEqual(t.memoryLines().map((e) => e.layer), ['process']);
  // The second terminal's first message still waits: one send was not enough for a host hint.
  const first = await t.send('worker-1', msg(1), { source: 'seed' });
  assert.equal(first.presses, 2);
  assert.deepEqual(t.memoryLines().map((e) => e.layer), ['process', 'process', 'host']);
  const seed = await t.send('worker-2', msg(2), { source: 'seed' });
  assert.equal(seed.outcome, 'submitted');
  assert.equal(seed.presses, 1);
  assert.deepEqual(t.keysOf('worker-2'), ['cr']);
  assert.equal(t.sendLines().pop().keySource, 'host');
  // It learns nothing more: the host hint was already right.
  assert.equal(t.memoryLines().length, 3);
});

test('a restart under the same id uses the host hint; a Claude upgrade misses it and learns again', async () => {
  const t = console_(WINDOWS_11_POLICY);
  await t.send('pty-1', msg(1));
  await t.send('pty-2', msg(4));
  t.restart('pty-1');
  await t.send('pty-1', msg(2));
  assert.equal(t.sendLines().pop().keySource, 'host');
  t.restart('pty-1');
  t.versionNow = [2, 1, 340];
  const upgraded = await t.send('pty-1', msg(3));
  assert.equal(upgraded.presses, 2);
  assert.deepEqual(t.keysOf('pty-1').slice(-2), ['csi-u', 'cr']);
  assert.equal('keySource' in t.sendLines().pop(), false);
});

test('a learned key is kept when every press of a send was refused: it never went out', async () => {
  const memory = new SubmitKeyMemory();
  const t = console_(WINDOWS_11_POLICY, { memory });
  await t.send('pty-1', msg(1));
  await t.send('pty-7', msg(7));
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
  const linesBefore = t.memoryLines().length;
  t.refusePresses = true;
  const refused = await t.send('pty-1', msg(2));
  assert.equal(refused.outcome, 'stuck');
  assert.equal(refused.presses, 0);
  assert.equal(t.sendLines().pop().keySource, 'process');
  // Nothing forgotten, on either layer, and no memory line for it.
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
  assert.equal(memory.replacementsFor({ ptyId: 'pty-2', pid: 9999 }, HOST).layer, 'host');
  assert.equal(t.memoryLines().length, linesBefore);
});

test('a learned key that ends stuck is forgotten, and the next send starts on CSI u again', async () => {
  const memory = new SubmitKeyMemory();
  // Learned on a console that drops CSI u (the same terminal and pid in both consoles below).
  const learning = console_(WINDOWS_11_POLICY, { memory });
  await learning.send('pty-1', msg(1));
  await learning.send('pty-2', msg(4));
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
  // Then the console drops the plain Return too.
  const failing = console_(WINDOWS_11_POLICY, { drops: [CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY], memory });
  const stuck = await failing.send('pty-1', msg(2));
  assert.equal(stuck.outcome, 'stuck');
  assert.equal(failing.sendLines().pop().keySource, 'process');
  assert.deepEqual(failing.memoryLines().map((e) => [e.change, e.layer, e.reason]), [
    ['cleared', 'process', 'learned-key-failed'],
    ['cleared', 'host', 'learned-key-failed']
  ]);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, null);
  // The text is still in the box (R7 holds it); a fresh terminal on that console starts on CSI u again.
  await failing.send('pty-3', msg(3));
  assert.deepEqual(failing.keysOf('pty-3').slice(0, 2), ['csi-u', 'cr']);
});

test('a learned Return that needed a second press after its gate timed out is forgotten, and the next send starts on CSI u again', async () => {
  const memory = new SubmitKeyMemory();
  const t = console_(WINDOWS_11_POLICY, { memory });
  await t.send('pty-1', msg(1));
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
  // Claude reads nothing for 5 s from the next send: its gate times out, and that Return lands in the text.
  t.frozenUntil = t.now() + 1000 + PTY_INGEST_WAIT_MS + 1000;
  const blind = await t.send('pty-1', msg(2));
  assert.equal(blind.outcome, 'submitted');
  assert.equal(blind.firstPressGate, 'timeout');
  assert.equal(blind.presses, 2);
  assert.deepEqual(t.memoryLines().slice(1).map((e) => [e.change, e.layer, e.reason]), [['cleared', 'process', 'learned-key-failed']]);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, null);
  const keysBefore = t.keysOf('pty-1').length;
  await t.send('pty-1', msg(3));
  assert.deepEqual(t.keysOf('pty-1').slice(keysBefore), ['csi-u', 'cr']);
});

test('a learned Return whose gate saw the text read is kept, however many presses its send took', async () => {
  const memory = new SubmitKeyMemory();
  const t = console_(WINDOWS_11_POLICY, { memory });
  await t.send('pty-1', msg(1));
  const linesBefore = t.memoryLines().length;
  // The first Return is lost after the gate saw the text read; the next one sends it.
  t.dropNextReturn = true;
  const slow = await t.send('pty-1', msg(2));
  assert.equal(slow.outcome, 'submitted');
  assert.equal(slow.firstPressGate, 'ingested');
  assert.equal(slow.presses, 2);
  assert.equal(t.memoryLines().length, linesBefore);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
});

test('a learned Return is kept when the screen cannot be read and the hook comes late: nothing shows the text was left', async () => {
  const memory = new SubmitKeyMemory();
  const t = console_(WINDOWS_11_POLICY, { memory });
  await t.send('pty-1', msg(1));
  const linesBefore = t.memoryLines().length;
  // The gate times out on the unread screen; the Return sends, and its hook comes after the next press.
  t.unreadable = true;
  t.hookDelayMs = PTY_RETRY_AFTER_MS + 2000;
  const late = await t.send('pty-1', msg(2));
  assert.equal(late.outcome, 'submitted');
  assert.equal(late.firstPressGate, 'timeout');
  assert.equal(late.presses, 2);
  assert.equal(t.memoryLines().length, linesBefore);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
  assert.deepEqual(t.hooks.map((h) => h.text), [msg(1), msg(2)]);
});

test('a press only pass on an unread screen whose CSI u meets a late hook of the earlier send: the host hint stays', async () => {
  // Copilot on #1012: the pass falls back to CSI u on the unread box, and the hook that comes is the earlier send's.
  const drops = [];
  const t = console_(WINDOWS_11_POLICY, { drops });
  await t.send('target', msg(1));
  drops.push(CLAUDE_SUBMIT_KEY);
  await t.send('pty-1', msg(2));
  await t.send('pty-2', msg(3));
  assert.deepEqual(t.memoryLines().map((e) => e.layer), ['process', 'process', 'host']);
  drops.length = 0;
  t.unreadable = true;
  t.hookDelayMs = 6000;
  const earlier = await t.send('target', '/model');
  assert.equal(earlier.outcome, 'unconfirmed');
  const hooksBefore = t.hooks.length;
  const pass = await t.send('target', '/model', { pressOnly: true });
  assert.equal(pass.outcome, 'submitted');
  assert.equal(pass.provedBy, 'csi-u');
  // No hook of its own: the earlier send's proved it. The memory heard nothing, and a new terminal keeps the hint.
  assert.equal(t.hooks.length, hooksBefore);
  assert.equal(t.memoryLines().length, 3);
  t.unreadable = false;
  t.hookDelayMs = 0;
  await t.send('pty-3', msg(4));
  assert.deepEqual(t.keysOf('pty-3'), ['cr']);
  assert.equal(t.sendLines().pop().keySource, 'host');
});

test('a press only pass that falls back to CSI u, then sends on a Return: nothing learned from it', async () => {
  const t = console_(WINDOWS_11_POLICY);
  // Its first send held by a person: the text sits in the box, no press written.
  t.refusePresses = true;
  await t.send('pty-1', msg(1));
  t.refusePresses = false;
  // Unread until the pass's first press is written; then the box shows our text at its end.
  Object.defineProperty(t, 'unreadable', { get: () => t.keysOf('pty-1').length === 0 });
  const pass = await t.send('pty-1', msg(1), { pressOnly: true });
  assert.equal(pass.outcome, 'submitted');
  assert.deepEqual(t.keysOf('pty-1'), ['csi-u', 'cr']);
  assert.deepEqual(t.memoryLines(), []);
  // The next send still starts on CSI u: no key was learned.
  const next = await t.send('pty-1', msg(2));
  assert.deepEqual(t.keysOf('pty-1').slice(2, 3), ['csi-u']);
  assert.equal('keySource' in t.sendLines().pop(), false);
  assert.equal(next.outcome, 'submitted');
});

test('a learned key that ends stuck in a press only pass is still forgotten', async () => {
  const memory = new SubmitKeyMemory();
  const learning = console_(WINDOWS_11_POLICY, { memory });
  await learning.send('pty-1', msg(1));
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, 'process');
  // The console now drops the plain Return too, and the text was left in the box.
  const failing = console_(WINDOWS_11_POLICY, { drops: [CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY], memory });
  failing.refusePresses = true;
  await failing.send('pty-1', msg(2));
  failing.refusePresses = false;
  const stuck = await failing.send('pty-1', msg(2), { pressOnly: true });
  assert.equal(stuck.outcome, 'stuck');
  assert.ok(stuck.presses > 0);
  assert.deepEqual(failing.memoryLines().map((e) => [e.change, e.layer, e.reason]), [['cleared', 'process', 'learned-key-failed']]);
  assert.equal(memory.replacementsFor({ ptyId: 'pty-1', pid: 4242 }, HOST).layer, null);
});

test('Windows 10 and on: a send whose first Return is lost touches no memory, and its result has no field the memory added', async () => {
  for (const policy of [WINDOWS_10_POLICY, ON_POLICY]) {
    // A store that throws on any use: a read or a write of it would show as a `failed` memory line.
    const t = console_(policy, { drops: [], memory: new SubmitKeyMemory(brokenStore(), brokenStore()) });
    t.dropNextReturn = true;
    const r = await t.send('pty-1', msg(1));
    assert.equal(r.outcome, 'submitted');
    assert.deepEqual(t.keysOf('pty-1'), ['cr', 'cr']);
    assert.equal('retryOnText' in r || 'againOnText' in r, false);
    assert.deepEqual(t.memoryLines(), []);
  }
});

test('a trial that cannot be settled: the send goes as without memory, and one failed line says so by kind', async () => {
  // The policy's learn flag throws when keyTrialFor reads it (and only there): the fault, not its text, is logged.
  const policy = { ...WINDOWS_11_POLICY };
  Object.defineProperty(policy, 'learn', {
    get: () => {
      if (new Error().stack.includes('keyTrialFor')) throw Object.assign(new Error('disk said no: C:\\secret\\path'), { code: 'EIO' });
      return true;
    }
  });
  const t = console_(policy);
  const r = await t.send('pty-1', msg(1));
  assert.equal(r.outcome, 'submitted');
  assert.deepEqual(t.keysOf('pty-1'), ['csi-u', 'cr']);
  assert.deepEqual(t.memoryLines().map((e) => [e.change, e.reason, e.error]), [['failed', 'trial', 'EIO']]);
  assert.ok(t.memoryLines().every((e) => !JSON.stringify(e).includes('secret')));
});

test('a console that takes CSI u: every send goes on its first CSI u, and the memory never says a word', async () => {
  const t = console_(WINDOWS_11_POLICY, { drops: [] });
  for (const n of [1, 2, 3, 4, 5]) {
    const r = await t.send('pty-1', msg(n));
    assert.equal(r.outcome, 'submitted');
    assert.equal(r.presses, 1);
    assert.equal(r.provedBy, 'csi-u');
  }
  assert.deepEqual(t.keysOf('pty-1'), ['csi-u', 'csi-u', 'csi-u', 'csi-u', 'csi-u']);
  assert.deepEqual(t.memoryLines(), []);
  assert.equal(t.sendLines().some((e) => 'keySource' in e), false);
});

test('a terminal that takes CSI u keeps it after another terminal on the console learned the Return', async () => {
  const memory = new SubmitKeyMemory();
  const taking = console_(WINDOWS_11_POLICY, { drops: [], memory });
  await taking.send('pty-2', msg(1));
  const dropping = console_(WINDOWS_11_POLICY, { memory });
  await dropping.send('pty-1', msg(2));
  await dropping.send('pty-3', msg(4));
  // Two terminals showed the drop: the console has a host hint, and a new terminal would use it.
  assert.equal(memory.replacementsFor({ ptyId: 'pty-5', pid: 9999 }, HOST).layer, 'host');
  await taking.send('pty-2', msg(3));
  assert.deepEqual(taking.keysOf('pty-2'), ['csi-u', 'csi-u']);
});

test('the literal [13u console: no Return on our text with [13u after it, the send stays stuck, and nothing is learned', async () => {
  const t = console_(WINDOWS_11_POLICY, { drops: [], literalCsiU: true });
  const first = await t.send('pty-1', msg(1));
  assert.equal(first.outcome, 'stuck');
  assert.equal(first.presses, 1);
  assert.deepEqual(t.keysOf('pty-1'), ['csi-u']);
  assert.deepEqual(t.hooks, []);
  assert.deepEqual(t.memoryLines(), []);
});

/** A memory whose every use is counted: where the policy does not learn, it is never touched. */
function watchedMemory() {
  const calls = [];
  const store = () => {
    const inner = new InMemorySubmitKeyStore();
    return new Proxy(inner, { get: (target, name) => (...args) => { calls.push(String(name)); return target[name](...args); } });
  };
  return { memory: new SubmitKeyMemory(store(), store()), calls };
}

for (const [label, policy] of [['macOS', MAC_POLICY], ['Linux', LINUX_POLICY], ['Windows 10', WINDOWS_10_POLICY], ['off', OFF_POLICY], ['on', ON_POLICY]]) {
  test(`${label}: the memory is never read or written, and the keys are the policy's`, async () => {
    const watched = watchedMemory();
    const withMemory = console_(policy, { memory: watched.memory });
    const without = console_(policy);
    for (const n of [1, 2, 3]) {
      await withMemory.send('pty-1', msg(n));
      await without.send('pty-1', msg(n));
    }
    assert.deepEqual(watched.calls, []);
    assert.deepEqual(withMemory.writes, without.writes);
    assert.deepEqual(withMemory.memoryLines(), []);
  });
}

test('a provider with no retry key (Gemini) never reaches the memory on the same Windows console', async () => {
  const watched = watchedMemory();
  const t = console_(WINDOWS_11_POLICY, { memory: watched.memory });
  await t.submitter.submit({ ptyId: 'pty-1', agentId: 'pty-1', provider: 'gemini', text: msg(1), source: 'queue', idle: true });
  assert.deepEqual(watched.calls, []);
});

test('forgetSubmitKeys: the next send starts on CSI u again, and one line says so', async () => {
  const t = console_(WINDOWS_11_POLICY);
  await t.send('pty-1', msg(1));
  assert.deepEqual(t.submitter.forgetSubmitKeys('setting-changed'), { ok: true });
  assert.deepEqual(t.memoryLines().pop(), { kind: 'submit-key-memory', change: 'cleared', layer: 'all', reason: 'setting-changed' });
  const again = await t.send('pty-1', msg(2));
  assert.equal(again.presses, 2);
  assert.deepEqual(t.keysOf('pty-1').slice(-2), ['csi-u', 'cr']);
});

test('a memory store that throws: sends go as without memory, the fault is logged once by kind, and forget still empties it', async () => {
  const memory = new SubmitKeyMemory(brokenStore(), brokenStore());
  const t = console_(WINDOWS_11_POLICY, { memory });
  for (const n of [1, 2]) {
    const r = await t.send('pty-1', msg(n));
    assert.equal(r.outcome, 'submitted');
    assert.equal(r.provedBy, 'cr');
  }
  const failed = t.memoryLines().filter((e) => e.change === 'failed');
  assert.deepEqual(failed.filter((e) => e.reason === 'read').map((e) => e.error), ['EPERM']);
  assert.ok(failed.every((e) => !JSON.stringify(e).includes('secret')));
  assert.deepEqual(t.submitter.forgetSubmitKeys('setting-changed'), { ok: false, error: 'EPERM' });
});

test('a fresh PtySubmitter (an app restart) has learned nothing', async () => {
  const t = console_(WINDOWS_11_POLICY);
  await t.send('pty-1', msg(1));
  const restarted = console_(WINDOWS_11_POLICY);
  const r = await restarted.send('pty-1', msg(2));
  assert.equal(r.presses, 2);
  assert.deepEqual(restarted.keysOf('pty-1'), ['csi-u', 'cr']);
});

// ---------------------------------------------------------------------------------------------------------------
// The submitKeyFallback setting: a change forgets the learned keys (index.ts registers this on config writes).

const { forgetOnSubmitKeySettingChange } = loadTs('src/shared/submitKeyMemory.ts');

test('a change of submitKeyFallback forgets the learned keys; a save of anything else does not', () => {
  let forgets = 0;
  const saved = forgetOnSubmitKeySettingChange(undefined, () => { forgets += 1; });
  saved(undefined);
  assert.equal(forgets, 0);
  saved('off');
  assert.equal(forgets, 1);
  saved('off');
  assert.equal(forgets, 1);
  // A reset writes the default back: the field is gone again.
  saved(undefined);
  assert.equal(forgets, 2);
});

test('a damaged submitKeyFallback value is compared by its content, so each save of it does not forget again', () => {
  let forgets = 0;
  const saved = forgetOnSubmitKeySettingChange({ mode: 'on' }, () => { forgets += 1; });
  saved({ mode: 'on' });
  saved(['on']);
  saved(['on']);
  assert.equal(forgets, 1);
  const cyclic = {}; cyclic.self = cyclic;
  saved(cyclic);
  saved(cyclic);
  assert.equal(forgets, 2);
});

test('a forget that throws never fails the save: its fault goes to `failed`, by kind only', () => {
  const faults = [];
  const saved = forgetOnSubmitKeySettingChange('auto', () => { throw new TypeError('memory gone: C:\\secret'); }, (error) => faults.push(error));
  assert.doesNotThrow(() => saved('off'));
  assert.deepEqual(faults, ['TypeError']);
  // With no `failed`, still never thrown.
  assert.doesNotThrow(() => forgetOnSubmitKeySettingChange('auto', () => { throw new Error('x'); })('off'));
});

test('a memory whose record throws: the send stands, and one failed line says so by kind', async () => {
  class ThrowingMemory extends SubmitKeyMemory {
    record() { throw new RangeError('broken: C:\\secret'); }
  }
  const t = console_(WINDOWS_11_POLICY, { memory: new ThrowingMemory() });
  const r = await t.send('pty-1', msg(1));
  assert.equal(r.outcome, 'submitted');
  assert.deepEqual(t.memoryLines().map((e) => [e.change, e.layer, e.reason, e.error]), [['failed', 'all', 'record', 'RangeError']]);
  assert.ok(t.memoryLines().every((e) => !JSON.stringify(e).includes('secret')));
});

test('through a PtySubmitter: changing the setting forgets, and the next send starts on CSI u again', async () => {
  const t = console_(WINDOWS_11_POLICY);
  const saved = forgetOnSubmitKeySettingChange(undefined, () => t.submitter.forgetSubmitKeys('setting-changed'));
  await t.send('pty-1', msg(1));
  saved(undefined);
  assert.equal((await t.send('pty-1', msg(2))).presses, 1);
  saved('auto');
  assert.equal(t.memoryLines().pop().reason, 'setting-changed');
  const again = await t.send('pty-1', msg(3));
  assert.equal(again.presses, 2);
  assert.deepEqual(t.keysOf('pty-1').slice(-2), ['csi-u', 'cr']);
});
