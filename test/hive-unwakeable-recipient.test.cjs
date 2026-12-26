'use strict';
// Mail to an agent that mail cannot wake is filed, and its sender is told.
// The app wakes an agent asleep on the floor. It refuses to wake one that is
// archived, stopped, held or off the floor, so the sender has to hear about it
// (#1112). setDemandWake is always called here, as the app does.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');
const demand = loadTs('src/shared/localDemand.ts');
const { PERSON_ENDS, RESPAWNING } = loadTs('src/shared/worktreeFate.ts');
const { offerSignInAfterExit } = loadTs('src/shared/cliSetup.ts');
const { freshAfterFailedResume, freshOrSignIn, resumeRefusal, withoutResume } = loadTs('src/shared/resumeRetry.ts');
const { QUICK_EXITS_TO_HOLD } = loadTs('src/shared/agentLive.ts');
const INDEX = fs.readFileSync(path.resolve(__dirname, '..', 'src/main/index.ts'), 'utf8');

const card = (extra = {}) => ({ id: 'jim', ...extra });
const rosterWith = (...cards) => ({ agents: [{ id: 'god' }, { id: 'pam' }, ...cards], restorable: [], archived: [] });
const ON_FLOOR = rosterWith(card());
const OFF_FLOOR = rosterWith();

/** A hive wired the way the app wires it: mail wakes, and terminals are known.
 *  Jim's row is an hour old unless `fresh`, past the grace for a start under way. */
async function office(t, { prepare = () => {}, roster = ON_FLOOR, jim = {}, terminal = false, fresh = false, block } = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-unwakeable-'));
  t.after(() => removeHive(home));
  const hive = new HiveManager(() => home);
  await hive.ensureAgent({ id: 'god', name: 'Michael', provider: 'claude', cwd: home, isGod: true });
  await hive.ensureAgent({ id: 'pam', name: 'Pam', provider: 'claude', cwd: home });
  await hive.ensureAgent({ id: 'jim', name: 'Jim', provider: 'claude', cwd: home, ...jim });
  const args = (id) => [id, hive.registry().agents[id], roster, 'god'];
  const woken = [];
  hive.setDemandWake(
    (id) => { if (demand.localDemandAllowed(...args(id))) woken.push(id); },
    block ?? ((id) => demand.localDemandBlock(...args(id)))
  );
  hive.setTerminalUp((id) => id !== 'jim' || terminal);
  prepare(hive);
  if (!fresh) {
    const file = path.join(home, 'hive', 'registry.json');
    const reg = JSON.parse(fs.readFileSync(file, 'utf8'));
    reg.agents.jim.lastSeen = Date.now() - 60 * 60_000;
    fs.writeFileSync(file, JSON.stringify(reg));
  }
  return { hive, woken };
}

const ask = (hive, { from = 'god', to = 'jim', act = 'request' } = {}) => hive.send({ to, act, subject: 'fix login', body: 'go' }, from);
const notices = (hive, id = 'god') => hive.inbox(id).filter((m) => m.from === 'system');
const entries = (hive, kind) => hive.logTail(500).filter((e) => e.kind === kind);
const asleep = (hive) => hive.setSleeping('jim', true);

// ── the sender is told ──────────────────────────────────────────────────────

const UNWAKEABLE = [
  { name: 'archived', reason: 'archived', roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true),
    subject: '[no one is there to answer — "jim" is archived] fix login', body: /jim is archived and the app delivers nothing to it/ },
  { name: 'stopped', reason: 'stopped', prepare: (hive) => hive.setStopped('jim', true),
    subject: '[no one is there to answer — "jim" is stopped] fix login', body: /jim is stopped and the app delivers nothing to it/ },
  { name: 'stopped by the breaker', reason: 'restore-hold', prepare: (hive) => hive.setStopped('jim', true, 'guardrail'),
    subject: '[no one is there to answer: "jim" was stopped and is held back] fix login', body: /until a person starts it again/ },
  // The next launch marks every agent asleep, which clears `stopped` and keeps the hold.
  { name: 'still held back after the app restarted', reason: 'restore-hold', prepare: (hive) => { hive.setStopped('jim', true, 'guardrail'); asleep(hive); },
    subject: '[no one is there to answer: "jim" was stopped and is held back] fix login', body: /until a person starts it again/ },
  { name: 'asleep and on hold', reason: 'on-hold', prepare: (hive) => { asleep(hive); hive.setAgentHold('jim', true); },
    subject: '[no one is there to answer: "jim" is on hold with the human] fix login', body: /until the human ends the hold/ },
  // The app was closed and opened again within the grace for a start under way.
  { name: 'asleep and on hold, seen a moment ago', reason: 'on-hold', fresh: true, prepare: (hive) => { asleep(hive); hive.setAgentHold('jim', true); },
    subject: '[no one is there to answer: "jim" is on hold with the human] fix login', body: /until the human ends the hold/ },
  { name: 'never started', reason: 'never-started', roster: rosterWith(card({ neverStarted: true })), prepare: asleep,
    subject: '[no one is there to answer: "jim" has not been started yet] fix login', body: /until a person starts it/ },
  { name: 'off the floor', reason: 'off-floor', roster: OFF_FLOOR, prepare: asleep,
    subject: '[no one is there to answer: "jim" is not on the floor] fix login', body: /until a person brings it back/ },
  // RosterStore.read answers null for a file that is missing or cut off.
  { name: 'asleep while the roster cannot be read', reason: 'roster-unreadable', roster: null, prepare: asleep,
    subject: '[no one is there to answer: "jim" cannot be woken while the floor list is unreadable] fix login', body: /until the app can read that list again/ }
];

for (const testCase of UNWAKEABLE) {
  test(`a request to an agent that is ${testCase.name} is filed, and its sender is told at once`, async (t) => {
    const { hive, woken } = await office(t, testCase);
    const sent = ask(hive);

    assert.deepEqual(hive.inbox('jim').map((m) => m.id), [sent.id], 'the mail is filed, so jim reads it if it comes back');
    assert.deepEqual(woken, ['god'], 'jim is not woken; the notice wakes the sender');
    const told = notices(hive);
    assert.equal(told.length, 1, 'the sender hears about it once');
    assert.equal(told[0].act, 'inform');
    assert.equal(told[0].in_reply_to, sent.id, 'threaded on the original message');
    assert.equal(told[0].requires_reply, false, 'a notice never asks for an answer (no ping-pong)');
    assert.equal(told[0].subject, testCase.subject);
    assert.match(told[0].body, testCase.body);
    assert.match(told[0].body, /route it to an agent on the live roster or hire one/);

    const [logged] = entries(hive, 'archived-recipient');
    assert.equal(logged?.block, testCase.reason, 'the log says why jim was not woken');
    const [routed] = entries(hive, 'message').filter((e) => e.id === sent.id);
    assert.deepEqual(routed.delivered, ['jim'], 'the message log still reports the delivery that happened');
  });
}

test('an archived agent on a hookless engine is filed too, not handed to a terminal that is gone', async (t) => {
  const { hive } = await office(t, { jim: { provider: 'custom' }, roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true) });
  ask(hive);
  assert.equal(hive.inbox('jim').length, 1);
  assert.equal(notices(hive).length, 1);
});

test('the notice goes to the agent that wrote, not to the orchestrator', async (t) => {
  const { hive } = await office(t, { roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true) });
  ask(hive, { from: 'pam' });
  assert.equal(notices(hive, 'pam').length, 1);
  assert.equal(notices(hive).length, 0);
});

// A voice archive only sets the flag: the terminal keeps running, and the app
// stops delivering to it. "No live terminal" would be false there.
test('an archived agent whose terminal is still up: the sender is told, without claiming the terminal is gone', async (t) => {
  const { hive } = await office(t, { terminal: true, roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true) });
  ask(hive);
  const [told] = notices(hive);
  assert.ok(told, 'the sender hears about it');
  assert.doesNotMatch(told.body, /no live terminal/);
});

// ── the sender is not told ──────────────────────────────────────────────────

test('an agent asleep on the floor is woken, and nobody is told anything', async (t) => {
  const { hive, woken } = await office(t, { prepare: asleep });
  ask(hive);
  assert.deepEqual(woken, ['jim']);
  assert.equal(notices(hive).length, 0);
  assert.equal(entries(hive, 'archived-recipient').length, 0);
});

const QUIET = [
  { name: 'a running agent', terminal: true },
  { name: 'a running agent on hold', terminal: true, prepare: (hive) => hive.setAgentHold('jim', true) },
  { name: 'an agent just hired, its card not saved yet', roster: OFF_FLOOR, fresh: true },
  { name: 'an archived agent, for mail that expects no answer', roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true), mail: { act: 'inform' } },
  { name: 'an archived agent, for mail from the app itself', roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true), mail: { from: 'system' } }
];

for (const testCase of QUIET) {
  test(`mail is filed and no notice is sent for ${testCase.name}`, async (t) => {
    const { hive } = await office(t, testCase);
    ask(hive, testCase.mail);
    assert.equal(hive.inbox('jim').length, 1);
    assert.equal(notices(hive).length, 0);
  });
}

test('when the reason cannot be worked out, mail is delivered as before and the failure is logged', async (t) => {
  const printed = t.mock.method(console, 'error', () => {});
  const { hive, woken } = await office(t, { prepare: asleep, block: () => { throw new Error('unreadable'); } });
  ask(hive);
  assert.equal(hive.inbox('jim').length, 1);
  assert.deepEqual(woken, ['jim']);
  assert.equal(notices(hive).length, 0);
  assert.deepEqual(entries(hive, 'wake-block-failed').map((e) => [e.agentId, e.error]), [['jim', 'unreadable']]);
  assert.equal(printed.mock.callCount(), 1);
});

// ── broadcasts ──────────────────────────────────────────────────────────────

test('a broadcast request gets no notice per agent off the floor; the log still says why', async (t) => {
  const { hive } = await office(t, { roster: OFF_FLOOR, prepare: asleep });
  ask(hive, { to: 'broadcast' });
  assert.equal(hive.inbox('jim').length, 1);
  assert.equal(notices(hive).length, 0);
  assert.equal(entries(hive, 'archived-recipient')[0]?.block, 'off-floor');
});

test('a broadcast request to a temp with no session still tells its sender', async (t) => {
  const { hive } = await office(t, { jim: { role: 'temp' } });
  ask(hive, { to: 'broadcast' });
  assert.deepEqual(notices(hive).map((m) => m.subject), ['[no one is there to answer: "jim" has no session] fix login']);
});

// ── an agent that is restarting ─────────────────────────────────────────────

// A restart, and the revive after the computer slept, stop an agent and start it
// again a moment later. Mail to it waits in the outbox meanwhile.
const outbox = (hive, from = 'god') => path.join(hive.root(), 'agents', from, 'outbox');
const write = (hive, file, msg) => fs.writeFileSync(path.join(outbox(hive), file), typeof msg === 'string' ? msg : JSON.stringify(msg));
const waiting = (hive) => fs.readdirSync(outbox(hive)).filter((f) => f.endsWith('.json'));
const request = (to = 'jim') => ({ to, act: 'request', subject: 'fix login', body: 'go' });
const restarting = (hive) => { hive.setStopped('jim', true); hive.expectBack('jim'); };

test('mail to an agent that is restarting waits, and arrives without a notice once it is back', async (t) => {
  const { hive } = await office(t, { terminal: true });
  restarting(hive);
  write(hive, 'to-jim.json', request());

  assert.equal(hive.routeOnce(), 0);
  assert.deepEqual(waiting(hive), ['to-jim.json'], 'the mail stays in the sender\'s outbox');
  assert.equal(hive.inbox('jim').length, 0);
  assert.equal(notices(hive).length, 0);

  await hive.ensureAgent({ id: 'jim', name: 'Jim', provider: 'claude', cwd: path.dirname(hive.root()) });
  assert.equal(hive.routeOnce(), 1);
  assert.deepEqual(waiting(hive), []);
  assert.equal(hive.inbox('jim').length, 1);
  assert.equal(notices(hive).length, 0, 'nobody is told jim is stopped');
});

test('an agent that does not come back in time: its mail is filed and the sender is told', async (t) => {
  const { hive } = await office(t);
  let elapsed = 0;
  t.mock.method(performance, 'now', () => elapsed);
  restarting(hive);
  write(hive, 'to-jim.json', request());
  // The wait does not depend on the system clock, which may be corrected meanwhile.
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() - 12 * 60 * 60_000 });
  elapsed = 14_000;
  assert.equal(hive.routeOnce(), 0, 'still on its way');
  elapsed = 16_000;
  assert.equal(hive.routeOnce(), 1);
  assert.equal(hive.inbox('jim').length, 1);
  assert.deepEqual(notices(hive).map((m) => m.subject), ['[no one is there to answer — "jim" is stopped] fix login']);
});

test('an agent that crashes after its restart, or is archived during it, is not waited for', async (t) => {
  for (const end of [(hive) => hive.setStopped('jim', true), (hive) => hive.setArchived('jim', true)]) {
    const { hive } = await office(t);
    restarting(hive);
    end(hive);
    write(hive, 'to-jim.json', request());
    assert.equal(hive.routeOnce(), 1);
    assert.equal(notices(hive).length, 1, 'the sender is told at once');
  }
});

test('a sender that is itself restarting finds the notice when it is back', async (t) => {
  const { hive } = await office(t, { roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true) });
  hive.setStopped('pam', true);
  hive.expectBack('pam');
  ask(hive, { from: 'pam' });
  assert.equal(notices(hive, 'pam').length, 1);
});

test('a sender that was stopped for good gets no notice', async (t) => {
  const { hive } = await office(t, { roster: OFF_FLOOR, prepare: (hive) => hive.setArchived('jim', true) });
  hive.setStopped('pam', true);
  ask(hive, { from: 'pam' });
  assert.equal(notices(hive, 'pam').length, 0);
});

test('mail to everyone else goes out while one agent is restarting', async (t) => {
  const { hive } = await office(t);
  restarting(hive);
  write(hive, 'to-jim.json', request('jim'));
  write(hive, 'to-pam.json', request('pam'));
  write(hive, 'to-everyone.json', { ...request('broadcast'), act: 'inform' });
  assert.equal(hive.routeOnce(), 2);
  assert.deepEqual(waiting(hive), ['to-jim.json']);
  assert.equal(hive.inbox('pam').length, 2);
});

test('a waiting file that needed a repair is logged as repaired once', async (t) => {
  const { hive } = await office(t);
  restarting(hive);
  write(hive, 'to-jim.json', '{"to":"jim","act":"request","subject":"fix login","body":"one\ntwo"}');
  hive.routeOnce();
  hive.routeOnce();
  hive.setStopped('jim', false);
  assert.equal(hive.routeOnce(), 1);
  assert.equal(entries(hive, 'outbox-repair').length, 1);
  assert.equal(hive.inbox('jim')[0].body, 'one\ntwo');
});

/** The app's own code that ends Jim's terminal, cut out of index.ts and run on
 *  this hive. Everything it reaches is listed here: a name that is not listed,
 *  or an error the app would only log, fails the test. */
function appEndings(hive, { run } = {}) {
  const source = ts.createSourceFile('index.ts', INDEX, ts.ScriptTarget.Latest, true);
  const declared = (name) => source.statements.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === name).getText(source);
  const exitHandler = source.statements.map((n) => n.expression)
    .find((e) => e && ts.isCallExpression(e) && e.expression.getText(source) === 'ptyManager.setExitHandler').arguments[0].getText(source);
  const code = `${['teardownPty', 'mainWindowTerminals', 'stopMainWindowTerminals'].map(declared).join('\n')}\nconst onExit = ${exitHandler};`;
  const js = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

  const problems = [];
  const seen = { started: [], panel: [], killed: [] };
  const forgets = { forget() {}, release() {}, stop() {} };
  const nothing = () => {};
  const win = { isDestroyed: () => false, webContents: {} };
  const known = {
    hive, PERSON_ENDS, RESPAWNING, offerSignInAfterExit, freshAfterFailedResume, freshOrSignIn, resumeRefusal, withoutResume,
    console: { ...console, warn: nothing, error: (...parts) => problems.push(parts.map(String).join(' ')) },
    ptyToAgent: new Map([['pty-jim', 'jim']]), agentRuns: new Map(run ? [['pty-jim', run]] : []),
    liveWorkers: new Map(), worktreePaths: new Map(), plainCloneFolders: new Map(), ptyOwners: new Map(), endedAgents: new Map(),
    pendingCliSetup: new Map(), pendingInstallRelaunch: new Map(), allWindows: new Set([win]), floorContents: new Set(),
    loginWatcher: forgets, brokerGrants: forgets, codexDaemons: forgets, workerWake: forgets, wakeFiling: forgets, switchClear: forgets,
    codexSize: forgets, askedClear: forgets, askedCompact: forgets, clearHistory: forgets, breaker: forgets, telemetry: { forgetAgent() {} },
    engineUsage: forgets, codexUsage: forgets, agyUsage: forgets, qwenUsage: forgets, liveCount: forgets, ledgerGate: forgets,
    ptyManager: { list: () => [{ id: 'pty-jim' }], kill: (id) => seen.killed.push(id) },
    syncKeepAwake: nothing, keepDemandScreen: nothing, endCliSetup: nothing, endCodexHold: nothing, liveWebContents: () => null,
    installInfoForProvider: () => ({ label: 'Claude' }), loginCommandLine: () => '', providerPreset: () => ({}),
    sendCliSetup: (id, _owner, state) => seen.panel.push([id, state.phase]),
    spawnAgentCore: async (opts) => { seen.started.push(opts.hive.id); }
  };
  const scope = new Proxy(known, {
    has: (names, name) => name in names || !(name in globalThis),
    get: (names, name) => {
      if (name === Symbol.unscopables || name in names) return names[name];
      problems.push(`index.ts now uses ${String(name)}, which this test does not know`);
      throw new ReferenceError(String(name));
    }
  });
  const app = new Function('scope', `with (scope) { ${js}\nreturn { teardownPty, stopMainWindowTerminals, onExit }; }`)(scope);
  const checked = (fn) => (...args) => { fn(...args); assert.deepEqual(problems, []); };
  return { ...seen, teardown: checked(app.teardownPty), closeMainWindow: checked(() => app.stopMainWindowTerminals(win)), exit: checked(app.onExit) };
}

/** Jim is asked for something right after his terminal ended: does the mail wait? */
function askedAfter(hive, waits, subject) {
  assert.equal(hive.registry().agents.jim.stopped, true);
  write(hive, 'to-jim.json', request());
  assert.equal(hive.routeOnce(), waits ? 0 : 1);
  assert.deepEqual(notices(hive).map((m) => m.subject), waits ? [] : [subject ?? STOPPED]);
}
const STOPPED = '[no one is there to answer — "jim" is stopped] fix login';
const HELD = '[no one is there to answer: "jim" was stopped and is held back] fix login';

for (const [name, reason, waits, subject] of [
  ['a restart', 'restart', true],
  ['a revive after the computer slept', 'revive', true],
  ['an exit on its own', 'exit', false],
  ['the breaker', 'guardrail', false, HELD]
]) {
  test(`after ${name}, mail ${waits ? 'waits for the agent' : 'is filed and its sender told at once'}`, async (t) => {
    const { hive } = await office(t);
    appEndings(hive).teardown('pty-jim', reason);
    askedAfter(hive, waits, subject);
  });
}

// A closed main window and the sign-in panel both end the agent as a 'revive',
// so that it keeps its folder, but only a person starts it again.
test('after the main window closed, mail is filed and its sender told at once', async (t) => {
  const { hive } = await office(t);
  const app = appEndings(hive);
  app.closeMainWindow();
  assert.deepEqual(app.killed, ['pty-jim']);
  askedAfter(hive, false);
});

const aRun = (extra = {}) => ({ provider: 'claude', startedAt: Date.now() - 5_000, resumed: false, owner: null, opts: { command: 'claude', args: [], hive: { id: 'jim' } }, ...extra });

test('after an early crash that opens the sign-in panel, mail is filed and its sender told at once', async (t) => {
  const { hive } = await office(t);
  const app = appEndings(hive, { run: aRun() });
  app.exit('pty-jim', 1, { tail: '' });
  assert.deepEqual(app.panel, [['pty-jim', 'signin']]);
  assert.deepEqual(app.started, []);
  askedAfter(hive, false);
});

test('after a refused resume, which the app follows with a fresh start, mail waits for the agent', async (t) => {
  const { hive } = await office(t);
  const app = appEndings(hive, { run: aRun({ resumed: true }) });
  app.exit('pty-jim', 1, { tail: '' });
  assert.deepEqual(app.started, ['jim']);
  assert.deepEqual(app.panel, []);
  askedAfter(hive, true);
});

test('after a crash loop, the sender is told that the agent is held back', async (t) => {
  const { hive } = await office(t);
  for (let i = 0; i < QUICK_EXITS_TO_HOLD; i++) appEndings(hive, { run: aRun() }).exit('pty-jim', 0, { tail: '' });
  assert.equal(hive.registry().agents.jim.restoreHold, 'crash-loop');
  askedAfter(hive, false, HELD);
});

// ── one rule for waking and for telling ─────────────────────────────────────

test('localDemandBlock names the reason, and localDemandAllowed agrees with it', () => {
  const cases = [
    [undefined, ON_FLOOR, 'unknown'],
    [{ archived: true, stopped: true }, ON_FLOOR, 'archived'],
    [{ stopped: true }, ON_FLOOR, 'stopped'],
    [{ stopped: true, restoreHold: 'guardrail' }, ON_FLOOR, 'restore-hold'],
    [{ archived: true, restoreHold: 'guardrail' }, ON_FLOOR, 'archived'],
    [{ restoreHold: 'crash-loop' }, ON_FLOOR, 'restore-hold'],
    [{ onHold: true }, ON_FLOOR, 'on-hold'],
    [{ role: 'temp' }, ON_FLOOR, 'temp'],
    [{}, OFF_FLOOR, 'off-floor'],
    [{}, null, 'roster-unreadable'],
    [{ onHold: true }, null, 'on-hold'],
    [{}, rosterWith(card({ archived: true })), 'off-floor'],
    [{}, rosterWith(card({ retiredOn: '2026-12-01' })), 'off-floor'],
    [{}, rosterWith(null, 'jim', card({ neverStarted: true })), 'never-started'],
    [{}, rosterWith(card({ neverStarted: true }), card()), null],
    [{}, { agents: [], restorable: [card()] }, null],
    [{}, ON_FLOOR, null],
    [{ isAssistant: true }, OFF_FLOOR, null],
    [{ isGod: true }, null, null]
  ];
  for (const [agent, roster, expected] of cases) {
    const label = JSON.stringify([agent, roster]);
    assert.equal(demand.localDemandAllowed('jim', agent, roster, 'god'), expected === null, label);
    assert.equal(demand.localDemandBlock('jim', agent, roster, 'god'), expected, label);
  }
});

test('the app asks one function both to wake an agent and to tell its sender', () => {
  assert.match(INDEX, /function wakeDemand\(id: string\): void \{\s+if \(wakeBlock\(id\)\) return;/);
  assert.match(INDEX, /hive\.setDemandWake\(wakeDemand, wakeBlock\);/);
});
