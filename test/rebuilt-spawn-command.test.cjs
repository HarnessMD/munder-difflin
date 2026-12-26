'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { rebuiltSpawnCommand, buildSpawnCommand } = loadTs('src/renderer/src/store/config.ts');
const { commandWithModel, commandWithoutModel, modelInCommand } = loadTs('src/shared/liveModel.ts');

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
  ['-new model', 'codex --model old -a never -s workspace-write']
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

for (const provider of ['claude', 'codex']) {
  const cases = [
    ['--model old -s workspace-write', '-s workspace-write'],
    ['--model=old -s workspace-write', '-s workspace-write'],
    ['--model old --model=new -s workspace-write', '-s workspace-write'],
    ['--model "old model" -s workspace-write', '-s workspace-write'],
    ['--model old\t--profile "work team"  -- "--model literal"', '--profile "work team"  -- "--model literal"'],
    ['-- --model old', '-- --model old'],
    ['--profile "work team"\t -s workspace-write', '--profile "work team"\t -s workspace-write'],
    ['"--model" old', '"--model" old'],
    ['--model --profile work', '--profile work'],
    ['--model old -- --model positional', '-- --model positional'],
    ['--profile work --model old', '--profile work']
  ];
  if (provider === 'codex') cases.push(
    ['-m old -s workspace-write', '-s workspace-write'],
    ['-m old --model=new -s workspace-write', '-s workspace-write']
  );
  else cases.push(['-m old', '-m old']);
  for (const [args, remaining] of cases) {
    const line = `${provider} ${args}`;
    // Removing a span consumes its preceding separator; other text is verbatim.
    const expected = `${provider}${args.startsWith('--model old\t') ? '\t' : ' '}${remaining}`;
    test(`CLI default removes only model spans: ${line}`, () => {
      assert.equal(rebuiltSpawnCommand(line, provider, {
        defaultCommand: 'claude', autoMode: true
      }, '', provider), expected);
      assert.equal(commandWithoutModel(line, provider), expected);
      assert.equal(rebuiltSpawnCommand(line, provider, {
        defaultCommand: 'claude', autoMode: false
      }, ' \t ', provider), expected);
    });
    test(`empty commandWithModel still preserves: ${line}`, () => {
      assert.equal(commandWithModel(line, '', provider), line);
      assert.equal(commandWithModel(line, undefined, provider), line);
    });
  }
  test(`an unstored command model survives a rename, but an explicit default clears it: ${provider}`, () => {
    const line = `${provider} --model "hand typed model" --profile work`;
    const initialModel = modelInCommand(line, provider);
    const cfg = { defaultCommand: 'claude', autoMode: false };
    assert.equal(rebuiltSpawnCommand(line, provider, cfg, initialModel ?? '', provider), line);
    assert.equal(rebuiltSpawnCommand(line, provider, cfg, '', provider), `${provider} --profile work`);
  });
}

test('removing no model preserves every byte, including outer whitespace', () => {
  const line = ' \tcodex\t--profile "work team"  -- --model old \t';
  assert.equal(commandWithoutModel(line, 'codex'), line);
  assert.equal(rebuiltSpawnCommand(line, 'codex', {}, '', 'codex'), line);
  assert.equal(commandWithoutModel('  custom --model old\t', 'custom'), '  custom --model old\t');
  assert.equal(commandWithoutModel(undefined, 'codex'), '');
});

test('Kimi shares the documented short model flag; unrelated short flags survive', () => {
  assert.equal(commandWithoutModel('kimi -m old --model=new --profile work', 'kimi'), 'kimi --profile work');
  assert.equal(commandWithModel('kimi -m old --profile work', 'new', 'kimi'), 'kimi --model new --profile work');
  assert.equal(commandWithoutModel('claude -m old --model new', 'claude'), 'claude -m old');
});
