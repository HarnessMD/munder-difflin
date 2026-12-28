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

function setup(home, { hive = new HiveManager(() => home), autoMode = true } = {}) {
  const started = [];
  const maps = { worktreePaths: new Map(), worktreeOrigins: new Map(), worktreeBases: new Map() };
  const nothing = () => undefined;
  const spawnAgent = createSpawnAgent({
    ptyManager: {
      isCommandAvailable: () => true, commandPath: () => null, childEnv: (env) => env,
      spawn: (opts) => { started.push(opts); return { ok: true }; }
    },
    launchEnvReady: async () => {}, ptyOwners: new Map(), loginWatcher: { track: nothing },
    enableCodexRemoteForSpawn: async () => false, ptyToAgent: new Map(), pendingInstallRelaunch: new Map(),
    pendingCliMissing: new Map(), sendCliMissing: nothing, pendingCliSetup: new Map(), agentRuns: new Map(),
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
    id: `pty-${id}`, command: 'muse', args: [], cwd: home, hive: { id, name: 'Pam', cwd: home }, ...extra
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
  assert.deepEqual(args.slice(0, 3), ['--yolo', '--disable-request-user-input', '--']);
  assert.equal(args.length, 4);
  const briefPath = path.join(agentDir(home, 'pam'), 'hive-brief.md');
  assert.ok(args[3].endsWith(briefPath), args[3]);
  assert.ok(!/[\r\n"]/.test(args[3]));
  const brief = fs.readFileSync(briefPath, 'utf8');
  assert.match(brief, /^You are "Pam" \(pam\),/);
  assert.match(brief, /HIVE PROTOCOL/);
  assert.equal(hive.registry().agents.pam.status, 'idle');
  assert.match(fs.readFileSync(path.join(agentDir(home, 'pam'), '.gitignore'), 'utf8'), /^hive-brief\.md$/m);
});

test('auto mode off adds no flag before the brief', async (t) => {
  const { start, started } = setup(tmpHome(t), { autoMode: false });
  await start('pam');
  assert.equal(started[0].args[0], '--');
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
