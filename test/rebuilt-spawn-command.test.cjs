'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { rebuiltSpawnCommand, buildSpawnCommand } = loadTs('src/renderer/src/store/config.ts');
const { commandWithModel } = loadTs('src/shared/liveModel.ts');

// Rebuilding must not reinterpret posture, resume arguments, quoting or spacing.
const preservedCommands = [
  ['codex', 'codex --model old -a never -s workspace-write', 'codex --model new -a never -s workspace-write'],
  ['codex', 'codex -a never -s danger-full-access', 'codex -a never -s danger-full-access --model new'],
  ['codex', 'codex "--sandbox" read-only', 'codex "--sandbox" read-only --model new'],
  ['gemini', 'gemini --approval-mode=plan', 'gemini --approval-mode=plan --model new'],
  ['claude', 'claude --permission-mode plan', 'claude --permission-mode plan --model new'],
  ['codex', 'codex resume --all session-old', 'codex resume --all session-old --model new'],
  ['codex', 'codex --profile resume', 'codex --profile resume --model new'],
  ['codex', 'codex\t--model old  --profile "work team" -- "--model literal"', 'codex\t--model new  --profile "work team" -- "--model literal"']
];

for (const autoMode of [false, true]) {
  const cfg = { defaultCommand: 'claude --verbose', autoMode };
  for (const [provider, previous, expected] of preservedCommands) {
    test(`preserves saved arguments with autoMode=${autoMode}: ${previous}`, () => {
      assert.equal(rebuiltSpawnCommand(previous, provider, cfg, 'new', provider), expected);
    });
  }
}

test('provider change builds the new provider command without old arguments', () => {
  const cfg = { defaultCommand: 'claude --verbose', autoMode: true };
  const actual = rebuiltSpawnCommand('claude --model old --permission-mode plan', 'claude', cfg, 'new', 'codex');
  assert.equal(actual, buildSpawnCommand(cfg, 'new', 'codex'));
  assert.equal(actual, 'codex --model new -a never -s workspace-write');
});

for (const previous of [undefined, '', ' \t ']) {
  test(`missing or blank saved command uses buildSpawnCommand: ${JSON.stringify(previous)}`, () => {
    const cfg = { defaultCommand: 'claude --verbose', autoMode: false };
    const actual = rebuiltSpawnCommand(previous, 'claude', cfg, 'new', 'claude');
    assert.equal(actual, buildSpawnCommand(cfg, 'new', 'claude'));
    assert.equal(actual, 'claude --verbose --model new');
  });
}

test('provider without a model flag keeps its saved command', () => {
  const previous = 'my-agent --profile "work team" --sandbox read-only';
  assert.equal(rebuiltSpawnCommand(previous, 'custom', {
    defaultCommand: 'different-agent', autoMode: true
  }, 'new', 'custom'), previous);
});

for (const [model, expected] of [
  ['-new', 'codex --model=-new -a never -s workspace-write'],
  ['new model', 'codex --model "new model" -a never -s workspace-write'],
  ['-new model', 'codex --model old -a never -s workspace-write'],
  ['', 'codex --model old -a never -s workspace-write']
]) {
  test(`inherits commandWithModel behavior for model ${JSON.stringify(model)}`, () => {
    const previous = 'codex --model old -a never -s workspace-write';
    const actual = rebuiltSpawnCommand(previous, 'codex', {
      defaultCommand: 'claude', autoMode: false
    }, model, 'codex');
    assert.equal(actual, commandWithModel(previous, model, 'codex'));
    assert.equal(actual, expected);
  });
}
