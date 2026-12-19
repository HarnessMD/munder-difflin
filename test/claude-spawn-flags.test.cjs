'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  claudeHelpListsRemoteControlSessionPrefix,
  slugRemoteControlSessionLabel,
  withClaudeRemoteControlSessionPrefix
} = loadTs('src/shared/claudeSpawnFlags.ts');

test('help without the flag means unsupported (Claude 2.1.83 shape)', () => {
  const help = 'Usage: claude [options]\n  --model <model>\n  --max-turns <n>\n';
  assert.equal(claudeHelpListsRemoteControlSessionPrefix(help), false);
  assert.equal(claudeHelpListsRemoteControlSessionPrefix(null), false);
  assert.equal(claudeHelpListsRemoteControlSessionPrefix(''), false);
});

test('help that lists the flag means supported', () => {
  const help = '  --remote-control-session-name-prefix <prefix>  Name Remote Control sessions\n';
  assert.equal(claudeHelpListsRemoteControlSessionPrefix(help), true);
});

test('slug keeps a readable token', () => {
  assert.equal(slugRemoteControlSessionLabel('Michael Scott'), 'Michael-Scott');
  assert.equal(slugRemoteControlSessionLabel('  Dev 1  '), 'Dev-1');
});

test('unsupported help never adds the flag (the crash we hit)', () => {
  const args = withClaudeRemoteControlSessionPrefix(['--model', 'opus'], 'Michael', 'Usage: claude');
  assert.ok(!args.includes('--remote-control-session-name-prefix'));
  assert.deepEqual(args, ['--model', 'opus']);
});

test('null help never risks the spawn', () => {
  const args = withClaudeRemoteControlSessionPrefix(
    ['--remote-control-session-name-prefix', 'host', '--model', 'opus'],
    'Michael',
    null
  );
  assert.deepEqual(args, ['--model', 'opus']);
});

test('supported help adds a slug once', () => {
  const help = 'flags: --remote-control-session-name-prefix <p>';
  const args = withClaudeRemoteControlSessionPrefix(['--model', 'opus'], 'Michael', help);
  assert.deepEqual(args, ['--model', 'opus', '--remote-control-session-name-prefix', 'Michael']);
  const again = withClaudeRemoteControlSessionPrefix(args, 'Jim', help);
  assert.deepEqual(again, args);
});
