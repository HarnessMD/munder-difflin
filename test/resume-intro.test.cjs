'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { mkdtempSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { removeHive } = require('./hive-cleanup.cjs');
const loadTs = require('./load-ts.cjs');
const { resumeArgs, RESUME_NOTE, RESUME_INTRO_TRUSTED } = loadTs('src/shared/resumeIntro.ts');
const { HiveManager } = loadTs('src/main/hive.ts');
const { HookServer } = loadTs('src/core/hookServer.ts');
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');

for (const form of ['flag', 'subcommand']) {
  test(form + ' preserves argument order and replaces only the injected slot', () => {
    const flag = form === 'flag' ? '--resume' : 'resume';
    const wrap = args => form === 'flag' ? [...args, flag, 'sid'] : [flag, 'sid', ...args];
    for (const newline of ['\n', '\r\n']) {
      const full = ['You are "Someone"', 'workspace', 'protocol'].join(newline);
      const base = [full, '--add-dir', 'a b', '-i'];
      const args = Object.freeze([...base, full]);
      const options = { args, form, flag, sid: 'sid', introAt: base.length, short: 'short', shorten: true };
      assert.deepEqual(resumeArgs(options), wrap([...base, 'short']));
      assert.deepEqual(resumeArgs({ ...options, shorten: false }), wrap(args));
      assert.deepEqual(resumeArgs({ ...options, introAt: -1 }), wrap(args));
    }
  });
}

function fixture(t) {
  const home = mkdtempSync(join(tmpdir(), 'resume-intro-'));
  // Codex links session data under the user's home. Keep those links inside the fixture.
  for (const key of ['HOME', 'USERPROFILE', 'GROK_HOME']) {
    const original = process.env[key];
    process.env[key] = join(home, 'user');
    t.after(() => {
      if (original === undefined) delete process.env[key];
      else process.env[key] = original;
    });
  }
  assert.equal(require('node:os').homedir(), join(home, 'user'));
  const hive = new HiveManager(() => home);
  t.after(() => removeHive(home, hive));
  hive.ensureHive();
  return { home, hive, meta: { id: 'worker', name: 'Worker', provider: 'codex', cwd: home } };
}

test('the hive supplies both prompts and persists only the first fresh session', async t => {
  const { home, hive, meta } = fixture(t);
  const { args, intro } = await hive.ensureAgent(meta);
  assert.equal(args.at(-1), intro.full);
  assert.equal(intro.short, [...intro.full.split('\n').slice(0, 2), RESUME_NOTE].join('\n'));
  assert.ok(intro.short.includes(join(home, 'hive', 'PROTOCOL.md')));
  assert.ok(intro.full.includes('HIVE PROTOCOL'));
  const crlf = intro.full.replace(/\r?\n/g, '\r\n');
  assert.deepEqual(resumeArgs({ args: [crlf], introAt: 0, short: intro.short, shorten: true,
    form: 'subcommand', flag: 'resume', sid: 's1' }), ['resume', 's1', intro.short]);
  const claude = await hive.ensureAgent({ ...meta, id: 'other', provider: 'claude' });
  assert.equal(claude.intro, undefined);
  assert.ok(claude.args[claude.args.indexOf('--append-system-prompt') + 1].includes('HIVE PROTOCOL'));
  const bare = await hive.ensureAgent({ ...meta, id: 'bare', provider: 'kimi' });
  assert.equal(bare.intro, undefined);
  hive.recordSession(meta.id, 's1');
  assert.equal(hive.introducedSession(meta.id), undefined);
  hive.markIntroduced(meta.id, 's1');
  hive.recordSession(meta.id, 's2');
  assert.equal(new HiveManager(() => home).introducedSession(meta.id), 's1');
  hive.markIntroduced(meta.id, 's2');
  assert.equal(hive.introducedSession(meta.id), 's2');
  hive.forgetIntroduced(meta.id);
  assert.equal(hive.introducedSession(meta.id), undefined);
  for (const id of ['__proto__', 'missing']) {
    hive.markIntroduced(id, 'sid');
    assert.equal(hive.introducedSession(id), undefined);
    hive.forgetIntroduced(id);
  }
  assert.deepEqual([...RESUME_INTRO_TRUSTED], ['codex']);
});

// A resumed turn must end by itself: an earlier note ("wait for hive mail")
// made a live model call a sleep tool for hours. Wording only; gating is tested below.
test('the resume note ends the turn and the short prompt stays small', async t => {
  assert.ok(RESUME_NOTE.includes('end your turn'));
  assert.ok(RESUME_NOTE.includes('do not call any tool'));
  assert.ok(RESUME_NOTE.includes('Do not sleep, wait or poll'));
  assert.ok(!/wait for hive mail/i.test(RESUME_NOTE));
  assert.ok(RESUME_NOTE.startsWith('The office app restarted and resumed this session.'));
  const { home, hive, meta } = fixture(t);
  const { args, intro } = await hive.ensureAgent(meta);
  assert.equal(args.at(-1), intro.full);
  assert.ok(!intro.full.includes(RESUME_NOTE));
  assert.ok(intro.short.endsWith('\n' + RESUME_NOTE));
  assert.equal(intro.short.split('\n').length, 3);
  assert.ok(intro.short.length < 800, 'short prompt ' + intro.short.length);
  assert.ok(intro.short.length * 5 < intro.full.length, 'short ' + intro.short.length + ' vs full ' + intro.full.length);
  assert.ok(home);
});

test('only clear and compaction hooks invalidate the intro', async () => {
  const calls = [];
  const hive = { appendLog() {}, isGod: () => false, forgetIntroduced: id => calls.push(id) };
  const server = new HookServer(hive, () => null, () => ({ notifications: false }));
  for (const [event, source, forget] of [
    ['PreCompact', undefined, true], ['PostCompact', undefined, true],
    ['SessionStart', 'clear', true], ['SessionStart', 'compact', true],
    ['SessionStart', 'startup', false], ['SessionStart', 'resume', false],
    ['UserPromptSubmit', undefined, false]
  ]) {
    await server.handle({ agent_id: 'worker', hook_event_name: event, source });
    assert.deepEqual(calls.splice(0), forget ? ['worker'] : [], event + ' ' + source);
  }
});

test('a halt still invalidates the intro on every clear and compaction boundary', async t => {
  const { hive, meta } = fixture(t);
  await hive.ensureAgent(meta);
  const server = new HookServer(hive, () => null, () => ({}), { shouldHalt: () => true });
  const remaining = [];
  for (const [event, source] of [
    ['PreCompact'], ['PostCompact'], ['SessionStart', 'clear'], ['SessionStart', 'compact']
  ]) {
    hive.markIntroduced(meta.id, 'shared');
    const result = await server.handle({
      agent_id: meta.id, session_id: 'shared', hook_event_name: event, source
    });
    assert.equal(result.continue, false);
    if (hive.introducedSession(meta.id)) remaining.push(source ?? event);
  }
  assert.deepEqual(remaining, []);
});

test('compaction of an adopted session invalidates its owner but leaves other sessions alone', async t => {
  const { hive, meta } = fixture(t);
  for (const id of ['owner', 'guest', 'other']) {
    await hive.ensureAgent({ ...meta, id });
    hive.markIntroduced(id, id === 'other' ? 'different' : 'shared');
  }
  const server = new HookServer(hive, () => null, () => ({}));
  await server.handle({ agent_id: 'guest', session_id: 'shared', hook_event_name: 'PreCompact' });
  assert.equal(hive.introducedSession('guest'), undefined);
  assert.equal(hive.introducedSession('owner'), undefined);
  assert.equal(hive.introducedSession('other'), 'different');
});

// Exercise the real injection, session walk and spawn path without starting a CLI.
async function spawnFixture(t, enableCodexRemoteForSpawn = async () => false) {
  const { home, hive, meta } = fixture(t);
  const injection = await hive.ensureAgent(meta);
  const { full, short } = injection.intro;
  const myHome = injection.env.CODEX_HOME;
  const userPrompt = 'You are "Worker" and this is a user prompt.\r\nKeep every line.';
  const inactive = { active: () => false, bin: () => '', env: () => ({}) };
  let argv, launchId;
  let outcome = { ok: true };
  let find = () => myHome;
  const spawn = createSpawnAgent({
    claudeHookTransport: () => undefined, ensureClaudePermissionsAccepted() {}, modelForRole: () => undefined,
    hive, memory: inactive, knowledge: inactive, readConfig: () => ({}),
    launchEnvReady() {}, nextRestoreSlowSeq: () => 0, isPackaged: () => true,
    skillsResourceDir: () => undefined, syncKeepAwake() {}, enableCodexRemoteForSpawn,
    integrations: { listSecretRefs: () => [] }, brokerGrants: { grant: () => ({}), release() {} },
    spawnFailReason: () => 'unknown',
    loginWatcher: { track() {} }, workerWake: { noteSpawn() {} },
    ptyOwners: new Map(), ptyToAgent: new Map(), agentRuns: new Map(),
    pendingCliSetup: new Map(), pendingCliMissing: new Map(),
    worktreePaths: new Map(), worktreeFinalizing: new Map(),
    findCodexHomeForSession: sid => find(sid),
    ptyManager: { spawn(opts) { argv = opts.args; launchId = opts.env.MD_INTRO_LAUNCH; return outcome; } }
  });
  const hooks = new HookServer(hive, () => null, () => ({ notifications: false }));
  const hook = (event, sid, prompt, launch = launchId, source) => hooks.handle({
    agent_id: meta.id, session_id: sid, hook_event_name: event, prompt, intro_launch: launch, source
  });
  async function start(resume = false, result = { ok: true }) {
    outcome = result;
    const res = await spawn({ id: 'pty', command: 'codex', noAutoInstall: true, cwd: home, hive: meta, resume }, null);
    assert.equal(res.ok, result.ok);
    return launchId;
  }
  return { home, hive, meta, full, short, myHome, userPrompt, spawn, hook, start,
    get argv() { return argv; }, set find(fn) { find = fn; } };
}

for (const scenario of ['resume crash', 'killed before first turn', 'fresh SessionStart', 'submit without Stop',
  'cmd.exe fallback', 'late unrelated hook', 'new launch', 'wrong session', 'truncated prompt',
  'failed spawn', 'late Stop after exit', 'clear during turn', 'wrong Stop', 'second prompt', 'usage sample',
  'fresh crash without hooks', 'missing launch id']) {
  test(scenario + ' cannot authorize a short resume', async t => {
    const f = await spawnFixture(t);
    const { hive, meta, hook, start, full } = f;
    const fresh = ['fresh SessionStart', 'late unrelated hook', 'new launch', 'usage sample', 'fresh crash without hooks'].includes(scenario);
    if (!fresh) hive.recordSession(meta.id, 's1');
    const launch = await start(!fresh, { ok: true, cmdFallback: scenario === 'cmd.exe fallback' });
    if (scenario === 'fresh crash without hooks') {
      hive.cancelPendingIntro(meta.id, 'pty');
      assert.equal(new HiveManager(() => f.home).introducedSession(meta.id), undefined);
      assert.equal(hive.lastSession(meta.id), undefined);
      return;
    }
    if (scenario === 'missing launch id') {
      hook('UserPromptSubmit', 's1', full, null);
      hook('Stop', 's1', undefined, null);
    }
    if (scenario === 'fresh SessionStart') hook('SessionStart', 's1');
    if (scenario === 'killed before first turn') hive.cancelPendingIntro(meta.id, 'pty');
    if (scenario === 'submit without Stop') hook('UserPromptSubmit', 's1', full);
    if (scenario === 'late unrelated hook') {
      hive.cancelPendingIntro(meta.id, 'pty');
      hook('SessionStart', 's1', undefined, 'unrelated');
    }
    if (scenario === 'usage sample') hive.recordSession(meta.id, 's1');
    if (scenario === 'new launch') await start();
    if (scenario === 'failed spawn') await start(true, { ok: false, error: 'failed' });
    if (['late Stop after exit', 'clear during turn', 'wrong Stop', 'second prompt', 'failed spawn'].includes(scenario)) {
      hook('UserPromptSubmit', 's1', full, launch);
      if (scenario === 'late Stop after exit') hive.cancelPendingIntro(meta.id, 'pty');
      if (scenario === 'clear during turn') hook('SessionStart', 's1', undefined, launch, 'clear');
      if (scenario === 'second prompt') hook('UserPromptSubmit', 's1', 'other', launch);
      hook('Stop', scenario === 'wrong Stop' ? 's2' : 's1', undefined, launch);
    }
    if (['new launch', 'wrong session', 'cmd.exe fallback', 'truncated prompt'].includes(scenario)) {
      const sid = scenario === 'wrong session' ? 'other' : 's1';
      hook('UserPromptSubmit', sid, scenario === 'truncated prompt' ? full.split('\n')[0] : full, launch);
      hook('Stop', sid, undefined, launch);
    }
    const persisted = new HiveManager(() => f.home).introducedSession(meta.id);
    await start(true);
    assert.deepEqual([persisted, f.argv.at(-1) === full], [undefined, true]);
  });
}

test('only the current, introduced session in this Codex home gets a short prompt', async t => {
  const f = await spawnFixture(t);
  const { home, hive, meta, full, short, myHome, userPrompt, spawn } = f;
  async function launch(expected, sid, extra = {}) {
    const res = await spawn({ id: 'pty', command: 'codex', noAutoInstall: true, cwd: home,
      hive: meta, args: [userPrompt, full], resume: !!sid, ...extra }, null);
    const { argv } = f;
    assert.equal(res.ok, true);
    if (sid) assert.deepEqual(argv.slice(0, 2), ['resume', sid]);
    assert.ok(argv.includes(userPrompt));
    assert.equal(argv.filter(a => a === full).length, expected === full ? 2 : 1);
    assert.equal(argv.at(-1), expected);
    const session = sid ?? 's1';
    f.hook('SessionStart', session, undefined, undefined, sid ? 'resume' : 'startup');
    f.hook('UserPromptSubmit', session, expected);
    f.hook('Stop', session);
  }
  await launch(full);
  assert.equal(new HiveManager(() => home).introducedSession(meta.id), 's1');
  await launch(short, 's1');
  hive.forgetIntroduced(meta.id); // serialized registry from a build without provenance
  const legacy = hive.registry();
  assert.equal(Object.hasOwn(legacy.agents[meta.id], 'confirmedIntroSession'), false);
  legacy.agents[meta.id].introSession = 's1'; // the prior build inferred this from spawn alone
  hive.atomicWriteJson(join(home, 'hive', 'registry.json'), legacy);
  await launch(full, 's1');
  await launch(short, 's1');
  await launch(full, 's1', { resumeSessionId: 's1' });
  f.find = () => join(home, 'other', '.codex');
  await launch(full, 's1');
  hive.recordSession(meta.id, 's2');
  f.find = sid => sid === 's1' ? myHome : null;
  await launch(full, 's1'); // history fallback still matches the old marker
  f.find = () => myHome;
  hive.recordSession(meta.id, 's2'); // returning from the history fallback changed the current ID
  await launch(full, 's2');
  await launch(short, 's2');
  const hooks = new HookServer(hive, () => null, () => ({ notifications: false }));
  await hooks.handle({ agent_id: meta.id, hook_event_name: 'PostCompact', session_id: 's2' });
  await launch(full, 's2');
  await launch(short, 's2');
  await hooks.handle({ agent_id: meta.id, hook_event_name: 'SessionStart', source: 'clear', session_id: 's2' });
  await launch(full, 's2');
  await launch(short, 's2');

  const grok = { ...meta, id: 'grok-worker', provider: 'grok' };
  const flag = await hive.ensureAgent(grok);
  hive.recordSession(grok.id, 'g1');
  hive.markIntroduced(grok.id, 'g1');
  await spawn({ id: 'pty2', command: 'grok', noAutoInstall: true, cwd: home, hive: grok, resume: true }, null);
  assert.deepEqual(f.argv, [...flag.args, '--resume', 'g1']);
  hive.forgetIntroduced(grok.id);
  await spawn({ id: 'pty3', command: 'grok', noAutoInstall: true, cwd: home, hive: grok, resume: true }, null);
  assert.equal(hive.introducedSession(grok.id), undefined);

  const claude = { ...meta, id: 'claude-worker', provider: 'claude' };
  const args = ['--resume', 'c1', userPrompt];
  await spawn({ id: 'pty4', command: 'claude', noAutoInstall: true, cwd: home, hive: claude, args }, null);
  assert.deepEqual(f.argv.slice(0, args.length), args);
  assert.ok(f.argv[f.argv.indexOf('--append-system-prompt') + 1].includes('HIVE PROTOCOL'));
});


test('the full launch ID reaches daemon setup before the terminal starts', async t => {
  let daemon;
  const f = await spawnFixture(t, async opts => { daemon = opts.env.MD_INTRO_LAUNCH; return true; });
  const terminal = await f.start();
  assert.ok(terminal);
  assert.equal(daemon, terminal);
});

test('dropping a stale daemon launch ID also disarms confirmation', async t => {
  const f = await spawnFixture(t, async opts => { delete opts.env.MD_INTRO_LAUNCH; return false; });
  assert.equal(await f.start(), undefined);
  assert.equal(f.hive.pendingIntro.has(f.meta.id), false);
});

for (const event of ['SessionStart', 'UserPromptSubmit']) {
  test(event + ' on a second thread cannot cancel the submitted intro', async t => {
    const f = await spawnFixture(t);
    await f.start();
    f.hook('SessionStart', 'mine');
    f.hook('UserPromptSubmit', 'mine', f.full);
    f.hook(event, 'other', 'unrelated');
    assert.equal(f.hive.introducedSession(f.meta.id), undefined);
    f.hook('Stop', 'mine');
    assert.equal(f.hive.introducedSession(f.meta.id), 'mine');
  });
}

for (const change of ['one character', 'CRLF', 'trailing newline', 'wrong launch', 'other session']) {
  test(change + ' cannot confirm the pending intro', async t => {
    const f = await spawnFixture(t);
    const launch = await f.start();
    f.hook('SessionStart', 'mine');
    const prompt = change === 'one character' ? 'X' + f.full.slice(1)
      : change === 'CRLF' ? f.full.replaceAll('\n', '\r\n')
      : change === 'trailing newline' ? f.full + '\n' : f.full;
    f.hook('UserPromptSubmit', change === 'other session' ? 'other' : 'mine', prompt,
      change === 'wrong launch' ? launch + '-old' : launch);
    f.hook('Stop', 'mine');
    assert.equal(f.hive.introducedSession(f.meta.id), undefined);
  });
}

// Use the production daemon command builder and a real temporary home alias.
// Only the Codex process and its OS observations are simulated.
async function daemonFixture(t) {
  const fs = require('node:fs');
  const { CodexDaemons, DAEMON_PID_FILE, UPDATER_PID_FILE } = loadTs('src/main/codexDaemons.ts');
  const { codexRemoteAliasPath, CODEX_REMOTE_SOCKET_RELATIVE, isCodexResumeArgs } = loadTs('src/shared/codexRemote.ts');
  const calls = [];
  let alias, socket, pidFile, updaterFile, running = false, pid = 100, updater = 0;
  const state = { idle: true, busy: false, stop: 'ok', enable: 'ok', calls, killed: [] };
  // lsof names the socket by another spelling of the same path (macOS: /private/tmp for /tmp).
  const lsofName = () => state.otherSpelling ? socket.replace(state.otherSpelling.real, state.otherSpelling.link) : socket;
  const daemons = new CodexDaemons({
    identities: async pids => {
      const live = new Map();
      if (running && pids.includes(pid)) live.set(pid, { command: 'codex', startedAt: 'start-' + pid });
      if (updater && pids.includes(updater)) live.set(updater, { command: 'codex', startedAt: 'start-' + updater });
      return live;
    },
    kill: p => { state.killed.push(p); if (p === updater) updater = 0; if (p === pid) running = false; },
    openFiles: async pid => state.unreadable ? '' :
      'p' + pid + '\nf5\ntunix\nn' + lsofName() + '\n' + (state.idle ? '' : 'f6\ntIPv4\nnconnected\n'),
    run: async (exe, args, env) => {
      assert.equal(exe, 'test-codex');
      assert.deepEqual(args.slice(0, 2), ['app-server', 'daemon']);
      assert.equal(env.CODEX_HOME, alias);
      assert.equal(env.AGENT_ID, 'worker');
      calls.push([args[2], env.MD_INTRO_LAUNCH]);
      if (args[2] === 'stop') {
        if (state.stop === 'failed') return { ok: false };
        if (state.stop === 'ok') {
          running = false;
          fs.renameSync(socket, socket + '.stopped');
          fs.renameSync(pidFile, pidFile + '.stopped');
        }
      } else if (args[2] === 'enable-remote-control') {
        if (state.enable === 'failed') return { ok: false, error: 'enable failed' };
      } else if (args[2] === 'start') {
        running = true;
        pid++;
        if (state.updater) {
          // Codex's pid-update-loop helper: `daemon stop` leaves it running.
          updater = 500 + pid;
          fs.mkdirSync(require('node:path').dirname(updaterFile), { recursive: true });
          fs.writeFileSync(updaterFile, JSON.stringify({ pid: updater, processStartTime: 'start-' + updater }));
        }
        fs.mkdirSync(require('node:path').dirname(socket), { recursive: true });
        fs.mkdirSync(require('node:path').dirname(pidFile), { recursive: true });
        fs.writeFileSync(socket, 'fake listener');
        fs.writeFileSync(pidFile, JSON.stringify({ pid, processStartTime: 'start-' + pid }));
      }
      return { ok: true };
    }
  });
  const f = await spawnFixture(t, async (opts, id) => {
    if (isCodexResumeArgs(opts.args)) return false;
    if (!alias) {
      alias = codexRemoteAliasPath(opts.env.CODEX_HOME, id, f.home);
      fs.symlinkSync(opts.env.CODEX_HOME, alias, 'dir');
      socket = join(alias, CODEX_REMOTE_SOCKET_RELATIVE);
      pidFile = join(alias, DAEMON_PID_FILE);
      updaterFile = join(alias, UPDATER_PID_FILE);
    }
    if (state.stranger) fs.writeFileSync(pidFile, JSON.stringify({ pid: 999, processStartTime: 'other' }));
    return daemons.startForSpawn(opts, id, alias, 'test-codex', () => state.busy);
  });
  return { f, state, daemons, alive: () => ({ daemon: running, updater: !!updater }) };
}

test('remote hooks confirm only the full intro delivered via the daemon environment', async t => {
  const { f, state } = await daemonFixture(t);
  const id = await f.start();
  assert.ok(id);
  assert.deepEqual(state.calls, [['start', id], ['enable-remote-control', id]]);
  assert.equal(f.argv[0], '--remote');
  const daemonId = state.calls[0][1];
  for (const event of ['SessionStart', 'UserPromptSubmit', 'Stop']) f.hook(event, 'mine', f.full, daemonId);
  assert.equal(f.hive.introducedSession(f.meta.id), 'mine');
  assert.equal(await f.start(true), undefined);
  assert.equal(f.argv.at(-1), f.short);
  assert.equal(f.hive.pendingIntro.has(f.meta.id), false);
  f.hive.forgetIntroduced(f.meta.id);
  const localId = await f.start(true);
  assert.ok(localId && localId !== daemonId);
  assert.equal(f.argv.at(-1), f.full);
  assert.equal(state.calls.length, 2);
  f.hook('UserPromptSubmit', 'mine', f.full, localId);
  f.hook('Stop', 'mine', undefined, localId);
  assert.equal(f.hive.introducedSession(f.meta.id), 'mine');
});

test('an owned idle daemon stops before a new start with a different launch ID', async t => {
  const { f, state } = await daemonFixture(t);
  const first = await f.start();
  const next = await f.start();
  assert.ok(next && first !== next);
  assert.deepEqual(state.calls.slice(2), [['stop', first], ['start', next], ['enable-remote-control', next]]);
});

for (const reason of ['active remote', 'unknown activity', 'another terminal', 'changed owner', 'failed', 'still running']) {
  test('daemon fallback keeps full intro for ' + reason, async t => {
    const { f, state } = await daemonFixture(t);
    const stale = await f.start();
    state.idle = reason !== 'active remote';
    state.unreadable = reason === 'unknown activity';
    state.busy = reason === 'another terminal';
    state.stranger = reason === 'changed owner';
    state.stop = reason;
    assert.equal(await f.start(), undefined);
    assert.equal(f.hive.pendingIntro.has(f.meta.id), false);
    assert.deepEqual(state.calls.slice(2), ['failed', 'still running'].includes(reason) ? [['stop', stale]] : []);
    f.hook('UserPromptSubmit', 'mine', f.full, stale);
    f.hook('Stop', 'mine', undefined, stale);
    assert.equal(f.hive.introducedSession(f.meta.id), undefined);
    await f.start(true);
    assert.equal(f.argv.at(-1), f.full);
  });
}

test('refresh: a daemon stop that leaves Codex\'s updater running still refreshes, and the old updater is ended', async t => {
  const { f, state, daemons, alive } = await daemonFixture(t);
  state.updater = true;
  const first = await f.start();
  const oldUpdater = 500 + 101;
  const next = await f.start();
  assert.ok(next && first !== next);
  assert.deepEqual(state.calls.slice(2), [['stop', first], ['start', next], ['enable-remote-control', next]]);
  assert.deepEqual(state.killed, [oldUpdater]);
  assert.ok(daemons.has(f.meta.id));
  assert.deepEqual(alive(), { daemon: true, updater: true });
});

test('refresh: a stop that cannot be confirmed keeps the daemon tracked for shutdown', async t => {
  const { f, state, daemons, alive } = await daemonFixture(t);
  await f.start();
  state.stop = 'still running';
  assert.equal(await f.start(), undefined);
  assert.equal(f.hive.pendingIntro.has(f.meta.id), false);
  assert.ok(daemons.has(f.meta.id), 'the ref must survive an unconfirmed stop');
  await daemons.stopAll(1_000);
  assert.equal(alive().daemon, false);
});

test('enable-remote-control failure stops the daemon it just started and keeps the full intro', async t => {
  const { f, state, daemons, alive } = await daemonFixture(t);
  state.updater = true;
  state.enable = 'failed';
  assert.equal(await f.start(), undefined);
  assert.equal(f.hive.pendingIntro.has(f.meta.id), false);
  assert.deepEqual(state.calls.map(c => c[0]), ['start', 'enable-remote-control', 'stop']);
  assert.deepEqual(alive(), { daemon: false, updater: false });
  assert.equal(daemons.has(f.meta.id), false);
  state.enable = 'ok';
  const id = await f.start();
  assert.ok(id, 'a later start is not blocked by the earlier failure');
});

test('refresh: the lsof socket path is compared after resolving symlinks', async t => {
  const fs = require('node:fs');
  const { f, state } = await daemonFixture(t);
  const first = await f.start();
  const link = f.home + '-link';
  fs.symlinkSync(f.home, link, 'dir');
  t.after(() => { try { fs.unlinkSync(link); } catch {} });
  state.otherSpelling = { real: f.home, link };
  const next = await f.start();
  assert.ok(next && first !== next);
  assert.deepEqual(state.calls.slice(2), [['stop', first], ['start', next], ['enable-remote-control', next]]);
});
