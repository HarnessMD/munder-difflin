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

const RULE = '\u2500'.repeat(80);
/** A screen with its input box drawn between two rules, holding `text`. */
const boxWith = (text) => ['some transcript', RULE, text ? `> ${text}` : '>', RULE, '  status'];

function rig(provider) {
  // lines null with reply 'answer': a tab never opened (the renderer answers, the screen cannot be read).
  const screen = { lines: null, reply: 'answer' };
  let t = 1_000_000;
  let pid = 42;
  const now = () => t;
  const proof = new HookProofRecord(now);
  const logs = [];
  const writes = [];
  const sub = new PtySubmitter({
    write: (_id, data) => { writes.push(data); return { ok: true }; },
    info: () => ({ pid, cols: 100, rows: 30, hasOutput: true, startedAt: 0 }),
    probe: async () => (screen.reply === 'timeout' ? null : { lines: screen.lines, safe: true, pooled: true }),
    proof,
    claudeVersion: async () => null,
    log: (e) => logs.push(e),
    now,
    sleep: async (ms) => { t += ms; }
  });
  const send = (text, extra = {}) => sub.submit({ ptyId: 'p1', agentId: 'a1', provider, source: 'queue', text, ...extra });
  const typed = (from, text) => writes.slice(from).some((w) => w.includes(text));
  return { sub, proof, logs, writes, send, typed, screen, advance: (ms) => { t += ms; }, respawn: () => { pid += 1; } };
}

for (const provider of ['qwen', 'crush', 'pi', 'custom', 'kimi', 'cursor', 'copilot']) {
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

// Dwight, PR #982 review (F1): the release is only for a screen that cannot be read. A box that shows text, or a probe
// that timed out, still decides as before, so nothing is typed onto text in the box (#875, R7).
test('qwen: our text still in a readable box past the limit gets its one Enter, and nothing is typed onto it', async () => {
  const r = rig('qwen');
  const first = await r.send('first message for the agent');
  assert.equal(first.outcome, 'unconfirmed');
  // The person opens the tab later: the box still shows the first text.
  r.screen.lines = boxWith('first message for the agent');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  const before = r.writes.length;
  const second = await r.send('second message');
  assert.equal(second.outcome, 'held');
  assert.ok(!r.typed(before, 'second message'), 'never typed onto the first text');
  assert.ok(r.logs.some((e) => e.earlier === true && e.presses === 1), 'the first text got its one Enter');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  const after = r.writes.length;
  const third = await r.send('third message');
  assert.equal(third.outcome, 'held');
  assert.equal(r.writes.length, after, 'no second Enter and no typing');
  assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'));
});

test('qwen: a person\'s own draft in a readable box past the limit holds the next send', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.screen.lines = boxWith('a draft the person is still writing');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  const before = r.writes.length;
  const second = await r.send('second message');
  assert.equal(second.outcome, 'held');
  assert.equal(r.writes.length, before, 'nothing written over the draft');
  assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'));
});

test('qwen: a probe that timed out past the limit holds, as #889 does', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.screen.reply = 'timeout';
  r.advance(HOOKLESS_EARLIER_MS * 2);
  const before = r.writes.length;
  const second = await r.send('second message');
  assert.equal(second.outcome, 'held');
  assert.ok(!r.typed(before, 'second message'));
  assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'));
});

test('qwen: a readable empty box lets the next send go at once, as before', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.screen.lines = boxWith('');
  r.advance(1_000);
  const before = r.writes.length;
  const second = await r.send('second message');
  assert.notEqual(second.outcome, 'held');
  assert.ok(r.typed(before, 'second message'));
  assert.ok(!r.logs.some((e) => e.reason === 'hookless-released'));
});
