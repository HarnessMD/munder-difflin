'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');
const { pathFitsArgv, writeHiveBrief } = loadTs('src/core/agentIdentity.ts');
const gitModule = loadTs('src/main/git.ts');

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

function tmpHome(t, name = 'md hive muse ') {
  const home = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), name)));
  t.after(() => removeHive(home));
  return home;
}
const agentDir = (home, id) => path.join(home, 'hive', 'agents', id);
/** A folder where the brief belongs: writing the file fails, everything before it works. */
const blockBrief = (home, id) => fs.mkdirSync(path.join(agentDir(home, id), 'hive-brief.md'), { recursive: true });
const unblockBrief = (home, id) => fs.rmdirSync(path.join(agentDir(home, id), 'hive-brief.md'));

function setup(home, { hive = new HiveManager(() => home), autoMode = true, isCommandAvailable = () => true, spawnResult = { ok: true } } = {}) {
  const started = [];
  const maps = {
    worktreePaths: new Map(), worktreeOrigins: new Map(), worktreeBases: new Map(),
    pendingInstallRelaunch: new Map(), pendingCliMissing: new Map()
  };
  const nothing = () => undefined;
  const spawnAgent = createSpawnAgent({
    ptyManager: {
      isCommandAvailable, commandPath: () => null, childEnv: (env) => env, runsThroughCmd: () => false,
      spawn: (opts) => { started.push(opts); return spawnResult; }
    },
    launchEnvReady: async () => {}, ptyOwners: new Map(), loginWatcher: { track: nothing },
    enableCodexRemoteForSpawn: async () => false, ptyToAgent: new Map(),
    sendCliMissing: nothing, pendingCliSetup: new Map(), agentRuns: new Map(),
    watchSignIn: nothing, endCliSetup: nothing, sendCliSetup: nothing, hive, workerWake: { noteSpawn: nothing },
    memory: { active: () => false, bin: nothing, env: () => ({}) },
    knowledge: { active: () => false, env: () => ({}) },
    nextRestoreSlowSeq: () => 0, isPackaged: () => false, ...maps, worktreeFinalizing: new Map(),
    brokerGrants: { grant: () => ({}), release: nothing }, BACKEND_KEY_ENV: {}, providerKeyRef: String,
    syncKeepAwake: nothing, breakerToast: nothing, skillsResourceDir: () => '', findCodexHomeForSession: () => null,
    spawnFailReason: () => 'other', claudeHookTransport: async () => undefined,
    readConfig: () => ({ harnessHome: home, autoMode }), ensureClaudePermissionsAccepted: nothing,
    modelForRole: nothing, integrations: { getSecret: nothing, listSecretRefs: () => [], listRecords: () => [] }
  });
  const start = (id, extra = {}) => spawnAgent({
    id: `pty-${id}`, command: 'muse', args: [], cwd: home, env: { XDG_CONFIG_HOME: path.join(home, 'no-settings'), XDG_DATA_HOME: path.join(home, 'no-settings') }, hive: { id, name: 'Pam', cwd: home }, ...extra
  }, null);
  return { hive, start, started, ...maps };
}

function tmpRepo(t) {
  const repo = tmpHome(t, 'md muse repo ');
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', 'commit', '-q', '--allow-empty', '-m', 'first');
  // Plain git makes the worktree, so the result does not depend on the installed git version.
  t.mock.method(gitModule, 'addWorktree', async (cwd, folder, base) => {
    try { git(cwd, 'worktree', 'add', '-q', '-b', `agent/${path.basename(folder)}`, folder, base); return { ok: true }; }
    catch (e) { return { ok: false, error: e.message }; }
  });
  return repo;
}

test('Muse gets one line that points at the full brief', async (t) => {
  const home = tmpHome(t);
  const { hive, start, started } = setup(home);
  assert.deepEqual(await start('pam').then((r) => r.ok), true);

  const { args } = started[0];
  assert.deepEqual(args.slice(0, 3), ['--yolo', '--disable-request-user-input', '-c']);
  assert.equal(args[4], '--');
  assert.equal(args.length, 6);
  const briefPath = path.join(agentDir(home, 'pam'), 'hive-brief.md');
  assert.ok(args[5].endsWith(briefPath), args[5]);
  assert.ok(!/[\r\n"]/.test(args[5]));
  const brief = fs.readFileSync(briefPath, 'utf8');
  assert.match(brief, /^You are "Pam" \(pam\),/);
  assert.match(brief, /HIVE PROTOCOL/);
  assert.equal(hive.registry().agents.pam.status, 'idle');
  assert.match(fs.readFileSync(path.join(agentDir(home, 'pam'), '.gitignore'), 'utf8'), /^hive-brief\.md$/m);
});

test('auto mode off adds no flag before the brief', async (t) => {
  const { start, started } = setup(tmpHome(t), { autoMode: false });
  await start('pam');
  assert.equal(started[0].args[0], '-c');
  assert.equal(started[0].args[2], '--');
});

const SESSION = '01a2bc1b-ea03-7e90-b5bb-d827a302ada4';
const OTHER_ENGINE_SESSION = '4bee2d68-1111-4222-8333-444455556666';
/** A session where Muse keeps it. */
const saveSession = (home, id) => fs.mkdirSync(path.join(home, 'no-settings', 'muse', 'sessions', '2026', '12', '28', id), { recursive: true });

test('a Muse restart resumes the recorded session without replaying the initial task', async (t) => {
  const home = tmpHome(t);
  const { start, started, hive } = setup(home);
  const args = ['--model', 'spark', '--', 'fix the tests'];
  const first = await start('pam', { args });
  assert.equal(first.resumeNotFound, undefined);
  const initial = started[0].args;
  const pointer = path.join(agentDir(home, 'pam'), 'hive-brief.md');
  assert.deepEqual(initial.slice(-2), ['--', `Before anything else, read this file in full and follow it: ${pointer} Then follow this request: fix the tests`]);
  assert.ok(initial.includes('--yolo'));
  saveSession(home, SESSION);
  hive.recordSession('pam', SESSION);
  for (const extra of [{}, { requireResume: true, resumeSessionId: SESSION }]) {
    const result = await start('pam', { args, resume: true, ...extra });
    assert.deepEqual([result.ok, result.resumed, result.resumeNotFound], [true, true, undefined]);
    assert.deepEqual(started.at(-1).args, [...initial.slice(0, -2), 'resume', SESSION]);
  }
});

test('a missing Muse session restores the prompt only when a fresh start is allowed', async (t) => {
  const { start, started, hive } = setup(tmpHome(t));
  const args = ['--', 'fix the tests'];
  await start('pam', { args });
  hive.recordSession('pam', SESSION);
  const required = await start('pam', { args, resume: true, requireResume: true, resumeSessionId: SESSION });
  assert.deepEqual([required.ok, required.resumeNotFound, started.length], [false, true, 1]);
  const fresh = await start('pam', { args, resume: true });
  assert.deepEqual([fresh.ok, fresh.resumed, fresh.resumeNotFound], [true, undefined, true]);
  assert.deepEqual(started[1].args, started[0].args);
});

test('Muse keeps the entire wrapper command before adding flags or the brief', async (t) => {
  const home = tmpHome(t);
  const { start, started, hive } = setup(home);
  const options = { provider: 'muse', command: 'mise' };
  const wrapper = ['exec', '--', 'env', 'A=1', 'muse'];
  for (const args of [wrapper, ['exec', '--', 'C:\\p\\muse-bin-1.5.5.exe']]) {
    await start('pam', { ...options, args });
    const pointer = path.join(agentDir(home, 'pam'), 'hive-brief.md');
    assert.deepEqual(started.at(-1).args, [...args, '--yolo', '--disable-request-user-input', '--',
      `Before anything else, read this file in full and follow it: ${pointer}`]);
  }
  const resumed = await start('pam', { ...options, args: [...wrapper, 'resume', '--last'] });
  assert.equal(resumed.resumed, true);
  assert.deepEqual(started.at(-1).args, [...wrapper, '--yolo', '--disable-request-user-input', 'resume', '--last']);

  const prompt = 'fix the tests';
  const brief = path.join(agentDir(home, 'jim'), 'hive-brief.md');
  saveSession(home, SESSION);
  for (const prefix of [['exec', '--', 'muse'], [...wrapper, '--model', 'spark']]) {
    const args = [...prefix, prompt];
    const flags = [...prefix, '--yolo', '--disable-request-user-input'];
    await start('jim', { ...options, args });
    assert.deepEqual(started.at(-1).args, [...flags, '--',
      `Before anything else, read this file in full and follow it: ${brief} Then follow this request: ${prompt}`]);
    hive.recordSession('jim', SESSION);
    const restart = await start('jim', { ...options, args, resume: true });
    assert.equal(restart.resumed, true);
    assert.deepEqual(started.at(-1).args, [...flags, 'resume', SESSION]);
  }
});

test('a positional Muse prompt behaves like an explicit prompt on start and restart', async (t) => {
  const home = tmpHome(t);
  const { start, started, hive } = setup(home);
  const flags = ['--model', 'spark', '--workspace', 'work folder'];
  const prompt = 'fix the tests';
  await start('pam', { args: [...flags, '--', prompt] });
  const args = [...flags, prompt];
  await start('pam', { args });
  assert.deepEqual(started[1].args, started[0].args);
  saveSession(home, SESSION);
  hive.recordSession('pam', SESSION);
  const result = await start('pam', { args, resume: true, requireResume: true });
  assert.equal(result.resumed, true);
  assert.deepEqual(started[2].args, [...started[0].args.slice(0, -2), 'resume', SESSION]);
});

test('a wrapper separator still allows Muse resume, but a literal prompt stays a prompt', async (t) => {
  const { start, started } = setup(tmpHome(t), { autoMode: false });
  const wrapper = ['exec', '--', 'muse'];
  const options = { provider: 'muse', command: 'mise' };
  const resumed = await start('pam', { ...options, args: [...wrapper, 'resume', '--last'] });
  assert.equal(resumed.resumed, true);
  assert.deepEqual(started.at(-1).args, [...wrapper, 'resume', '--last']);
  for (const command of [{ ...options, args: [...wrapper, '--', 'resume'] }, { args: ['--', 'muse'] }]) {
    const result = await start('jim', { ...command, resumeSessionId: SESSION });
    assert.equal(result.resumeNotFound, true);
    const actual = started.at(-1).args;
    assert.equal(actual.at(-2), '--');
    assert.ok(actual.at(-1).endsWith(command.args.at(-1)));
    assert.ok(actual.at(-1).includes('hive-brief.md'));
  }
});

test('Muse falls back to the command when an optional session id cannot be used', async (t) => {
  const home = tmpHome(t);
  const { start, started, hive } = setup(home);
  saveSession(home, SESSION);
  for (const [resumeSessionId, command] of [
    ['bad', ['resume', '--last']], [OTHER_ENGINE_SESSION, ['resume', 'My Session']],
    ['bad', ['resume', SESSION]], ['bad', ['resume']]
  ]) {
    const result = await start('pam', { args: command, resumeSessionId });
    assert.deepEqual([result.resumed, result.resumeNotFound], [true, undefined]);
    assert.ok(hive.takeDegraded().some(notice => notice.reason === 'muse-resume-fallback'));
    assert.deepEqual(started.at(-1).args.slice(-command.length), command);
    assert.ok(!started.at(-1).args.includes('--'));
  }
  hive.refuseSession('pam', SESSION);
  const refused = await start('pam', { args: ['resume', SESSION], resumeSessionId: 'bad' });
  assert.equal(refused.resumeNotFound, true);
  assert.ok(!started.at(-1).args.includes('resume'));
});

test('Muse gives the requested id priority and never substitutes another session for a required id', async (t) => {
  const home = tmpHome(t);
  const { start, started, hive } = setup(home);
  saveSession(home, SESSION);
  const args = ['resume', '--last'];
  await start('pam', { args, resumeSessionId: SESSION });
  assert.deepEqual(started.at(-1).args.slice(-2), ['resume', SESSION]);
  hive.recordSession('pam', SESSION);
  for (const resumeSessionId of ['bad', OTHER_ENGINE_SESSION]) {
    const result = await start('pam', { args, resume: true, resumeSessionId, requireResume: true });
    assert.deepEqual([result.ok, result.resumeNotFound], [false, true]);
  }
  assert.equal(started.length, 1);
});

test('only a hookless Muse resume outside the agent history warns about the missing brief', async (t) => {
  const home = tmpHome(t);
  const { start, hive } = setup(home);
  const ownHooks = ['-c', 'managed_hooks_path="own.json"'];
  const warnings = () => hive.takeDegraded().filter(notice => notice.reason === 'muse-resume-brief');
  saveSession(home, SESSION);
  await start('pam', { args: ['resume', '--last'] });
  assert.deepEqual(warnings(), []);
  await start('pam', { args: ownHooks });
  assert.deepEqual(warnings(), []);
  for (const options of [{ args: [...ownHooks, 'resume', '--last'] }, { args: ownHooks, resumeSessionId: SESSION }]) {
    const result = await start('pam', options);
    assert.equal(result.resumed, true);
    const notices = warnings();
    assert.equal(notices.length, 1);
    assert.ok(notices[0].message.includes(path.join(agentDir(home, 'pam'), 'hive-brief.md')));
  }
  hive.recordSession('pam', SESSION);
  await start('pam', { args: ownHooks, resume: true });
  assert.deepEqual(warnings(), []);
});

test('an incomplete Muse settings file keeps the hookless resume warning visible', async (t) => {
  const home = tmpHome(t);
  const { hive, start } = setup(home);
  const folder = path.join(home, 'no-settings', 'muse');
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'settings.json'), '{"managed_hooks_path":');
  assert.equal((await start('pam', { args: ['resume', 'My Session'] })).resumed, true);
  const notices = hive.takeDegraded();
  assert.match(notices.find(notice => notice.reason === 'muse-hooks').message, /not valid JSON/);
  assert.ok(notices.some(notice => notice.reason === 'muse-resume-brief'));
});

test('a failed Muse spawn does not announce a session or a missing brief', async (t) => {
  const { hive, start } = setup(tmpHome(t), { spawnResult: { ok: false, error: 'pty unavailable' } });
  const result = await start('pam', { args: ['-c', 'managed_hooks_path="own.json"', 'resume', '--last'], resumeSessionId: 'bad' });
  assert.equal(result.error, 'pty unavailable');
  assert.equal(result.resumed, undefined);
  assert.ok(!hive.takeDegraded().some(notice => notice.reason.startsWith('muse-resume-')));
});

test('a restart resumes the recorded session', async (t) => {
  const home = tmpHome(t);
  const { hive, start, started } = setup(home);
  await start('pam');
  saveSession(home, SESSION);
  hive.recordSession('pam', SESSION);
  const resumed = await start('pam', { resume: true, requireResume: true });
  assert.deepEqual([resumed.ok, resumed.resumed], [true, true]);
  assert.deepEqual(started[1].args.slice(-2), ['resume', SESSION]);
  assert.ok(started[1].args.includes('-c') && !started[1].args.includes('--'));
});

test("another engine's session is not handed to Muse, so that engine can still open it", async (t) => {
  const home = tmpHome(t);
  const { hive, start, started } = setup(home);
  await start('pam');
  hive.recordSession('pam', OTHER_ENGINE_SESSION);
  const fresh = await start('pam', { resume: true });
  assert.deepEqual([fresh.ok, fresh.resumeNotFound], [true, true]);
  assert.equal(started[1].args.at(-2), '--');
  assert.deepEqual(hive.resumeCandidates('pam'), [OTHER_ENGINE_SESSION]);
  saveSession(home, SESSION);
  hive.recordSession('pam', SESSION);
  hive.recordSession('pam', OTHER_ENGINE_SESSION);
  await start('pam', { resume: true });
  assert.equal(started[2].args.at(-1), SESSION, 'the one before it is Muse\'s');
});

test('a resume typed into the command works like the app\'s own', async (t) => {
  const home = tmpHome(t);
  const { start, started } = setup(home);
  saveSession(home, SESSION);
  const resumed = await start('pam', { args: ['resume', SESSION, '--model', 'x'], requireResume: true });
  assert.equal(resumed.resumed, true);
  assert.deepEqual(started[0].args.filter((arg) => arg === 'resume').length, 1);
  assert.deepEqual(started[0].args.slice(-2), ['resume', SESSION]);
  assert.ok(!started[0].args.includes('--'));
  for (const typed of [['resume', '--last'], ['resume', 'My Session'], ['resume']]) {
    const named = await start('jim', { args: ['--model', 'x', ...typed] });
    assert.equal(named.resumed, true);
    assert.deepEqual(started.at(-1).args.slice(-typed.length), typed);
    assert.ok(!started.at(-1).args.includes('--'), 'no prompt after a resume');
  }
});

test('a missing Muse keeps the typed resume through installation and relaunch', async (t) => {
  const nodeInstall = loadTs('src/main/nodeInstall.ts');
  t.mock.method(nodeInstall, 'resolveNodeInstaller', async () => null);
  const { start, started, pendingCliMissing, pendingInstallRelaunch } = setup(tmpHome(t), {
    isCommandAvailable: bin => bin !== 'muse'
  });
  const args = ['--model', 'x', 'resume', '--last'];
  const first = await start('pam', { args: [...args] });
  assert.ok(first.cliMissing);
  const paused = pendingCliMissing.get('pty-pam').opts;
  assert.deepEqual(paused.args, args);
  await start('pam', { ...paused, installNow: true });
  const pending = pendingInstallRelaunch.get('pty-pam').opts;
  assert.deepEqual(pending.args, args);
  const result = await start('pam', { ...pending, noAutoInstall: true });
  assert.equal(result.resumed, true);
  assert.deepEqual(started.at(-1).args.slice(-2), ['resume', '--last']);
  assert.ok(!started.at(-1).args.includes('--'));
});

test('a restart goes back to the latest session, not to the one saved in the command', async (t) => {
  const home = tmpHome(t);
  const { hive, start, started } = setup(home);
  const latest = '01a2bc44-77ad-7bc1-9e6b-bcbc62aa647f';
  saveSession(home, SESSION);
  for (const args of [['resume', SESSION], ['resume', '--last'], ['resume', 'My Session']]) {
    await start('pam', { args });
    saveSession(home, latest);
    hive.recordSession('pam', latest);
    for (const extra of [{ resume: true }, { resume: true, resumeSessionId: latest, requireResume: true }]) {
      assert.equal((await start('pam', { args, ...extra })).resumed, true, args.join(' '));
      assert.deepEqual(started.at(-1).args.filter((arg) => arg === 'resume' || arg === '--last' || arg === 'My Session'), ['resume']);
      assert.equal(started.at(-1).args.at(-1), latest);
    }
  }
});

test('a bad id beside a resume the command already has is not called a fresh start', async (t) => {
  const { start, started } = setup(tmpHome(t));
  const both = await start('pam', { command: 'opencode', args: ['--session', 'ses_abc'], resumeSessionId: 'bad' });
  assert.deepEqual([both.ok, both.resumeNotFound], [true, undefined]);
  assert.ok(started[0].args.includes('ses_abc'));
  assert.equal((await start('jim', { command: 'opencode', resumeSessionId: 'bad' })).resumeNotFound, true);
});

test('a typed session that cannot be opened is said, not dropped', async (t) => {
  const { start, started } = setup(tmpHome(t));
  for (const resumeSessionId of ['bad', OTHER_ENGINE_SESSION]) {
    const result = await start('pam', { resumeSessionId });
    assert.deepEqual([result.ok, result.resumeNotFound], [true, true], resumeSessionId);
    assert.equal((await start('pam', { resumeSessionId, requireResume: true })).ok, false);
  }
  assert.equal(started.length, 2);
});

test('Muse is not started when its brief cannot be prepared, at any step', async (t) => {
  t.mock.method(console, 'error', () => {});
  const breaks = {
    brief: (home) => blockBrief(home, 'pam'),
    identity: (home) => fs.mkdirSync(path.join(agentDir(home, 'pam'), 'identity.md'), { recursive: true }),
    folder: (home) => { fs.mkdirSync(path.dirname(agentDir(home, 'pam')), { recursive: true }); fs.writeFileSync(agentDir(home, 'pam'), ''); }
  };
  for (const [step, breakIt] of Object.entries(breaks)) {
    const home = tmpHome(t);
    const { hive, start, started } = setup(home);
    breakIt(home);
    const result = await start('pam');
    assert.equal(result.ok, false, step);
    assert.match(result.error, /Pam was not started: its hive brief could not be prepared/, step);
    assert.ok(result.error.includes(agentDir(home, 'pam')), result.error);
    assert.doesNotMatch(result.error, /already exists/, 'restore and reopen would take it for a running terminal');
    assert.equal(started.length, 0, step);
    assert.equal(hive.registry().agents.pam, undefined, step);
    assert.deepEqual(hive.takeDegraded().map((n) => [n.agentId, n.reason, n.message]), [['pam', 'hive-brief', result.error]], step);
  }
});

test('a failed brief leaves a stopped agent stopped', async (t) => {
  t.mock.method(console, 'error', () => {});
  const home = tmpHome(t);
  const { hive, start } = setup(home);
  await start('pam');
  const file = path.join(home, 'hive', 'registry.json');
  const registry = JSON.parse(fs.readFileSync(file, 'utf8'));
  registry.agents.pam.stopped = true;
  registry.agents.pam.archived = true;
  fs.writeFileSync(file, JSON.stringify(registry));
  fs.rmSync(path.join(agentDir(home, 'pam'), 'hive-brief.md'));
  blockBrief(home, 'pam');

  assert.equal((await start('pam')).ok, false);
  const row = hive.registry().agents.pam;
  assert.deepEqual([row.stopped, row.archived], [true, true]);
});

test('a brief that keeps failing is told once, and again after a good start', async (t) => {
  t.mock.method(console, 'error', () => {});
  const home = tmpHome(t);
  const { hive, start } = setup(home);
  const told = async () => { await start('pam'); return hive.takeDegraded().length; };
  blockBrief(home, 'pam');
  assert.deepEqual([await told(), await told()], [1, 0]);
  unblockBrief(home, 'pam');
  assert.equal(await told(), 0);
  fs.rmSync(path.join(agentDir(home, 'pam'), 'hive-brief.md'));
  blockBrief(home, 'pam');
  assert.equal(await told(), 1);
});

test('another CLI still starts when its hive folder cannot be prepared', async (t) => {
  t.mock.method(console, 'error', () => {});
  const home = tmpHome(t);
  const { hive, start, started } = setup(home);
  fs.mkdirSync(path.join(agentDir(home, 'jim'), 'identity.md'), { recursive: true });
  assert.equal((await start('jim', { command: 'kimi' })).ok, true);
  assert.equal(started.length, 1);
  assert.deepEqual(hive.takeDegraded(), []);
});

test('a failed brief takes back the worktree this start made', async (t) => {
  t.mock.method(console, 'error', () => {});
  const home = tmpHome(t);
  const repo = tmpRepo(t);
  const { start, worktreePaths, worktreeOrigins, worktreeBases } = setup(home);
  blockBrief(home, 'pam');
  assert.equal((await start('pam', { cwd: repo, isolate: true })).ok, false);
  const made = gitModule.addWorktree.mock.calls.map((call) => call.arguments[1]);
  assert.deepEqual(made, [path.join(home, 'worktrees', 'pam')]);
  assert.deepEqual(await gitModule.addWorktree.mock.calls[0].result, { ok: true }, 'there was a worktree to take back');
  assert.ok(!fs.existsSync(made[0]));
  assert.equal(git(repo, 'branch', '--list', 'agent/*'), '');
  assert.deepEqual([worktreePaths.size, worktreeOrigins.size, worktreeBases.size], [0, 0, 0]);
});

test('a failed brief never removes a worktree from an earlier start', async (t) => {
  t.mock.method(console, 'error', () => {});
  const home = tmpHome(t);
  const repo = tmpRepo(t);
  const { start, worktreePaths } = setup(home);
  assert.equal((await start('pam', { cwd: repo, isolate: true })).ok, true);
  const worktree = worktreePaths.get('pty-pam');
  fs.writeFileSync(path.join(worktree, 'work.txt'), 'not committed');
  fs.rmSync(path.join(agentDir(home, 'pam'), 'hive-brief.md'));
  blockBrief(home, 'pam');

  for (const extra of [{ cwd: repo, isolate: true }, { cwd: worktree, isolate: false }]) {
    assert.equal((await start('pam', extra)).ok, false);
    assert.equal(fs.readFileSync(path.join(worktree, 'work.txt'), 'utf8'), 'not committed');
    assert.equal(worktreePaths.get('pty-pam'), worktree);
  }
});

test('a worktree that cannot be taken back is kept on record and named', async (t) => {
  t.mock.method(console, 'error', () => {});
  const home = tmpHome(t);
  const repo = tmpRepo(t);
  const hive = new HiveManager(() => home);
  const worktree = path.join(home, 'worktrees', 'pam');
  hive.ensureAgent = async () => { git(repo, 'worktree', 'lock', worktree); throw new Error('disk full'); };
  const { start, worktreePaths, worktreeBases } = setup(home, { hive });
  const result = await start('pam', { cwd: repo, isolate: true });
  assert.ok(result.error.includes('disk full') && result.error.includes(worktree), result.error);
  assert.ok(fs.existsSync(worktree));
  assert.deepEqual([worktreePaths.get('pty-pam'), worktreeBases.get('pty-pam')], [worktree, 'main']);
  git(repo, 'worktree', 'unlock', worktree);
});

test('only a path that reaches the CLI unchanged is accepted', () => {
  for (const good of ['C:\\Users\\My Name (x86) & co\\hive', 'C:\\使用者\\a^b $x `c\' 😀', '\\\\server\\share\\hive']) {
    assert.equal(pathFitsArgv(good, 'win32'), true, good);
  }
  for (const bad of ['', 'hive\\agents', 'C:\\100%\\hive', 'C:\\%TEMP%', 'C:\\wow!\\hive', 'C:\\a\nb', `C:\\${'x'.repeat(1_024)}`]) {
    assert.equal(pathFitsArgv(bad, 'win32'), false, bad);
  }
  assert.equal(pathFitsArgv('/home/me/100% wow!/hive', 'linux'), true);
  assert.equal(pathFitsArgv('hive/agents', 'linux'), false);
  assert.equal(pathFitsArgv('/home/a\u0000b', 'darwin'), false);
});

test('an empty brief and an empty folder are refused', (t) => {
  assert.throws(() => writeHiveBrief(tmpHome(t), ' \n'), /brief is empty/);
  assert.throws(() => writeHiveBrief('', 'brief'), /cannot be passed on a command line/);
});
