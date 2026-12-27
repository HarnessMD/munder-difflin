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
async function spawnFixture(t) {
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
    skillsResourceDir: () => undefined, syncKeepAwake() {}, enableCodexRemoteForSpawn() {},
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
