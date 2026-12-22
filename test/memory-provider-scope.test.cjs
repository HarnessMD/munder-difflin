'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'md-memory-scope-config-'));
const { setOfficePaths } = loadTs('src/core/paths.ts');
setOfficePaths({ userData: () => userData });
// Keep the generated Codex config independent of the operator's own settings.
const priorCodexHome = process.env.CODEX_HOME;
process.env.CODEX_HOME = path.join(userData, '.codex');
const priorHome = { HOME: process.env.HOME, USERPROFILE: process.env.USERPROFILE };
process.env.HOME = process.env.USERPROFILE = userData;
assert.equal(os.homedir(), userData, 'all user-home writes must stay in the fixture');

const { semanticMemoryAllowed } = loadTs('src/shared/agentProvider.ts');
const { buildPtyEnv } = loadTs('src/main/ptyEnv.ts');
const { readConfig, writeConfig, onConfigWritten } = loadTs('src/main/config.ts');
const { HiveManager } = loadTs('src/main/hive.ts');
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');

const MEMORY_KEYS = [
  'MEMPALACE_PALACE_PATH',
  'MEMPALACE_EMBEDDING_MODEL',
  'MEMPALACE_EMBEDDING_DEVICE'
];

test.after(() => {
  setOfficePaths(null);
  if (priorCodexHome === undefined) delete process.env.CODEX_HOME;
  else process.env.CODEX_HOME = priorCodexHome;
  for (const [key, value] of Object.entries(priorHome)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(userData, { recursive: true, force: true });
});

function writeRawConfig(value) {
  fs.writeFileSync(path.join(userData, 'config.json'), JSON.stringify(value), 'utf8');
}

function tmpHome(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-memory-scope-hive-'));
  t.after(() => removeHive(home));
  return home;
}

function promptFrom(injection) {
  const i = injection.args.indexOf('--append-system-prompt');
  return i >= 0 ? injection.args[i + 1] : injection.args.at(-1);
}

function claudeWritableDirs(injection) {
  const i = injection.args.indexOf('--settings');
  assert.ok(i >= 0, 'Claude spawn carries --settings');
  return JSON.parse(fs.readFileSync(injection.args[i + 1], 'utf8'));
}

function codexWritableDirs(injection) {
  const config = fs.readFileSync(path.join(injection.env.CODEX_HOME, 'config.toml'), 'utf8');
  const roots = /^\s*(?:sandbox_workspace_write\.)?writable_roots\s*=\s*(\[[^\n]*\])/m.exec(config);
  assert.ok(roots, 'Codex config carries workspace-write roots');
  return JSON.parse(roots[1]);
}

function codexAddedDirs(injection) {
  return injection.args.flatMap((arg, i) => arg === '--add-dir' ? [injection.args[i + 1]] : []);
}

test('semanticMemoryAllowed implements active, all, none, selected and rejected combinations', () => {
  for (const [memoryActive, providers, provider, expected] of [
    [false, undefined, 'claude', false],
    [false, [], 'claude', false],
    [false, ['claude'], 'claude', false],
    [false, ['claude'], 'codex', false],
    [true, undefined, 'claude', true],
    [true, [], 'claude', false],
    [true, ['claude', 'codex'], 'claude', true],
    [true, ['claude'], 'codex', false]
  ]) {
    assert.equal(
      semanticMemoryAllowed(memoryActive, providers, provider),
      expected,
      `${memoryActive}/${JSON.stringify(providers)}/${provider}`
    );
  }
});

test('readConfig treats every non-array semanticMemoryProviders value as undefined', () => {
  for (const value of [null, 'claude', { provider: 'claude' }, 1, true]) {
    writeRawConfig({ semanticMemoryProviders: value });
    assert.equal(readConfig().semanticMemoryProviders, undefined, JSON.stringify(value));
  }
});

test('readConfig removes invalid providers and duplicates while preserving order', () => {
  writeRawConfig({
    semanticMemoryProviders: ['codex', 'bogus', 'claude', 'codex', null, 7, 'claude']
  });
  assert.deepEqual(readConfig().semanticMemoryProviders, ['codex', 'claude']);
});

test('buildPtyEnv removes inherited MemPalace variables and preserves unrelated environment', () => {
  const env = buildPtyEnv(
    {
      PATH: '/parent/bin',
      KEEP_ME: 'yes',
      MEMPALACE_PALACE_PATH: '/secret/palace',
      MEMPALACE_EMBEDDING_MODEL: 'model',
      MEMPALACE_EMBEDDING_DEVICE: 'cpu'
    },
    '/resolved/bin',
    undefined,
    'linux',
    MEMORY_KEYS
  );
  assert.deepEqual(MEMORY_KEYS.filter((key) => key in env), []);
  assert.equal(env.KEEP_ME, 'yes');
  assert.equal(env.PATH, '/resolved/bin');
});

test('buildPtyEnv removes differently-cased inherited MemPalace variables on Windows', () => {
  const env = buildPtyEnv(
    {
      Path: 'C:\\parent',
      KEEP_ME: 'yes',
      MemPalace_Palace_Path: 'C:\\palace',
      mempalace_embedding_model: 'model',
      Mempalace_Embedding_Device: 'cpu'
    },
    'C:\\resolved',
    undefined,
    'win32',
    MEMORY_KEYS
  );
  assert.deepEqual(
    Object.keys(env).filter((key) => key.toUpperCase().startsWith('MEMPALACE_')),
    []
  );
  assert.equal(env.KEEP_ME, 'yes');
  assert.equal(env.PATH, 'C:\\resolved');
});

test('HiveManager.ensureAgent scopes the memory prompt and Palace write access for Claude', async (t) => {
  const home = tmpHome(t);
  const hive = new HiveManager(() => home);
  const palace = path.join(home, 'palace');
  const allowed = await hive.ensureAgent(
    { id: 'claude-on', name: 'Claude On', provider: 'claude', cwd: home },
    { semanticMemory: true, extraWritableDirs: [palace] }
  );
  const denied = await hive.ensureAgent(
    { id: 'claude-off', name: 'Claude Off', provider: 'claude', cwd: home },
    { semanticMemory: false, extraWritableDirs: [] }
  );

  assert.match(promptFrom(allowed), /SEMANTIC MEMORY:/);
  assert.doesNotMatch(promptFrom(denied), /SEMANTIC MEMORY:/);

  const allowedSettings = claudeWritableDirs(allowed);
  const deniedSettings = claudeWritableDirs(denied);
  assert.ok(allowedSettings.sandbox.filesystem.allowWrite.includes(palace));
  assert.ok(allowedSettings.permissions.additionalDirectories.includes(palace));
  assert.ok(!deniedSettings.sandbox.filesystem.allowWrite.includes(palace));
  assert.ok(!deniedSettings.permissions.additionalDirectories.includes(palace));
});

test('HiveManager.ensureAgent scopes the memory prompt and configured Palace write access for Codex', async (t) => {
  const home = tmpHome(t);
  const hive = new HiveManager(() => home);
  const palace = path.join(home, 'palace');
  const allowed = await hive.ensureAgent(
    { id: 'codex-on', name: 'Codex On', provider: 'codex', cwd: home },
    { semanticMemory: true, extraWritableDirs: [palace] }
  );
  const denied = await hive.ensureAgent(
    { id: 'codex-off', name: 'Codex Off', provider: 'codex', cwd: home },
    { semanticMemory: false, extraWritableDirs: [] }
  );

  assert.match(promptFrom(allowed), /SEMANTIC MEMORY:/);
  assert.doesNotMatch(promptFrom(denied), /SEMANTIC MEMORY:/);
  assert.ok(codexWritableDirs(allowed).includes(palace));
  const deniedDirs = codexWritableDirs(denied);
  assert.ok(deniedDirs.length > 0);
  assert.ok(!deniedDirs.includes(palace));
});

test('Codex user-config fallback scopes Palace access without replacing upstream writable roots', async (t) => {
  fs.mkdirSync(process.env.CODEX_HOME, { recursive: true });
  const configPath = path.join(process.env.CODEX_HOME, 'config.toml');
  fs.writeFileSync(configPath, 'sandbox_workspace_write.writable_roots = ["user-root"]\n');
  t.after(() => fs.promises.rm(configPath, { force: true }));
  const home = tmpHome(t);
  const hive = new HiveManager(() => home);
  const palace = path.join(home, 'palace');
  for (const allowed of [true, false]) {
    const injection = await hive.ensureAgent(
      { id: `fallback-${allowed}`, name: 'Codex', provider: 'codex', cwd: home },
      { semanticMemory: allowed, extraWritableDirs: allowed ? [palace] : [] }
    );
    assert.deepEqual(codexWritableDirs(injection), ['user-root']);
    assert.equal(codexAddedDirs(injection).includes(palace), allowed);
    assert.ok(codexAddedDirs(injection).length > 0);
  }
});

test('removal wins over per-agent overrides, with POSIX case sensitivity retained', () => {
  const values = { MEMPALACE_PALACE_PATH: '/override', mempalace_palace_path: '/lower', KEEP_ME: 'yes' };
  const linux = buildPtyEnv({}, '/bin', values, 'linux', MEMORY_KEYS);
  assert.ok(!('MEMPALACE_PALACE_PATH' in linux));
  assert.equal(linux.mempalace_palace_path, '/lower');
  const windows = buildPtyEnv({}, 'C:\\bin', values, 'win32', MEMORY_KEYS);
  assert.deepEqual(Object.keys(windows).filter((key) => key.toUpperCase().startsWith('MEMPALACE_')), []);
  assert.equal(windows.KEEP_ME, 'yes');
});

test('config writes notify with the same normalized provider selection as cached reads', () => {
  const seen = [];
  const off = onConfigWritten((cfg) => seen.push(cfg));
  try {
    writeConfig({ semanticMemoryProviders: ['codex', 'bad', 'claude', 'codex'] });
    assert.deepEqual(seen.at(-1).semanticMemoryProviders, ['codex', 'claude']);
    assert.deepEqual(readConfig().semanticMemoryProviders, ['codex', 'claude']);
    const cached = readConfig();
    cached.semanticMemoryProviders.push('custom');
    assert.deepEqual(readConfig().semanticMemoryProviders, ['codex', 'claude']);
    writeConfig({ semanticMemoryProviders: [] });
    assert.deepEqual(readConfig().semanticMemoryProviders, []);
    writeConfig({ semanticMemoryProviders: undefined });
    assert.equal(readConfig().semanticMemoryProviders, undefined);
  } finally { off(); }
});

// Provisioning is covered above with the real hive. Here only the external
// provisioning/PTY boundaries are recorded, so the real spawn core can run
// without launching a provider, its installer or a login process.
function spawnHarness(t, providers, active = true, failHive = false, remote) {
  const home = tmpHome(t);
  const palace = path.join(home, 'palace');
  const inherited = Object.fromEntries(MEMORY_KEYS.map((key) => [key, 'inherited']));
  const state = { memoryReads: 0, injections: [], spawns: [], checks: [] };
  const cfg = { semanticMemoryProviders: providers, autoMode: false };
  const env = (agentEnv, removeKeys) => buildPtyEnv(inherited, '/resolved/bin', agentEnv, 'win32', removeKeys);
  const deps = {
    readConfig: () => cfg,
    launchEnvReady: async () => {},
    ptyManager: {
      isCommandAvailable: () => true,
      commandPath: (bin) => bin,
      spawn: (opts) => { state.spawns.push({ ...opts, childEnv: env(opts.env, opts.envKeysToRemove) }); return { ok: true }; },
      childEnv: (agentEnv, removeKeys) => { const result = env(agentEnv, removeKeys); state.checks.push(result); return result; }
    },
    hive: {
      enabled: () => true,
      ensureAgent: async (meta, opts) => {
        state.injections.push({ meta, opts });
        if (failHive) throw new Error('provisioning unavailable');
        return { args: ['hive-prompt'], env: { AGENT_DIR: path.join(home, meta.id), KEEP_HIVE: 'yes' } };
      }
    },
    memory: {
      active: () => active, bin: () => null,
      env: () => { state.memoryReads++; return { MEMPALACE_PALACE_PATH: palace, MEMPALACE_EMBEDDING_MODEL: 'minilm', MEMPALACE_EMBEDDING_DEVICE: 'cpu' }; }
    },
    knowledge: { active: () => false, env: () => ({}) },
    ptyOwners: new Map(), ptyToAgent: new Map(), agentRuns: new Map(),
    pendingInstallRelaunch: new Map(), pendingCliMissing: new Map(), pendingCliSetup: new Map(),
    worktreePaths: new Map(), worktreeOrigins: new Map(), worktreeBases: new Map(), worktreeFinalizing: new Map(),
    loginWatcher: { track: () => {} }, workerWake: { noteSpawn: () => {} },
    enableCodexRemoteForSpawn: remote ?? (async () => false),
    sendCliMissing: () => {}, sendCliSetup: () => {},
    brokerGrants: { grant: () => ({}), release: () => {} },
    BACKEND_KEY_ENV: {}, integrations: { getSecret: () => undefined, listSecretRefs: () => [] },
    syncKeepAwake: () => {}, breakerToast: () => {}, skillsResourceDir: () => undefined,
    modelForRole: () => undefined, ensureClaudePermissionsAccepted: () => {},
    claudeHookTransport: async () => undefined, nextRestoreSlowSeq: () => 0, isPackaged: () => true
  };
  const spawn = createSpawnAgent(deps);
  return { state, palace, deps, run: (extra = {}) => spawn({
    id: 'pty-scope', cwd: home, command: 'codex', provider: 'codex', noAutoInstall: true,
    hive: { id: 'agent-scope', name: 'Scoped', cwd: home, provider: 'claude' },
    ...extra
  }, null) };
}

test('the current spawn core applies one provider decision to prompt, environment and writable roots', async (t) => {
  for (const [providers, active, allowed] of [
    [undefined, true, true], [[], true, false], [['codex'], true, true],
    [['claude'], true, false], [undefined, false, false]
  ]) {
    const { state, palace, run } = spawnHarness(t, providers, active);
    assert.equal((await run({ env: { MEMPALACE_PALACE_PATH: '/override' }, envKeysToRemove: ['REMOVE_ME'] })).ok, true);
    const injection = state.injections[0];
    const child = state.spawns[0];
    assert.equal(injection.meta.provider, 'codex', 'explicit provider overrides stale hive metadata');
    assert.equal(injection.opts.semanticMemory, allowed);
    assert.deepEqual(injection.opts.extraWritableDirs, allowed ? [palace] : []);
    assert.equal(state.memoryReads > 0, allowed, 'excluded providers do not read memory.env()');
    assert.ok(child.envKeysToRemove.includes('REMOVE_ME'), 'caller removal is preserved');
    for (const key of MEMORY_KEYS) assert.equal(key in child.childEnv, allowed, key);
    if (allowed) assert.equal(child.childEnv.MEMPALACE_PALACE_PATH, palace);
    assert.equal(child.childEnv.KEEP_HIVE, 'yes');
  }
});

test('excluded providers keep inherited memory out of bare spawns and provisioning failures', async (t) => {
  for (const failHive of [false, true]) {
    const { state, run } = spawnHarness(t, ['claude'], true, failHive);
    assert.equal((await run(failHive ? {} : { hive: undefined })).ok, true);
    assert.deepEqual(MEMORY_KEYS.filter((key) => key in state.spawns[0].childEnv), []);
  }
});

test('login helpers and manual setup terminals obey the same provider scope', async (t) => {
  const { state, run } = spawnHarness(t, ['claude']);
  assert.equal((await run({ loginScript: 'codex login', manualSetup: true })).ok, true);
  assert.equal(state.checks.length, 1);
  assert.deepEqual(MEMORY_KEYS.filter((key) => key in state.checks[0]), []);
  assert.deepEqual(MEMORY_KEYS.filter((key) => key in state.spawns[0].childEnv), []);
});

test('memory environment failures remain best-effort provisioning failures', async (t) => {
  const { state, deps, run } = spawnHarness(t, undefined);
  deps.memory.env = () => { throw new Error('memory unavailable'); };
  assert.equal((await run()).ok, true);
  assert.equal((await run({ hive: undefined })).ok, true);
  assert.equal(state.spawns.length, 2);
});

// Run the actual main-process function without booting Electron. Only its
// filesystem and daemon-command boundaries are replaced; the policy guard,
// command arguments and remote setup control flow all come from index.ts.
function remoteHarness(platform, parentEnv, aliasExists = false, socketLocation = 'alias') {
  const ts = require('typescript');
  const source = ts.createSourceFile('index.ts', fs.readFileSync(path.join(__dirname, '../src/main/index.ts'), 'utf8'), ts.ScriptTarget.Latest, true);
  const functions = ['enableCodexRemoteForSpawn'].map((name) => {
    const fn = source.statements.find((node) => ts.isFunctionDeclaration(node) && node.name?.text === name);
    assert.ok(fn, `main owns ${name}`);
    return fn.getText(source);
  });
  const js = ts.transpileModule(functions.join('\n'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
  }).outputText;
  const commands = [];
  const remembered = [];
  const filesystemWrites = [];
  const alias = '/remote-alias';
  const remote = loadTs('src/shared/codexRemote.ts');
  const context = {
    ...remote, ...path.posix,
    process: { platform, env: parentEnv },
    codexRemoteAliasPath: () => alias,
    mkdirSync: (...args) => filesystemWrites.push(['mkdir', ...args]),
    symlinkSync: (...args) => filesystemWrites.push(['symlink', ...args]),
    writeFileSync: (...args) => filesystemWrites.push(['write', ...args]),
    existsSync: (file) => (aliasExists && file === alias) || (socketLocation !== null
      && file === path.posix.join(socketLocation === 'real' ? '/agent/.codex' : alias, remote.CODEX_REMOTE_SOCKET_RELATIVE)),
    lstatSync: () => ({ isSymbolicLink: () => true }),
    readlinkSync: () => '/agent/.codex',
    resolveCliCommand: () => '/bin/codex',
    codexDaemons: {
      settled: async () => {},
      stop: async (id) => commands.push({ agentId: id, args: ['app-server', 'daemon', 'stop'] }),
      remember: (id, info) => remembered.push({ id, ...info })
    },
    runCodexDaemonCommand: async (executable, args, env) => {
      commands.push({ executable, args, env: { ...env } });
      return { ok: true };
    }
  };
  const functionsUnderTest = new Function(...Object.keys(context), `${js}\nreturn { enable: enableCodexRemoteForSpawn };`)(...Object.values(context));
  return { ...functionsUnderTest, commands, remembered, filesystemWrites };
}

test('Codex remote remains a Windows no-op', async () => {
  const { enable, commands, filesystemWrites } = remoteHarness('win32', {});
  assert.equal(await enable({ command: 'codex', env: { CODEX_HOME: '/agent/.codex' } }, 'agent-scope'), false);
  assert.deepEqual(commands, []);
  assert.deepEqual(filesystemWrites, []);
});

test('Codex excluded by memory policy without a socket starts locally without daemon commands', async (t) => {
  for (const platform of ['linux', 'darwin']) {
    for (const aliasExists of [false, true]) {
      const parentEnv = { ...Object.fromEntries(MEMORY_KEYS.map((key) => [key, 'inherited'])), KEEP_PARENT: 'yes' };
      const { enable, commands, remembered, filesystemWrites } = remoteHarness(platform, parentEnv, aliasExists, null);
      const remoteResults = [];
      const { run, state } = spawnHarness(t, ['claude'], true, false, async (opts, agentId) => {
        const result = await enable(opts, agentId);
        remoteResults.push(result);
        return result;
      });
      assert.equal((await run({
        args: ['--add-dir', '/extra-root'],
        env: { CODEX_HOME: '/agent/.codex', MEMPALACE_PALACE_PATH: '/override', KEEP_AGENT: 'yes' }
      })).ok, true);
      assert.deepEqual(remoteResults, [false], platform);
      assert.deepEqual(commands, [], 'no daemon command, including start');
      assert.deepEqual(remembered, []);
      assert.deepEqual(filesystemWrites, [], 'no alias directory, symlink or config write');
      const child = state.spawns[0];
      assert.equal(child.args.includes('--remote'), false);
      assert.ok(child.args.includes('--add-dir'), 'local writable roots remain on argv');
      assert.equal(child.env.CODEX_HOME, '/agent/.codex');
      assert.deepEqual(MEMORY_KEYS.filter((key) => key in child.childEnv), []);
      assert.equal(child.childEnv.KEEP_AGENT, 'yes');
      assert.equal(parentEnv.MEMPALACE_PALACE_PATH, 'inherited');
    }
  }
});

for (const resume of [false, true]) {
  for (const remoteArgs of [['--remote', 'ws://x'], ['--remote=ws://x']]) {
    test(`memory-excluded Codex strips ${remoteArgs[0]} on ${resume ? 'resume' : 'fresh start'} and isolates from an existing daemon`, async (t) => {
      for (const platform of ['linux', 'darwin']) {
        for (const aliasExists of [false, true]) {
          for (const socketLocation of [null, 'real', 'alias']) {
            const { enable, commands, remembered, filesystemWrites } = remoteHarness(platform, {}, aliasExists, socketLocation);
            const remoteResults = [];
            const { run, state } = spawnHarness(t, ['claude'], true, false, async (opts, agentId) => {
              const result = await enable(opts, agentId);
              remoteResults.push(result);
              return result;
            });
            assert.equal((await run({
              args: [...(resume ? ['resume', 'session-id'] : []), ...remoteArgs, '--add-dir', '/extra-root'],
              env: { CODEX_HOME: '/agent/.codex' }
            })).ok, true);
            assert.deepEqual(remoteResults, [false], platform);
            const child = state.spawns[0];
            assert.equal(child.args.some((arg) => arg === '--remote' || arg.startsWith('--remote=')), false, 'no remote option reaches the PTY');
            assert.equal(child.args.includes('ws://x'), false, 'no remote endpoint remains');
            assert.deepEqual(commands, socketLocation === null ? [] : [
              { agentId: 'agent-scope', args: ['app-server', 'daemon', 'stop'] }
            ], 'stop only with a socket; never start or enable a daemon');
            assert.equal(child.args.includes('--no-daemon'), socketLocation !== null, 'existing daemon cannot be adopted');
            assert.deepEqual(remembered, []);
            assert.deepEqual(filesystemWrites, []);
            assert.ok(child.args.includes('--add-dir'), 'local writable roots remain');
            if (resume) {
              assert.ok(child.args.includes('resume'));
              assert.ok(child.args.includes('session-id'));
            }
            assert.equal(child.env.CODEX_HOME, '/agent/.codex');
            assert.deepEqual(MEMORY_KEYS.filter((key) => key in child.childEnv), []);
          }
        }
      }
    });
  }
}

test('Codex allowed by memory policy still starts the remote daemon', async (t) => {
  for (const platform of ['linux', 'darwin']) {
    const { enable, commands, filesystemWrites } = remoteHarness(platform, {});
    const remoteResults = [];
    const { run, palace, state } = spawnHarness(t, ['codex'], true, false, async (opts, agentId) => {
      const result = await enable(opts, agentId);
      remoteResults.push(result);
      return result;
    });
    assert.equal((await run({ args: ['--add-dir', '/extra-root'], env: { CODEX_HOME: '/agent/.codex' } })).ok, true);
    assert.deepEqual(remoteResults, [true], platform);
    assert.deepEqual(commands.map(({ args }) => args), [
      ['app-server', 'daemon', 'start'], ['app-server', 'daemon', 'enable-remote-control']
    ]);
    assert.deepEqual(filesystemWrites.map(([operation]) => operation), ['mkdir', 'symlink', 'write']);
    assert.equal(state.spawns[0].args.includes('--remote'), true);
    for (const { env } of commands) {
      assert.equal(env.MEMPALACE_PALACE_PATH, palace);
      assert.equal(env.MEMPALACE_EMBEDDING_MODEL, 'minilm');
      assert.equal(env.MEMPALACE_EMBEDDING_DEVICE, 'cpu');
    }
  }
});

test('memory-excluded Codex strips remote options before Windows and missing-home returns', async () => {
  for (const [platform, env] of [['win32', { CODEX_HOME: '/agent/.codex' }], ['linux', {}]]) {
    const { enable, commands, filesystemWrites } = remoteHarness(platform, {});
    const opts = { command: 'codex', args: ['--remote=ws://x', 'resume', 'session-id'], env, envKeysToRemove: MEMORY_KEYS };
    assert.equal(await enable(opts, 'agent-scope'), false);
    assert.deepEqual(opts.args, ['resume', 'session-id']);
    assert.deepEqual(commands, []);
    assert.deepEqual(filesystemWrites, []);
  }
});

test('Codex allowed by memory policy retains the local resume socket protection', async (t) => {
  for (const platform of ['linux', 'darwin']) {
    for (const socketLocation of [null, 'real', 'alias']) {
      const { enable, commands, remembered, filesystemWrites } = remoteHarness(platform, {}, false, socketLocation);
      const { run, state } = spawnHarness(t, ['codex'], true, false, enable);
      assert.equal((await run({ args: ['resume', 'session-id'], env: { CODEX_HOME: '/agent/.codex' } })).ok, true);
      assert.deepEqual(commands, socketLocation === null ? [] : [
        { agentId: 'agent-scope', args: ['app-server', 'daemon', 'stop'] }
      ]);
      assert.equal(state.spawns[0].args.includes('--no-daemon'), socketLocation !== null);
      assert.equal(state.spawns[0].args.includes('--remote'), false);
      assert.deepEqual(remembered, []);
      assert.deepEqual(filesystemWrites, []);
    }
  }
});

test('installer exit retains the provider resolved only from hive metadata for a wrapper command', async (t) => {
  t.mock.method(loadTs('src/main/nodeInstall.ts'), 'detectNodeVersion', () => 'v24.0.0');
  const { deps, state } = spawnHarness(t, ['claude']);
  const spawn = createSpawnAgent(deps);
  const cwd = tmpHome(t);
  deps.ptyManager.isCommandAvailable = (bin) => bin !== 'codex-wrapper';
  assert.equal((await spawn({
    id: 'pty-scope', cwd, command: 'codex-wrapper',
    hive: { id: 'agent-scope', name: 'Scoped', cwd, provider: 'codex' },
    noAutoInstall: false, installNow: true, guidedSetup: true,
    envKeysToRemove: ['REMOVE_ME']
  }, null)).ok, true);
  assert.equal(deps.pendingCliSetup.get('pty-scope').state.provider, 'codex');
  assert.deepEqual(MEMORY_KEYS.filter((key) => key in state.spawns[0].childEnv), [], 'installer is denied memory');
  for (const name of ['pendingInstallRelaunch', 'pendingCliSetup']) {
    assert.deepEqual(deps[name].get('pty-scope').opts.envKeysToRemove, ['REMOVE_ME'], 'snapshot excludes automatic removals');
  }

  // Execute the actual exit handler, replacing Electron startup and the external
  // login process. Provider resolution and login-command selection stay real.
  const ts = require('typescript');
  const source = ts.createSourceFile('index.ts', fs.readFileSync(path.join(__dirname, '../src/main/index.ts'), 'utf8'), ts.ScriptTarget.Latest, true);
  const registration = source.statements.find((node) => ts.isExpressionStatement(node)
    && ts.isCallExpression(node.expression)
    && node.expression.expression.getText(source) === 'ptyManager.setExitHandler');
  assert.ok(registration, 'main registers the PTY exit handler');
  const js = ts.transpileModule(registration.getText(source), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
  }).outputText;
  let onExit;
  const loginSteps = [];
  const context = {
    ...deps,
    ...loadTs('src/shared/agentProvider.ts'), ...loadTs('src/shared/cliSetup.ts'),
    ptyManager: {
      ...deps.ptyManager, isCommandAvailable: () => true, forgetLookups: () => {},
      setExitHandler: (handler) => { onExit = handler; }
    },
    analytics: { track: () => {} },
    runLoginStep: (id) => loginSteps.push({ id, state: deps.pendingCliSetup.get(id).state })
  };
  new Function(...Object.keys(context), js)(...Object.values(context));
  onExit('pty-scope', 0);
  await new Promise(setImmediate);
  const setup = deps.pendingCliSetup.get('pty-scope');
  assert.equal(setup.state.phase, 'signin');
  assert.equal(setup.state.provider, 'codex', 'installer exit preserves the resolved provider');
  assert.equal(setup.opts.provider, 'codex');
  assert.equal(setup.state.loginCommand, 'codex-wrapper login');
  assert.deepEqual(loginSteps, [{ id: 'pty-scope', state: setup.state }]);
  assert.equal(deps.pendingInstallRelaunch.has('pty-scope'), false, 'installer continuation is consumed');
});

for (const continuation of ['pendingCliMissing', 'pendingInstallRelaunch', 'pendingCliSetup']) {
  test(`${continuation} recalculates memory scope after permission changes during setup`, async (t) => {
    // Keep CLI discovery local: the Node-version subprocess is outside this test.
    t.mock.method(loadTs('src/main/nodeInstall.ts'), 'detectNodeVersion', () => 'v24.0.0');
    const { deps, state, run, palace } = spawnHarness(t, ['claude']);
    deps.ptyManager.isCommandAvailable = (bin) => bin !== 'codex';
    const callerRemovals = ['REMOVE_ME'];
    assert.equal((await run({
      noAutoInstall: false,
      installNow: continuation !== 'pendingCliMissing',
      guidedSetup: continuation === 'pendingCliSetup',
      envKeysToRemove: callerRemovals
    })).ok, true);
    const pending = deps[continuation].get('pty-scope');
    assert.ok(pending, 'setup saved a continuation');
    if (continuation !== 'pendingCliMissing') {
      assert.deepEqual(MEMORY_KEYS.filter((key) => key in state.spawns[0].childEnv), [], 'installer is still denied memory');
    } else assert.equal(state.spawns.length, 0, 'missing-CLI card does not start a process');

    deps.readConfig().semanticMemoryProviders = ['codex'];
    deps.ptyManager.isCommandAvailable = () => true;
    deps.pendingCliSetup.delete('pty-scope');
    assert.equal((await run({ ...pending.opts, noAutoInstall: true, installNow: undefined, guidedSetup: undefined })).ok, true);
    const child = state.spawns.at(-1);
    assert.equal(child.childEnv.MEMPALACE_PALACE_PATH, palace, 'later start uses the new permission');
    assert.deepEqual(child.envKeysToRemove, ['REMOVE_ME'], 'only the caller removal survives');
    assert.deepEqual(callerRemovals, ['REMOVE_ME']);
    assert.deepEqual(pending.opts.envKeysToRemove, ['REMOVE_ME'], 'saved caller options stay unchanged');
  });
}
