'use strict';
/**
 * Agent-provider registry tests. Self-contained, no test framework — run with
 * `node test/agent-provider.test.cjs` (mirrors test/kg-core.test.cjs). The
 * registry lives in TypeScript (src/shared/agentProvider.ts), so we transpile it
 * and its two dependency-free command-group siblings with the bundled `typescript`
 * compiler into a temp dir and require the result. Exercises the copilot preset
 * (GitHub Copilot CLI) end to end: registration, command inference, the interactive
 * flag shape, and the model/resume passthrough — alongside the pre-existing codex
 * preset as a guard against regressions.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');

const SHARED = path.join(__dirname, '..', 'src', 'shared');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'agentprov-'));
for (const name of ['claudeCommands', 'codexCommands', 'grokCommands', 'agentProvider']) {
  const src = fs.readFileSync(path.join(SHARED, `${name}.ts`), 'utf8');
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  fs.writeFileSync(path.join(out, `${name}.js`), js, 'utf8');
}
const ap = require(path.join(out, 'agentProvider.js'));

let failures = 0;
function test(name, fn) {
  try { fn(); console.log(`  ✓ ${name}`); }
  catch (err) { failures++; console.log(`  ✗ ${name}\n     ${err && err.message}`); }
}

console.log('agent-provider registry tests');

test('copilot is a recognized, selectable provider', () => {
  assert.ok(ap.isAgentProvider('copilot'), 'isAgentProvider("copilot")');
  assert.ok(ap.AGENT_PROVIDER_PRESETS.some((p) => p.id === 'copilot'), 'preset registered');
});

test('inferAgentProvider maps the copilot binary (with path/flags) to copilot', () => {
  assert.strictEqual(ap.inferAgentProvider('copilot'), 'copilot');
  assert.strictEqual(ap.inferAgentProvider('/usr/local/bin/copilot --model gpt-5.4'), 'copilot');
});

test('copilot preset builds the documented interactive shape', () => {
  const p = ap.providerPreset('copilot');
  assert.strictEqual(p.defaultCommand, 'copilot', 'default command binary');
  assert.strictEqual(p.initialPromptFlag, '-i', 'prompt rides in via -i (interactive, runs the brief first)');
  assert.strictEqual(ap.autoModeFlagForProvider('copilot'), '--allow-all-tools --no-ask-user');
  assert.strictEqual(p.autoFlag, '--allow-all-tools --no-ask-user', 'autoFlag mirrors autoModeFlag');
});

test('only Copilot opts into existing directory arguments', () => {
  const presets = ap.AGENT_PROVIDER_PRESETS.filter((p) => p.existingDirectoryFlag);
  assert.deepStrictEqual(presets.map((p) => [p.id, p.existingDirectoryFlag]), [['copilot', '--add-dir']]);
});

test('copilot passes model + resume through, non-hiveAware, never auto-receives inbox', () => {
  const p = ap.providerPreset('copilot');
  assert.ok(p.supportsModel && p.modelFlag === '--model', 'model picker + --model');
  assert.strictEqual(p.resumeFlag, '--resume', 'session resume flag');
  assert.strictEqual(p.hiveAware, false, 'no Claude-only identity injection');
  assert.strictEqual(ap.canReceiveInbox('copilot'), false, 'no hook bridge to drain on idle → bounces');
  assert.strictEqual(ap.bridgeOf('copilot'), undefined, 'no hook/proxy bridge');
});

test('cursor is a recognized, selectable, god-eligible provider', () => {
  assert.ok(ap.isAgentProvider('cursor'), 'isAgentProvider("cursor")');
  assert.ok(ap.AGENT_PROVIDER_PRESETS.some((p) => p.id === 'cursor'), 'preset registered');
  assert.strictEqual(ap.canReceiveInbox('cursor'), true, 'interactive TUI can receive inbox');
});

test('inferAgentProvider maps cursor-agent (canonical) and agent (alias) to cursor', () => {
  assert.strictEqual(ap.inferAgentProvider('cursor-agent'), 'cursor');
  assert.strictEqual(ap.inferAgentProvider('/Users/me/.local/bin/cursor-agent --model gpt-5.6-luna-high'), 'cursor');
  assert.strictEqual(ap.inferAgentProvider('agent'), 'cursor');
});

test('cursor preset is interactive (no -p), uses force+trust auto flags, types seed into TUI', () => {
  const p = ap.providerPreset('cursor');
  assert.strictEqual(p.defaultCommand, 'cursor-agent', 'default command binary');
  assert.strictEqual(p.initialPromptFlag, undefined, 'no -p; stay interactive');
  assert.strictEqual(p.seedDelivery, 'type-into-tui', 'hive protocol typed after boot');
  assert.strictEqual(ap.autoModeFlagForProvider('cursor'), '--force --trust');
  assert.strictEqual(p.autoFlag, '--force --trust', 'autoFlag mirrors autoModeFlag');
  assert.strictEqual(p.recommendedOrchestratorModel, 'gpt-5.6-luna-high');
  assert.ok(p.supportsModel && p.modelFlag === '--model', 'model picker + --model');
  assert.strictEqual(p.resumeFlag, '--resume', 'session resume flag');
  assert.strictEqual(p.hiveAware, false, 'no Claude-only identity injection');
  assert.strictEqual(ap.bridgeOf('cursor'), undefined, 'no hook/proxy bridge yet');
});

test('maki is a recognized, selectable, god-eligible provider', () => {
  assert.ok(ap.isAgentProvider('maki'), 'isAgentProvider("maki")');
  assert.ok(ap.AGENT_PROVIDER_PRESETS.some((p) => p.id === 'maki'), 'preset registered');
  assert.strictEqual(ap.canReceiveInbox('maki'), true, 'interactive TUI can receive inbox');
  assert.strictEqual(ap.inferAgentProvider('maki'), 'maki');
  assert.strictEqual(ap.inferAgentProvider('/Users/me/.local/bin/maki --model anthropic/claude-sonnet-5'), 'maki');
});

test('maki preset stays interactive and takes the hive brief after `--`', () => {
  const p = ap.providerPreset('maki');
  assert.strictEqual(p.defaultCommand, 'maki', 'default command binary');
  assert.strictEqual(p.initialPromptFlag, '--', 'a prompt behind `--` is never read as a subcommand');
  assert.strictEqual(ap.autoModeFlagForProvider('maki'), '--yolo --disallowed-tools question', 'never stops to ask');
  assert.strictEqual(p.autoFlag, p.autoModeFlag, 'autoFlag mirrors autoModeFlag');
  assert.ok(p.supportsModel && p.modelFlag === '--model', 'model picker + --model');
  assert.strictEqual(p.recommendedOrchestratorModel, 'anthropic/claude-opus-5');
  assert.strictEqual(p.resumeFlag, '--resume', 'session resume flag');
  assert.strictEqual(p.hiveAware, false, 'no Claude-only identity injection');
  assert.strictEqual(ap.bridgeOf('maki'), undefined, 'no hook/proxy bridge yet');
});

test('maki never gets --yolo next to its own alias, which it refuses to start with', () => {
  assert.deepStrictEqual(ap.argsWithAutoModeFlag([], true, 'maki'), ['--yolo', '--disallowed-tools', 'question']);
  assert.deepStrictEqual(ap.argsWithAutoModeFlag([], false, 'maki'), []);
  for (const flag of ['--yolo', '--dangerously-skip-permissions']) {
    assert.deepStrictEqual(ap.argsWithAutoModeFlag([flag], true, 'maki'), [flag], flag);
  }
});

test('codex preset still resolves (no regression)', () => {
  assert.strictEqual(ap.inferAgentProvider('codex'), 'codex');
  assert.strictEqual(ap.providerPreset('codex').defaultCommand, 'codex');
});

test('gemini approval-mode values are explicit auto-mode stances', () => {
  for (const mode of ['default', 'auto_edit', 'yolo', 'plan', 'future_mode', '']) {
    assert.strictEqual(
      ap.hasAutoModeStance([`--approval-mode=${mode}`], 'gemini'),
      true,
      `--approval-mode=${mode}`
    );
  }
  assert.strictEqual(ap.hasAutoModeStance(['--approval-mode', 'plan'], 'gemini'), true);
});

test('gemini legacy yolo aliases are explicit auto-mode stances', () => {
  for (const alias of ['--yolo', '-y']) {
    assert.strictEqual(ap.hasAutoModeStance([alias], 'gemini'), true, alias);
    assert.deepStrictEqual(ap.argsWithAutoModeFlag([alias], true, 'gemini'), [alias], alias);
  }
});

test('auto-mode stance matching respects option identity and the argv terminator', () => {
  assert.strictEqual(ap.hasAutoModeStance(['--approval-mode-extra=plan'], 'gemini'), false);
  assert.strictEqual(ap.hasAutoModeStance(['--', '--approval-mode=plan'], 'gemini'), false);
  assert.strictEqual(ap.hasAutoModeStance(['--model', 'pro', '--', '--approval-mode=plan'], 'gemini'), false);
  assert.strictEqual(ap.hasAutoModeStance(['--approval-mode=plan', '--', 'hello'], 'gemini'), true);

  // Existing providers share the option-identity behavior without prefix matches.
  assert.strictEqual(ap.hasAutoModeStance(['--permission-mode=plan'], 'claude'), true);
  assert.strictEqual(ap.hasAutoModeStance(['--sandbox=read-only'], 'codex'), true);
  assert.strictEqual(ap.hasAutoModeStance(['--summarize'], 'copilot'), false);
});

test('gemini global auto-mode only fills an absent approval stance', () => {
  assert.deepStrictEqual(
    ap.argsWithAutoModeFlag(['--approval-mode=plan'], true, 'gemini'),
    ['--approval-mode=plan']
  );
  assert.deepStrictEqual(ap.argsWithAutoModeFlag([], true, 'gemini'), ['--approval-mode=yolo']);
});

if (failures > 0) {
  console.log(`\n${failures} test(s) failed`);
  process.exit(1);
}
console.log('\nAll agent-provider tests passed');
