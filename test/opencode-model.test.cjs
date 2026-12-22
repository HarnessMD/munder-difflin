'use strict';
// OpenCode (#703): interactive 2.x `opencode` rejects `--model`/`-m` and attaches
// to a shared background service unless `--standalone` is passed; 1.x accepts
// `--model`/`-m` and has no `--standalone`. Move `--model`/`-m` into
// `OPENCODE_CONFIG_CONTENT` (`model`), keep `mini`/`run` intact, preserve BYOK
// key scoping, and add `--standalone` only when the CLI `--help` advertises it.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { buildWorkerLaunch, cloneEngine } = loadTs('src/main/workerLaunch.ts');
const {
  normalizeProviderScopedModel,
  firstOpenCodeSubcommand,
  hasModelFlag,
  stripOpenCodeModelFlags,
  buildByokAndOpenCodeEnv,
  withOpenCodeStandaloneArg
} = loadTs('src/shared/opencodeConfig.ts');
const {
  supportsOpenCodeStandalone,
  _resetStandaloneProbeCacheForTests
} = loadTs('src/main/opencodeProbe.ts');

const BACKEND_KEY_ENV = {
  anthropic: 'ANTHROPIC_API_KEY',
  openai: 'OPENAI_API_KEY',
  google: 'GEMINI_API_KEY',
  groq: 'GROQ_API_KEY',
  openrouter: 'OPENROUTER_API_KEY'
};

const ALL_KEYS = {
  anthropic: 'sk-ant-test',
  openai: 'sk-oai-test',
  google: 'sk-goog-test',
  groq: 'sk-groq-test',
  openrouter: 'sk-or-test'
};

test('strips --model, --model=, -m, and -m= for interactive opencode while keeping mini/run even after flags', () => {
  const m1 = stripOpenCodeModelFlags(['--model', 'openai/gpt-5.6-luna', '--auto']);
  assert.deepEqual(m1.args, ['--auto']);
  assert.equal(m1.model, 'openai/gpt-5.6-luna');

  const m2 = stripOpenCodeModelFlags(['-m', 'openai/gpt-5.6-luna', '--auto']);
  assert.deepEqual(m2.args, ['--auto']);
  assert.equal(m2.model, 'openai/gpt-5.6-luna');

  const m3 = stripOpenCodeModelFlags(['-m=openrouter/openai/gpt-5.2']);
  assert.deepEqual(m3.args, []);
  assert.equal(m3.model, 'openrouter/openai/gpt-5.2');

  const m4 = stripOpenCodeModelFlags(['--model=openai/gpt-6-luna']);
  assert.deepEqual(m4.args, []);
  assert.equal(m4.model, 'openai/gpt-6-luna');

  assert.equal(firstOpenCodeSubcommand(['--auto', 'mini', '--model', 'x']), 'mini');
  const mini = stripOpenCodeModelFlags(['--auto', 'mini', '--model', 'ollama/qwen3-next:80b']);
  assert.deepEqual(mini.args, ['--auto', 'mini', '--model', 'ollama/qwen3-next:80b']);
  assert.equal(mini.subcommand, 'mini');

  const run = stripOpenCodeModelFlags(['--auto', 'run', '-m', 'openai/gpt-5.6-luna', 'hi']);
  assert.deepEqual(run.args, ['--auto', 'run', '-m', 'openai/gpt-5.6-luna', 'hi']);
  assert.equal(run.subcommand, 'run');
});

test('hand-edited --model / -m on the command line wins over fallback model and normalizes provider case', () => {
  const res = buildByokAndOpenCodeEnv({
    provider: 'opencode',
    args: ['-m', 'OpenAI/gpt-5.6-luna', '--auto'],
    model: 'anthropic/claude-haiku-4-5',
    autoMode: true,
    backendKeyEnv: BACKEND_KEY_ENV,
    getKey: (b) => ALL_KEYS[b]
  });
  assert.deepEqual(res.args, ['--auto']);
  assert.equal(res.env.OPENAI_API_KEY, 'sk-oai-test');
  assert.equal(res.env.ANTHROPIC_API_KEY, undefined);

  const oc = JSON.parse(res.env.OPENCODE_CONFIG_CONTENT);
  assert.equal(oc.model, 'openai/gpt-5.6-luna');
  assert.deepEqual(oc.permission, { edit: 'allow', bash: 'allow', webfetch: 'allow' });
});

test('bare model id with no provider/ prefix never reaches OPENCODE_CONFIG_CONTENT.model', () => {
  assert.equal(normalizeProviderScopedModel('claude-opus-5-5'), undefined);
  assert.equal(normalizeProviderScopedModel('Anthropic/claude-haiku-4-5'), 'anthropic/claude-haiku-4-5');

  const res = buildByokAndOpenCodeEnv({
    provider: 'opencode',
    args: ['--model', 'claude-opus-5-5'],
    model: 'claude-opus-5-5',
    autoMode: false,
    backendKeyEnv: BACKEND_KEY_ENV,
    getKey: (b) => ALL_KEYS[b]
  });
  assert.deepEqual(res.args, []);
  const oc = JSON.parse(res.env.OPENCODE_CONFIG_CONTENT);
  assert.equal(oc.model, undefined);
});

test('buildWorkerLaunch respects -m on line so hand-edited -m wins over fallbackModel', () => {
  assert.equal(hasModelFlag(['-m', 'openai/gpt-5.6-luna']), true);
  assert.equal(hasModelFlag(['-m=openai/gpt-5.6-luna']), true);
  const launch = buildWorkerLaunch({
    requestCommand: 'opencode -m openai/gpt-5.6-luna',
    requestModel: 'openrouter/openai/gpt-5.2',
    defaultCommand: 'claude',
    autoMode: true
  });
  assert.equal(launch.bin, 'opencode');
  assert.deepEqual(launch.args, ['-m', 'openai/gpt-5.6-luna', '--auto']);
});

test('buildWorkerLaunch keeps --model for custom providers and chains opencode temp model into OPENCODE_CONFIG_CONTENT', () => {
  const custom = buildWorkerLaunch({
    requestCommand: 'my-cli --flag',
    requestProvider: 'custom',
    requestModel: 'foo/bar',
    defaultCommand: 'claude',
    autoMode: false
  });
  assert.deepEqual(custom.args, ['--flag', '--model', 'foo/bar']);

  const oc = buildWorkerLaunch({
    requestProvider: 'opencode',
    requestModel: 'openai/gpt-5.6-luna',
    defaultCommand: 'claude',
    autoMode: true
  });
  const envRes = buildByokAndOpenCodeEnv({
    provider: 'opencode',
    args: oc.args,
    autoMode: true,
    backendKeyEnv: BACKEND_KEY_ENV,
    getKey: (b) => ALL_KEYS[b]
  });
  assert.deepEqual(envRes.args, ['--auto']);
  assert.equal(hasModelFlag(envRes.args), false);
  assert.equal(JSON.parse(envRes.env.OPENCODE_CONFIG_CONTENT).model, 'openai/gpt-5.6-luna');
  assert.equal(envRes.env.OPENAI_API_KEY, 'sk-oai-test');
  assert.equal(envRes.env.ANTHROPIC_API_KEY, undefined);
});

test('cloneEngine strips -m X and -m=X only for opencode so requested model wins', () => {
  const spaced = cloneEngine(
    { model: 'openai/gpt-5.6-luna' },
    { command: 'opencode -m old/model --auto', provider: 'opencode', model: 'old/model' }
  );
  assert.equal(spaced.command, 'opencode --auto');
  assert.equal(spaced.model, 'openai/gpt-5.6-luna');

  const eq = cloneEngine(
    { model: 'openai/gpt-5.6-luna' },
    { command: 'opencode -m=old/model --auto', provider: 'opencode', model: 'old/model' }
  );
  assert.equal(eq.command, 'opencode --auto');
  assert.equal(eq.model, 'openai/gpt-5.6-luna');
});

test('non-opencode engines keep -m (e.g. python -m x) in both cloneEngine and buildWorkerLaunch', () => {
  const cloned = cloneEngine(
    { model: 'foo/bar' },
    { command: 'python -m my_agent --flag', provider: 'custom' }
  );
  assert.equal(cloned.command, 'python -m my_agent --flag');
  assert.equal(cloned.model, 'foo/bar');

  const launch = buildWorkerLaunch({
    requestCommand: 'python -m my_agent',
    requestProvider: 'custom',
    requestModel: 'foo/bar',
    defaultCommand: 'claude',
    autoMode: false
  });
  assert.equal(launch.bin, 'python');
  assert.deepEqual(launch.args, ['-m', 'my_agent', '--model', 'foo/bar']);
});

test('withOpenCodeStandaloneArg skips 1.x, mini, run, and --server', () => {
  assert.deepEqual(withOpenCodeStandaloneArg(['--auto'], true), ['--standalone', '--auto']);
  assert.deepEqual(withOpenCodeStandaloneArg(['--auto'], false), ['--auto']);
  assert.deepEqual(withOpenCodeStandaloneArg(['--auto', 'mini', '--model', 'x'], true, 'mini'), ['--auto', 'mini', '--model', 'x']);
  assert.deepEqual(withOpenCodeStandaloneArg(['--auto', 'run', 'hi'], true, 'run'), ['--auto', 'run', 'hi']);
  assert.deepEqual(withOpenCodeStandaloneArg(['--server', 'http://127.0.0.1:4096'], true), ['--server', 'http://127.0.0.1:4096']);
});

test('Windows .cmd shim probe runs via shell with NoDefaultCurrentDirectoryInExePath', async () => {
  _resetStandaloneProbeCacheForTests();
  let seen = null;
  const ok = await supportsOpenCodeStandalone(
    'C:\\Users\\me\\AppData\\Roaming\\npm\\opencode.cmd',
    { PATH: 'C:\\Windows\\System32' },
    {
      platform: 'win32',
      exec: async (command, args, opts) => {
        seen = { command, args, opts };
        return { stdout: '  --standalone  Run with a private server\n', stderr: '' };
      }
    }
  );
  assert.equal(ok, true);
  assert.equal(seen.opts.shell, true);
  assert.equal(seen.command, '"C:\\Users\\me\\AppData\\Roaming\\npm\\opencode.cmd" --help');
  assert.deepEqual(seen.args, []);
  assert.equal(seen.opts.env.NoDefaultCurrentDirectoryInExePath, '1');
});

test('probe does not cache failures/timeouts and re-probes when binary mtime changes', async (t) => {
  _resetStandaloneProbeCacheForTests();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oc-probe-cache-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const bin = path.join(dir, 'opencode');
  fs.writeFileSync(bin, '#!/bin/sh\necho "no standalone"\n', { mode: 0o755 });
  const t1 = new Date(1700000000000);
  fs.utimesSync(bin, t1, t1);

  let calls = 0;
  // 1) Transient timeout/error must NOT be cached
  const rErr = await supportsOpenCodeStandalone(bin, process.env, {
    exec: async () => { calls++; throw new Error('ETIMEDOUT'); }
  });
  assert.equal(rErr, false);
  assert.equal(calls, 1);

  // 2) Next call retries and completes cleanly as 1.x (false), which IS cached for t1
  const r1x = await supportsOpenCodeStandalone(bin, process.env, {
    exec: async () => { calls++; return { stdout: 'Usage: opencode\n', stderr: '' }; }
  });
  assert.equal(r1x, false);
  assert.equal(calls, 2);

  const r1xCached = await supportsOpenCodeStandalone(bin, process.env, {
    exec: async () => { calls++; return { stdout: '--standalone', stderr: '' }; }
  });
  assert.equal(r1xCached, false);
  assert.equal(calls, 2);

  // 3) Upgrading binary on disk updates mtime -> re-probes and detects 2.x --standalone
  const t2 = new Date(1700000010000);
  fs.utimesSync(bin, t2, t2);
  const r2x = await supportsOpenCodeStandalone(bin, process.env, {
    exec: async () => { calls++; return { stdout: '  --standalone\n', stderr: '' }; }
  });
  assert.equal(r2x, true);
  assert.equal(calls, 3);
});

test('probe uses caller spawn env (e.g. PATH needed by npm opencode script on packaged Mac)', async (t) => {
  _resetStandaloneProbeCacheForTests();
  if (process.platform === 'win32') return;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oc-probe-env-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const binDir = path.join(dir, 'extra-bin');
  fs.mkdirSync(binDir);
  const helper = path.join(binDir, 'md-fake-node');
  fs.writeFileSync(helper, '#!/bin/sh\necho "--standalone"\n', { mode: 0o755 });
  const fakeOc = path.join(dir, 'opencode');
  fs.writeFileSync(fakeOc, '#!/bin/sh\nmd-fake-node\n', { mode: 0o755 });

  // Without binDir in PATH, helper fails -> false (and not cached)
  const miss = await supportsOpenCodeStandalone(fakeOc, { PATH: '/usr/bin:/bin' });
  assert.equal(miss, false);

  // With binDir in the spawn env PATH, probe finds md-fake-node -> true
  const hit = await supportsOpenCodeStandalone(fakeOc, { PATH: `${binDir}:/usr/bin:/bin` });
  assert.equal(hit, true);
});

test('shared/opencodeConfig.ts stays pure (no node:* imports) and spawnAgent.ts wires probeEnv', () => {
  const sharedSrc = fs.readFileSync(path.resolve(__dirname, '../src/shared/opencodeConfig.ts'), 'utf8');
  assert.doesNotMatch(sharedSrc, /node:child_process|node:fs/);

  const spawnSrc = fs.readFileSync(path.resolve(__dirname, '../src/core/spawnAgent.ts'), 'utf8');
  assert.match(spawnSrc, /buildByokAndOpenCodeEnv\(/);
  assert.match(spawnSrc, /opts\.hive\.isGod \? cfg\.godModel : undefined/);
  assert.match(spawnSrc, /ptyManager\.childEnv\(opts\.env\)/);
  assert.match(spawnSrc, /supportsOpenCodeStandalone\([^\n]*probeEnv/);
  assert.match(spawnSrc, /withOpenCodeStandaloneArg\(/);
});
