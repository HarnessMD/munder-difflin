/**
 * Auto mode keeps the OS sandbox ON.
 *
 * The app used to spawn every auto-mode agent with no sandbox at all (codex
 * `--dangerously-bypass-approvals-and-sandbox`; Claude with its opt-in sandbox
 * never enabled) for one reason: a hive worker writes to its agent folder under
 * <harnessHome>/hive/agents/<id>/, which sits OUTSIDE the project cwd. That is a
 * path-layout problem. Fix: keep the sandbox and declare those paths writable —
 * codex via `--add-dir`, Claude via `sandbox.filesystem.allowWrite` plus
 * `permissions.additionalDirectories` in the per-session settings file.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const electron = require.resolve('electron');
require.cache[electron] = {
  id: electron, filename: electron, loaded: true,
  exports: { Notification: class { show() {} static isSupported() { return false; } } }
};

const { HiveManager } = loadTs('src/main/hive.ts');
const { autoModeFlagForProvider } = loadTs('src/shared/agentProvider.ts');

function tmpHome() { return fs.mkdtempSync(path.join(os.tmpdir(), 'md-sandbox-')); }

test('codex auto mode is workspace-write with approvals off, never the full bypass', () => {
  const flag = autoModeFlagForProvider('codex');
  assert.equal(flag, '-a never -s workspace-write');
  assert.ok(!flag.includes('dangerously'));
});

test('a Claude agent gets a native sandbox that still allows its agent dir and the hive root', async () => {
  const home = tmpHome();
  const hive = new HiveManager(() => home);
  const palace = path.join(home, 'palace');
  const inj = await hive.ensureAgent(
    { id: 'jim-1', name: 'Jim', provider: 'claude', cwd: home },
    { extraWritableDirs: [palace] }
  );
  const i = inj.args.indexOf('--settings');
  assert.ok(i >= 0, 'claude spawn carries --settings');
  const settings = JSON.parse(fs.readFileSync(inj.args[i + 1], 'utf8'));
  const agentDir = path.join(home, 'hive', 'agents', 'jim-1');
  const hiveRoot = path.join(home, 'hive');
  assert.equal(settings.sandbox.enabled, true);
  assert.notEqual(settings.sandbox.failIfUnavailable, true, 'Windows must still spawn');
  assert.deepEqual(settings.sandbox.filesystem.allowWrite, [home, agentDir, hiveRoot, palace]);
  // Both layers, or the agent deadlocks: Edit/Write allowed but `mv … .done/` denied.
  assert.deepEqual(settings.permissions.additionalDirectories, settings.sandbox.filesystem.allowWrite);
  // No bypass of the sandbox anywhere in the injected args.
  assert.ok(!inj.args.some((a) => /dangerously/.test(a)));
});

test('Copilot grants only existing Hive and optional directories before its interactive prompt', async (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'md copilot '));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const home = path.join(tmp, 'floor');
  const project = path.join(tmp, 'project');
  const palace = path.join(tmp, 'shared memory');
  fs.mkdirSync(project);
  const gitDir = path.join(tmp, 'store', '.git', 'worktrees', 'project');
  fs.mkdirSync(gitDir, { recursive: true });
  fs.writeFileSync(path.join(project, '.git'), `gitdir: ${gitDir}\n`);
  fs.writeFileSync(path.join(gitDir, 'commondir'), '../..');
  fs.mkdirSync(palace);
  const file = path.join(tmp, 'plain file');
  fs.writeFileSync(file, '');
  const root = path.join(home, 'hive');
  const agent = path.join(root, 'agents', 'pam-1');
  const aliases = [root + path.sep, palace + path.sep + '.'];
  if (process.platform === 'win32') aliases.push(palace.toUpperCase());

  const hive = new HiveManager(() => home);
  const { args } = await hive.ensureAgent(
    { id: 'pam-1', name: 'Pam', provider: 'copilot', cwd: project },
    { extraWritableDirs: [palace, ...aliases, file, path.join(tmp, 'missing'), 'test', ''] }
  );
  assert.deepEqual(args.slice(0, -1), [
    `--add-dir=${agent}`, `--add-dir=${root}`, `--add-dir=${palace}`, '-i'
  ]);
  assert.match(args.at(-1), /HIVE PROTOCOL/);
});

test('Codex prefers writable roots in config and falls back to separate --add-dir tokens', async (t) => {
  const home = tmpHome();
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const hive = new HiveManager(() => home);
  const meta = { id: 'dwight-1', name: 'Dwight', provider: 'codex', cwd: home };
  const root = path.join(home, 'hive');
  const roots = [home, path.join(root, 'agents', meta.id), root];
  for (const rootsInConfig of [true, false]) {
    hive.installCodexHooks = (_dir, _id, _cwd, writableRoots) => {
      assert.deepEqual(writableRoots, roots);
      return { home: path.join(home, 'isolated-codex-home'), rootsInConfig };
    };
    const { args } = await hive.ensureAgent(meta);
    assert.deepEqual(args.slice(0, -1), [
      '--dangerously-bypass-hook-trust', ...(rootsInConfig ? [] : roots.flatMap((p) => ['--add-dir', p]))
    ]);
  }
});
