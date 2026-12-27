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

const { PtySubmitter, HOOKLESS_EARLIER_MS, HOOKLESS_UNREAD_MS, TerminalProbes } = loadTs('src/main/ptySubmit.ts');
const { HookProofRecord } = loadTs('src/main/hookProof.ts');
const { inputBoxText, qwenBoxShowsHint } = loadTs('src/shared/providerAutomation.ts');

const RULE = '\u2500'.repeat(80);
/** A screen with its input box drawn between two rules, holding `text`. */
const boxWith = (text) => ['some transcript', RULE, text ? `> ${text}` : '>', RULE, '  status'];

function rig(provider) {
  // lines null with reply 'answer': a tab never opened (the renderer answers, the screen cannot be read).
  // `then` changes the screen after that many more probes (a resize that settles, a probe that times out).
  const screen = { lines: null, reply: 'answer', safe: true, opened: false, then: null };
  const hold = { input: false };
  let t = 1_000_000;
  let pid = 42;
  const now = () => t;
  const proof = new HookProofRecord(now);
  const logs = [];
  const writes = [];
  const writeAt = [];
  const sub = new PtySubmitter({
    write: (_id, data) => { writes.push(data); writeAt.push(t); return { ok: true }; },
    info: () => ({ pid, cols: 100, rows: 30, hasOutput: true, startedAt: 0 }),
    probe: async () => {
      if (screen.then && --screen.then.after <= 0) { const { screen: next, run } = screen.then; screen.then = null; Object.assign(screen, next); run?.(); }
      return screen.reply === 'timeout' ? null : { lines: screen.lines, safe: screen.safe, pooled: true, opened: screen.opened };
    },
    inputHeld: () => hold.input,
    proof,
    claudeVersion: async () => null,
    log: (e) => logs.push(e),
    now,
    sleep: async (ms) => { t += ms; }
  });
  const send = (text, extra = {}) => sub.submit({ ptyId: 'p1', agentId: 'a1', provider, source: 'queue', text, ...extra });
  const typed = (from, text) => writes.slice(from).some((w) => w.includes(text));
  /** When `text` was first typed: the earlier send's typedAt, which the time limit counts from. */
  const typedAt = (text) => writeAt[writes.findIndex((w) => w.includes(text))];
  /** Move the clock to `ms` after `text` was typed; never backwards. */
  const at = (text, ms) => { const to = typedAt(text) + ms; assert.ok(t <= to, `the clock is already ${t - to} ms past the target`); t = to; };
  /** One queue pass past the settle window after another: the first look starts the count, `text` goes on the second. */
  const passes = async (text, extra) => { const first = await send(text, extra); assert.equal(first.outcome, 'held'); t += HOOKLESS_UNREAD_MS; return send(text, extra); };
  const released = () => logs.find((e) => e.earlier === true && e.reason === 'hookless-released');
  return { sub, proof, logs, writes, now, send, passes, typed, typedAt, at, released, screen, hold, advance: (ms) => { t += ms; }, respawn: () => { pid += 1; } };
}

for (const provider of ['qwen', 'crush', 'pi', 'custom', 'kimi', 'cursor', 'copilot']) {
  test(`${provider}: an unconfirmed send still holds the next one before the time limit`, async () => {
    const r = rig(provider);
    const first = await r.send('first message for the agent');
    assert.equal(first.outcome, 'unconfirmed');
    // Measured from when the first send was typed, not from when its proof wait ended (Copilot, PR #982, 3).
    r.at('first message for the agent', HOOKLESS_EARLIER_MS - 1);
    const second = await r.send('second message');
    assert.equal(second.outcome, 'held');
    assert.equal(second.behind, true);
    assert.ok(!r.released());
  });

  test(`${provider}: past the time limit the earlier send is let go, logged stuck, and the next one is typed`, async () => {
    const r = rig(provider);
    await r.send('first message for the agent');
    r.at('first message for the agent', HOOKLESS_EARLIER_MS);
    const before = r.writes.length;
    const second = await r.passes('second message');
    assert.notEqual(second.outcome, 'held');
    assert.ok(r.typed(before, 'second message'), 'the second message was typed');
    const released = r.released();
    assert.ok(released, 'the release is logged');
    assert.equal(released.outcome, 'stuck');
    // The first look was at the limit, so it goes once the screen has stayed unreadable for the settle window.
    assert.equal(released.ms, HOOKLESS_EARLIER_MS + HOOKLESS_UNREAD_MS);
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
    const second = await r.passes('second message', extra);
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
  const second = await r.passes('second message');
  assert.equal(second.outcome, 'held');
  assert.equal(second.behind, true);
});

test('qwen: a crossed out earlier send keeps waiting for the person', async () => {
  const r = rig('qwen');
  const first = await r.send('first message for the agent', { ref: 'm1' });
  assert.equal(first.outcome, 'unconfirmed');
  r.sub.withdraw('m1');
  r.advance(HOOKLESS_EARLIER_MS * 10);
  const second = await r.passes('second message');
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
  const second = await r.passes('second message');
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

// Copilot, PR #982 review (1): one unreadable read is not a screen nobody can read. A terminal whose grid is not known
// yet reads null too while the earlier text is still in its box.
test('qwen: past the limit, one pass that finds the screen readable starts the count again', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  const before = r.writes.length;
  assert.equal((await r.send('second message')).outcome, 'held');
  // Drawn for one pass, with a draft in the box; then unreadable again.
  r.screen.lines = boxWith('a draft the person is still writing');
  r.advance(HOOKLESS_UNREAD_MS - 1);
  assert.equal((await r.send('second message')).outcome, 'held');
  r.screen.lines = null;
  r.advance(1);
  assert.equal((await r.send('second message')).outcome, 'held');
  assert.ok(!r.released(), 'ten seconds since the first look, but not unreadable throughout');
  assert.equal(r.writes.length, before);
  r.advance(HOOKLESS_UNREAD_MS);
  assert.notEqual((await r.send('second message')).outcome, 'held');
  assert.ok(r.released());
});

test('qwen: past the limit, a probe that times out starts the count again', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  assert.equal((await r.send('second message')).outcome, 'held');
  r.screen.reply = 'timeout';
  r.advance(HOOKLESS_UNREAD_MS);
  assert.equal((await r.send('second message')).outcome, 'held');
  r.screen.reply = 'answer';
  assert.equal((await r.send('second message')).outcome, 'held');
  assert.ok(!r.released());
});

// Copilot, PR #982 review (2): the release respects the person's hold on input and their draft, as the Enter does.
for (const [what, set] of [
  ['the person\'s hold on input', (r, on) => { r.hold.input = on; }],
  ['a terminal not safe to type into (the person\'s draft)', (r, on) => { r.screen.safe = !on; }]
]) {
  test(`qwen: past the limit, ${what} keeps the earlier send, and the count starts after it`, async () => {
    const r = rig('qwen');
    await r.send('first message for the agent');
    r.advance(HOOKLESS_EARLIER_MS * 2);
    const before = r.writes.length;
    assert.equal((await r.send('second message')).outcome, 'held');
    set(r, true);
    r.advance(HOOKLESS_UNREAD_MS);
    assert.equal((await r.send('second message')).outcome, 'held');
    set(r, false);
    assert.equal((await r.send('second message')).outcome, 'held');
    assert.equal(r.writes.length, before, 'nothing written');
    assert.ok(!r.released(), 'not dropped or logged while held');
    r.advance(HOOKLESS_UNREAD_MS);
    assert.notEqual((await r.send('second message')).outcome, 'held');
    assert.ok(r.released());
  });
}

// Copilot follow-up on c8978a980 (1): the cross on the earlier send, pressed at any point before the next one is typed.
test('qwen: the earlier send crossed out during the settle wait keeps the hold', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent', { ref: 'm1' });
  r.advance(HOOKLESS_EARLIER_MS * 2);
  const before = r.writes.length;
  assert.equal((await r.send('second message')).outcome, 'held');
  r.advance(3_000);
  assert.equal(r.sub.withdraw('m1'), true);
  r.advance(HOOKLESS_UNREAD_MS);
  const second = await r.send('second message');
  assert.equal(second.outcome, 'held');
  assert.equal(second.behind, true);
  assert.equal(r.writes.length, before, 'never typed onto the crossed out text');
  assert.ok(!r.released());
  // Still there on later passes: its record was not dropped.
  assert.equal((await r.passes('second message')).outcome, 'held');
  assert.equal(r.writes.length, before);
});

test('qwen: the earlier send crossed out while a pass reads the screen keeps the hold, whichever read it lands in', async () => {
  // Every probe of the pass that would release, one at a time: before the release, and after it but before the typing.
  let landed = 0;
  for (let after = 1; after <= 6; after += 1) {
    const r = rig('qwen');
    await r.send('first message for the agent', { ref: 'm1' });
    r.advance(HOOKLESS_EARLIER_MS * 2);
    assert.equal((await r.send('second message')).outcome, 'held');
    r.advance(HOOKLESS_UNREAD_MS);
    const before = r.writes.length;
    let typedAlready = null;
    r.screen.then = { after, screen: {}, run: () => { typedAlready = r.typed(before, 'second message'); r.sub.withdraw('m1'); } };
    const second = await r.send('second message');
    // Null: the pass had fewer reads. True: the cross came after the typing, too late to stop it.
    if (typedAlready !== false) continue;
    landed += 1;
    assert.equal(second.outcome, 'held', `cross during read ${after}`);
    assert.equal(r.writes.length, before, `nothing typed, cross during read ${after}`);
    r.advance(HOOKLESS_UNREAD_MS);
    assert.equal((await r.passes('second message')).outcome, 'held', 'and it keeps waiting for the person');
    assert.equal(r.writes.length, before);
  }
  assert.ok(landed >= 2, `the cross landed before the typing in ${landed} reads`);
});

// Copilot follow-up on c8978a980 (2): the settle wait is counted across passes, never slept inside the chain.
test('qwen: a held pass takes no time, so another send to the terminal is not kept waiting', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  // The first pass past the limit, and one mid count.
  for (const wait of [0, HOOKLESS_UNREAD_MS / 2]) {
    r.advance(wait);
    const from = r.now();
    assert.equal((await r.send('second message')).outcome, 'held');
    assert.equal(r.now() - from, 0);
  }
});

// Copilot follow-up on c8978a980 (3): a terminal a person has opened may show its box while its grid differs.
test('qwen: an opened terminal that stays at another grid keeps the hold', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.screen.opened = true;
  r.advance(HOOKLESS_EARLIER_MS * 10);
  const before = r.writes.length;
  for (let i = 0; i < 3; i += 1) assert.equal((await r.passes('second message')).outcome, 'held');
  assert.equal(r.writes.length, before);
  assert.ok(!r.released());
});

test('qwen: a tab opened during the settle wait keeps the hold', async () => {
  const r = rig('qwen');
  await r.send('first message for the agent');
  r.advance(HOOKLESS_EARLIER_MS * 2);
  assert.equal((await r.send('second message')).outcome, 'held');
  r.screen.opened = true;
  r.advance(HOOKLESS_UNREAD_MS);
  assert.equal((await r.send('second message')).outcome, 'held');
  assert.ok(!r.released());
});

test('a probe reply that does not say whether the terminal was opened counts as opened', async () => {
  const probes = new TerminalProbes();
  const ask = async (value) => { let id; const p = probes.request((n) => { id = n; return true; }); probes.reply(id, value); return p; };
  assert.equal((await ask({ lines: null, safe: true, pooled: true })).opened, true);
  assert.equal((await ask({ lines: null, safe: true, pooled: true, opened: false })).opened, false);
});

// Qwen fills its empty input box with a grey hint; read as text it looked like a draft, and the hold never ended.
/** Qwen 0.32.0's screen as captured: `row` between its two rules, the lower one with the mode set in it. */
const qwenScreen = (...rows) => ['  transcript', '', `  ${'\u2500'.repeat(96)}`, ...rows, `  ${'\u2500'.repeat(60)} Auto mode (shift + tab to cycle) \u2500\u2500`, '  cwd'];
const HINT = '  >   Type your message or @path/to/file';

for (const [what, rows] of [
  ['the usual hint', [HINT]],
  ['the hint in YOLO mode', ['  *   Type your message or @path/to/file']],
  ['the hint wrapped in a narrow terminal', ['  >   Type your message or', '    @path/to/file']],
  ['the hint with a subscription', ['  >   Type your request, or /usage']],
  ['the hint in vim mode', ["  >   Press 'i' for INSERT mode and 'Esc' for NORMAL mode."]],
  ['the hint in German', ['  >   Nachricht eingeben oder @Pfad/zur/Datei']],
  ['the hint in Chinese', ['  >   \u8f93\u5165\u60a8\u7684\u6d88\u606f\u6216 @ \u6587\u4ef6\u8def\u5f84']],
  ['the hint in Arabic, with its direction mark', ['  >   \u0627\u0643\u062a\u0628 \u0637\u0644\u0628\u0643\u060c \u0623\u0648 \u200e/usage']]
]) {
  test(`qwen: ${what} is an empty box, and the next send goes at once`, async () => {
    const r = rig('qwen');
    assert.equal((await r.send('first message for the agent')).outcome, 'unconfirmed');
    r.screen.lines = qwenScreen(...rows);
    r.screen.opened = true;
    r.advance(1_000);
    const before = r.writes.length;
    assert.notEqual((await r.send('second message')).outcome, 'held');
    assert.ok(r.typed(before, 'second message'));
    assert.ok(!r.released(), 'by the empty box, not the time limit');
  });
}

for (const [what, rows] of [
  ['the hint\'s words typed by a person', ['  > Type your message or @path/to/file']],
  ['a draft that starts with the hint', [`${HINT} please`]],
  ['a draft on the row under the hint', [HINT, '    and more']],
  ['part of the hint', ['  >   Type your message']],
  ['the hint in shell mode', ['  !   Type your message or @path/to/file']],
  ['a hint this app does not know', ['  >   Ask me anything']]
]) {
  test(`qwen: ${what} still holds the next send`, async () => {
    const r = rig('qwen');
    await r.send('first message for the agent');
    r.screen.lines = qwenScreen(...rows);
    r.advance(HOOKLESS_EARLIER_MS * 2);
    const before = r.writes.length;
    assert.equal((await r.send('second message')).outcome, 'held');
    assert.equal(r.writes.length, before, 'nothing written');
  });
}

test('the hint of qwen in another CLI\'s box is a draft', async () => {
  const r = rig('crush');
  await r.send('first message for the agent');
  r.screen.lines = qwenScreen(HINT);
  r.advance(HOOKLESS_EARLIER_MS * 2);
  assert.equal((await r.send('second message')).outcome, 'held');
});

test('qwen: our own text in the box is not the hint', () => {
  assert.equal(qwenBoxShowsHint(inputBoxText(qwenScreen('  > first message for the agent'))), false);
  assert.equal(qwenBoxShowsHint(''), false);
  assert.equal(qwenBoxShowsHint('>'), false);
});
