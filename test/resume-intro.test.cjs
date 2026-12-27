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
  hive.markIntroduced(meta.id);
  hive.recordSession(meta.id, 's1');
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
test('only the current, introduced session in this Codex home gets a short prompt', async t => {
  const { home, hive, meta } = fixture(t);
  const injection = await hive.ensureAgent(meta);
  const { full, short } = injection.intro;
  const myHome = injection.env.CODEX_HOME;
  const userPrompt = 'You are "Worker" and this is a user prompt.\r\nKeep every line.';
  const inactive = { active: () => false, bin: () => '', env: () => ({}) };
  let argv;
  let find = () => myHome;
  const spawn = createSpawnAgent({
    claudeHookTransport: () => undefined, ensureClaudePermissionsAccepted() {}, modelForRole: () => undefined,
    hive, memory: inactive, knowledge: inactive, readConfig: () => ({}),
    launchEnvReady() {}, nextRestoreSlowSeq: () => 0, isPackaged: () => true,
    skillsResourceDir: () => undefined, syncKeepAwake() {}, enableCodexRemoteForSpawn() {},
    integrations: { listSecretRefs: () => [] }, brokerGrants: { grant: () => ({}) },
    loginWatcher: { track() {} }, workerWake: { noteSpawn() {} },
    ptyOwners: new Map(), ptyToAgent: new Map(), agentRuns: new Map(),
    pendingCliSetup: new Map(), pendingCliMissing: new Map(),
    worktreePaths: new Map(), worktreeFinalizing: new Map(),
    findCodexHomeForSession: sid => find(sid),
    ptyManager: { spawn(opts) { argv = opts.args; return { ok: true }; } }
  });
  async function launch(expected, sid, extra = {}) {
    const res = await spawn({ id: 'pty', command: 'codex', noAutoInstall: true, cwd: home,
      hive: meta, args: [userPrompt, full], resume: !!sid, ...extra }, null);
    assert.equal(res.ok, true);
    if (sid) assert.deepEqual(argv.slice(0, 2), ['resume', sid]);
    assert.ok(argv.includes(userPrompt));
    assert.equal(argv.filter(a => a === full).length, expected === full ? 2 : 1);
    assert.equal(argv.at(-1), expected);
  }
  await launch(full);
  hive.recordSession(meta.id, 's1');
  await launch(short, 's1');
  hive.forgetIntroduced(meta.id); // serialized registry from a build without provenance
  assert.equal(Object.hasOwn(hive.registry().agents[meta.id], 'introSession'), false);
  await launch(full, 's1');
  await launch(short, 's1');
  await launch(full, 's1', { resumeSessionId: 's1' });
  find = () => join(home, 'other', '.codex');
  await launch(full, 's1');
  hive.recordSession(meta.id, 's2');
  find = sid => sid === 's1' ? myHome : null;
  await launch(full, 's1'); // history fallback still matches the old marker
  find = () => myHome;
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
  assert.deepEqual(argv, [...flag.args, '--resume', 'g1']);
  hive.forgetIntroduced(grok.id);
  await spawn({ id: 'pty3', command: 'grok', noAutoInstall: true, cwd: home, hive: grok, resume: true }, null);
  assert.equal(hive.introducedSession(grok.id), undefined);

  const claude = { ...meta, id: 'claude-worker', provider: 'claude' };
  const args = ['--resume', 'c1', userPrompt];
  await spawn({ id: 'pty4', command: 'claude', noAutoInstall: true, cwd: home, hive: claude, args }, null);
  assert.deepEqual(argv.slice(0, args.length), args);
  assert.ok(argv[argv.indexOf('--append-system-prompt') + 1].includes('HIVE PROTOCOL'));
});
