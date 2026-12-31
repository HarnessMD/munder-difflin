'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  AGENT_PROVIDER_PRESETS,
  inferAgentProvider,
  isAgentProvider,
  providerPreset
} = loadTs('src/shared/agentProvider.ts');
const {
  buildSpawnCommand,
  decodeProviderModel,
  encodeProviderModel,
  modelProvidersForAgent,
  modelsForProvider,
  onboardingEngineChoices
} = loadTs('src/renderer/src/store/config.ts');

const autoConfig = { defaultCommand: 'claude', autoMode: true };

test('Kimi is a first-class inferred provider with autonomous defaults', () => {
  assert.equal(isAgentProvider('kimi'), true);
  assert.equal(inferAgentProvider('kimi --auto'), 'kimi');
  const preset = providerPreset('kimi');
  assert.equal(preset.defaultCommand, 'kimi');
  assert.equal(preset.autoFlag, '--auto');
  assert.equal(preset.supportsModel, true);
  assert.equal(preset.canReceiveInbox, false);
  assert.equal(preset.positionalInitialPrompt, undefined);
});

test('Gemini CLI has hooks, interactive seeding, resume, and current yolo mode', () => {
  assert.equal(isAgentProvider('gemini'), true);
  assert.equal(inferAgentProvider('/usr/local/bin/gemini --model pro'), 'gemini');
  const preset = providerPreset('gemini');
  assert.equal(preset.defaultCommand, 'gemini');
  assert.equal(preset.autoFlag, '--approval-mode=yolo');
  assert.equal(preset.supportsModel, true);
  assert.equal(preset.canReceiveInbox, true);
  assert.deepEqual(preset.bridge, { kind: 'hooks', shim: 'gemini' });
  assert.equal(preset.initialPromptFlag, '-i');
  assert.equal(preset.resumeFlag, '--resume');
  assert.equal(preset.installCommand, 'npm install -g @google/gemini-cli');
});

test('Grok is a first-class inferred provider with hooks, resume, and always-approve', () => {
  assert.equal(isAgentProvider('grok'), true);
  assert.equal(inferAgentProvider('/Users/test/.local/bin/grok --model grok-4.5'), 'grok');
  const preset = providerPreset('grok');
  assert.equal(preset.defaultCommand, 'grok');
  assert.equal(preset.autoFlag, '--permission-mode bypassPermissions');
  assert.equal(preset.supportsModel, true);
  assert.equal(preset.canReceiveInbox, true);
  assert.equal(preset.hookBridge, 'grok');
  assert.equal(preset.positionalInitialPrompt, true);
  assert.equal(preset.resumeFlag, '--resume');
});

test('Pi is a first-class inferred provider with hooks, positional bootstrap, and resume', () => {
  assert.equal(isAgentProvider('pi'), true);
  assert.equal(inferAgentProvider('pi --model anthropic/claude-sonnet-4-5'), 'pi');

  const preset = providerPreset('pi');
  assert.equal(preset.defaultCommand, 'pi');
  assert.equal(preset.canReceiveInbox, true);
  assert.deepEqual(preset.bridge, { kind: 'hooks', shim: 'pi' });
  assert.equal(preset.initialPromptFlag, undefined);
  assert.equal(preset.positionalInitialPrompt, true);
  assert.equal(preset.resumeFlag, '--session');
});

test('every non-hive-aware inbox provider declares exactly one bootstrap delivery path', () => {
  for (const preset of AGENT_PROVIDER_PRESETS) {
    if (preset.hiveAware || !preset.canReceiveInbox) continue;

    const deliveries = [
      typeof preset.initialPromptFlag === 'string' && preset.initialPromptFlag.length > 0,
      preset.positionalInitialPrompt === true,
      preset.seedDelivery !== undefined
    ].filter(Boolean).length;

    assert.equal(
      deliveries,
      1,
      `${preset.id} can receive hive inbox but declares ${deliveries} bootstrap delivery paths`
    );
  }
});

test('provider commands use matching models and equivalent bypass modes', () => {
  assert.equal(
    buildSpawnCommand(autoConfig, 'claude-sonnet-5', 'claude'),
    'claude --model claude-sonnet-5 --permission-mode bypassPermissions'
  );
  assert.equal(
    buildSpawnCommand(autoConfig, 'gpt-5.6-sol', 'codex'),
    'codex --model gpt-5.6-sol -a never -s workspace-write'
  );
  assert.equal(
    buildSpawnCommand(autoConfig, 'grok-4.5', 'grok'),
    'grok --model grok-4.5 --permission-mode bypassPermissions'
  );
  assert.equal(
    buildSpawnCommand(autoConfig, 'kimi-code/k3', 'kimi'),
    'kimi --model kimi-code/k3 --auto'
  );
  assert.equal(
    buildSpawnCommand(autoConfig, 'pro', 'gemini'),
    'gemini --model pro --approval-mode=yolo'
  );
});

test('a configured engine keeps its path and its own permission flags', () => {
  const codex = 'C:\\x\\codex.exe --sandbox read-only';
  assert.equal(buildSpawnCommand({ defaultCommand: codex, autoMode: true }), codex);
  assert.equal(buildSpawnCommand({ defaultCommand: codex, autoMode: false }, undefined, 'codex'), codex);
  assert.equal(
    buildSpawnCommand({ defaultCommand: '/opt/bin/gemini --approval-mode=plan', autoMode: true }, 'pro', 'gemini'),
    '/opt/bin/gemini --approval-mode=plan --model pro'
  );
});

test('auto mode does not add a second permission mode to a Claude command', () => {
  assert.equal(
    buildSpawnCommand({ defaultCommand: 'claude --permission-mode plan', autoMode: true }, undefined, 'claude'),
    'claude --permission-mode plan'
  );
});

test('auto mode still applies when the configured command states no permission', () => {
  assert.equal(
    buildSpawnCommand({ defaultCommand: '/opt/bin/codex --search', autoMode: true }, undefined, 'codex'),
    '/opt/bin/codex --search -a never -s workspace-write'
  );
});

test('picking a model replaces the model in the configured command', () => {
  assert.equal(
    buildSpawnCommand({ defaultCommand: 'claude --model old --verbose', autoMode: false }, 'new', 'claude'),
    'claude --model new --verbose'
  );
  assert.equal(
    buildSpawnCommand({ defaultCommand: 'codex -m old', autoMode: false }, 'new', 'codex'),
    'codex --model new'
  );
});

test('another engine is picked: its own command is used, without the configured flags', () => {
  assert.equal(
    buildSpawnCommand({ defaultCommand: 'C:\\x\\codex.exe --sandbox read-only', autoMode: true }, undefined, 'claude'),
    'claude --permission-mode bypassPermissions'
  );
  assert.equal(
    buildSpawnCommand({ defaultCommand: 'claude --permission-mode plan', autoMode: true }, undefined, 'codex'),
    'codex -a never -s workspace-write'
  );
});

test('plain commands, wrappers and model names with spaces are built as before', () => {
  assert.equal(buildSpawnCommand({ defaultCommand: 'codex', autoMode: true }), 'codex -a never -s workspace-write');
  assert.equal(buildSpawnCommand({ defaultCommand: '', autoMode: true }), 'claude --permission-mode bypassPermissions');
  const wrapper = { defaultCommand: 'my-claude.sh --team docs', autoMode: true };
  assert.equal(buildSpawnCommand(wrapper), 'my-claude.sh --team docs');
  assert.equal(buildSpawnCommand(wrapper, 'opus', 'custom'), 'my-claude.sh --team docs');
  assert.equal(
    buildSpawnCommand(wrapper, 'opus', 'claude'),
    'my-claude.sh --team docs --model opus --permission-mode bypassPermissions'
  );
  assert.equal(
    buildSpawnCommand(autoConfig, 'Gemini 3.1 Pro (High)', 'antigravity'),
    'agy --model "Gemini 3.1 Pro (High)" --dangerously-skip-permissions'
  );
});

test('model picker options stay provider-specific', () => {
  assert.equal(
    modelsForProvider('claude').find((model) => model.id === 'claude-opus-5')?.label,
    'Opus 5 · 1M'
  );
  assert.deepEqual(
    modelsForProvider('codex').map((model) => model.id),
    [
      undefined,
      'gpt-6-astra',
      'gpt-6.1-sol',
      'gpt-5.6-sol',
      'gpt-5.6-terra',
      'gpt-5.6-luna'
    ]
  );
  assert.deepEqual(
    modelsForProvider('grok').map((model) => model.id),
    [undefined, 'grok-4.6', 'grok-4.5']
  );
  assert.deepEqual(
    modelsForProvider('kimi').map((model) => model.id),
    [
      undefined,
      'kimi-code/k3',
      'kimi-code/kimi-for-coding',
      'kimi-code/kimi-for-coding-highspeed'
    ]
  );
  assert.deepEqual(
    modelsForProvider('gemini').map((model) => model.id),
    [undefined, 'auto', 'pro', 'flash', 'flash-lite']
  );
  assert.deepEqual(modelsForProvider('custom'), []);
});

test('Command Center model choices round-trip provider and model', () => {
  const encoded = encodeProviderModel('antigravity', 'Gemini 3.1 Pro (High)');
  assert.deepEqual(
    decodeProviderModel(encoded),
    { provider: 'antigravity', model: 'Gemini 3.1 Pro (High)' }
  );
  assert.deepEqual(
    decodeProviderModel(encodeProviderModel('kimi')),
    { provider: 'kimi', model: undefined }
  );
  assert.equal(decodeProviderModel('unknown:model'), null);
});

test('onboarding lists every engine — orchestrator-capable first, workers-only after, custom never', () => {
  // Issue #355: hiding Copilot from the onboarding engine step read as "not
  // supported at all". The step now SHOWS inbox-less engines as disabled
  // workers-only rows instead of omitting them, so the split must be exact:
  // selectable = the god-eligible set, workersOnly = everything a worker can
  // run but Michael cannot (custom stays hidden — it is not a preset engine).
  const { eligible, workersOnly } = onboardingEngineChoices();
  assert.deepEqual(
    eligible.map((preset) => preset.id),
    modelProvidersForAgent(true).map((preset) => preset.id),
    'selectable rows are exactly the god-eligible engines, same order'
  );
  assert.deepEqual(workersOnly.map((preset) => preset.id), ['kimi', 'copilot']);
  assert.ok(!eligible.concat(workersOnly).some((preset) => preset.id === 'custom'));
});

test('God only sees providers that can drain hive inbox messages', () => {
  // God-eligible = supportsModel && canReceiveInbox: kimi and copilot are
  // excluded (no inbox drain path), custom is excluded (no model picker).
  // Cursor is interactive (no -p) so it IS god-eligible.
  assert.deepEqual(
    modelProvidersForAgent(true).map((preset) => preset.id),
    ['claude', 'codex', 'grok', 'gemini', 'antigravity', 'qwen', 'opencode', 'crush', 'pi', 'cursor']
  );
  assert.deepEqual(
    modelProvidersForAgent(false).map((preset) => preset.id),
    ['claude', 'codex', 'grok', 'kimi', 'gemini', 'antigravity', 'qwen', 'opencode', 'crush', 'pi', 'copilot', 'cursor']
  );
});
