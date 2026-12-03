'use strict';
// A CLI with no prompt hook (qwen and crush through the proxy bridge, Pi, a
// custom command) never reports that a send left its input box. One send that
// ended unconfirmed on a screen that cannot be read held every later send,
// "held behind the unsent one", for good. Past HOOKLESS_EARLIER_MS the earlier
// send is now let go and logged stuck; a CLI that reports its prompts keeps
// the hold as before (#875).

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { PtySubmitter, HOOKLESS_EARLIER_MS } = loadTs('src/main/ptySubmit.ts');
const { HookProofRecord } = loadTs('src/main/hookProof.ts');

function rig(provider) {
  let t = 1_000_000;
  let pid = 42;
  const now = () => t;
  const proof = new HookProofRecord(now);
  const logs = [];
  const writes = [];
  const sub = new PtySubmitter({
    write: (_id, data) => { writes.push(data); return { ok: true }; },
    info: () => ({ pid, cols: 100, rows: 30, hasOutput: true, startedAt: 0 }),
    // A tab never opened: the renderer answers, but this terminal's screen cannot be read.
    probe: async () => ({ lines: null, safe: true, pooled: true }),
    proof,
    claudeVersion: async () => null,
    log: (e) => logs.push(e),
    now,
    sleep: async (ms) => { t += ms; }
  });
  const send = (text, extra = {}) => sub.submit({ ptyId: 'p1', agentId: 'a1', provider, source: 'queue', text, ...extra });
  const typed = (from, text) => writes.slice(from).some((w) => w.includes(text));
  return { sub, proof, logs, writes, send, typed, advance: (ms) => { t += ms; }, respawn: () => { pid += 1; } };
}

for (const provider of ['qwen', 'crush', 'pi', 'custom']) {
  test(`${provider}: an unconfirmed send still holds the next one before the time limit`, async () => {
    const r = rig(provider);
    const first = await r.send('first message for the agent');
    assert.equal(first.outcome, 'unconfirmed');
    r.advance(HOOKLESS_EARLIER_MS / 2);
    const second = await r.send('second message');
    assert.equal(second.outcome, 'held');
    assert.equal(second.behind, true);
  });

  test(`${provider}: past the time limit the earlier send is let go, logged stuck, and the next one is typed`, async () => {
    const r = rig(provider);
    await r.send('first message for the agent');
    r.advance(HOOKLESS_EARLIER_MS);
    const before = r.writes.length;
    const second = await r.send('second message');
    assert.notEqual(second.outcome, 'held');
    assert.ok(r.typed(before, 'second message'), 'the second message was typed');
    const released = r.logs.find((e) => e.earlier === true && e.reason === 'hookless-released');
    assert.ok(released, 'the release is logged');
    assert.equal(released.outcome, 'stuck');
    assert.ok(!JSON.stringify(released).includes('first message'), 'never the text in the log');
  });
}

for (const provider of ['claude', 'antigravity', 'codex', 'gemini', 'grok', 'opencode']) {
  test(`${provider}: a CLI that reports its prompts keeps the hold past the time limit`, async () => {
    const r = rig(provider);
    // A Claude queue send needs a box it can read; a nudge readies on its settled SessionStart instead.
    const extra = provider === 'claude' ? { source: 'nudge' } : {};
    if (provider === 'claude') { r.proof.note('a1', 'SessionStart'); r.advance(1_000); }
    const first = await r.send('first message for the agent', extra);
    assert.equal(first.outcome, 'unconfirmed');
    r.advance(HOOKLESS_EARLIER_MS * 10);
    const before = r.writes.length;
    const second = await r.send('second message', extra);
    assert.equal(second.outcome, 'held');
    assert.ok(!r.typed(before, 'second message'));
    assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'));
  });
}

test('qwen: a prompt taken from this process (the bridge reported one) keeps the old hold', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.proof.note('a1', 'UserPromptSubmit', 'some other prompt');
  r.advance(HOOKLESS_EARLIER_MS * 10);
  const second = await r.send('second message');
  assert.equal(second.outcome, 'held');
  assert.equal(second.behind, true);
});

test('qwen: a crossed out earlier send keeps waiting for the person', async () => {
  const r = rig('qwen');
  const first = await r.send('first message for the agent', { ref: 'm1' });
  assert.equal(first.outcome, 'unconfirmed');
  r.sub.withdraw('m1');
  r.advance(HOOKLESS_EARLIER_MS * 10);
  const second = await r.send('second message');
  assert.equal(second.outcome, 'held');
  assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'));
});

test('qwen: a new process lets the earlier send go at once, as before', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.respawn();
  const before = r.writes.length;
  const second = await r.send('second message');
  assert.notEqual(second.outcome, 'held');
  assert.ok(r.typed(before, 'second message'));
  assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'), 'released by the new process, not the time limit');
});
