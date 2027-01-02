'use strict';

// A per-agent Claude account is a config dir the app owns. These cover the pure
// rules: which ids are accepted, where the dir is, which variables are blanked so
// the account's own login is the one in use, and how the identity check reads
// `claude auth status --json`. Nothing here touches a real ~/.claude.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const {
  isAccountId, claudeAccountDir, claudeAccountEnv,
  parseIdentityStatus, identityMismatch
} = loadTs('src/shared/claudeAccounts.ts');
const { buildPtyEnv } = loadTs('src/main/ptyEnv.ts');
const { customSecretEnv } = loadTs('src/shared/customSecrets.ts');
const { releaseClaudeSession } = loadTs('src/main/claudeSessionRelease.ts');
const { FLOOR_CONFIG_STRIP } = loadTs('src/main/floorArgs.ts');

const userData = path.join('/tmp', 'Application Support', 'munder difflin');

test('account ids are short lowercase slugs', () => {
  for (const ok of ['work', 'personal-2', 'a', 'a1b2', 'x'.repeat(32)]) assert.equal(isAccountId(ok), true, ok);
  for (const bad of ['', 'Work', 'a b', '../x', 'a/b', 'a\\b', '.', '..', '-a', 'a_b', 'é', 'x'.repeat(33), 'a\0b', 'a\n', 42, null, undefined, {}]) {
    assert.equal(isAccountId(bad), false, JSON.stringify(bad));
  }
});

test('Windows device names are not account ids', () => {
  for (const bad of ['con', 'prn', 'aux', 'nul', 'com1', 'com9', 'lpt1', 'lpt9']) assert.equal(isAccountId(bad), false, bad);
  assert.equal(isAccountId('console'), true);
  assert.equal(isAccountId('com10'), true);
});

test('the account dir is <userData>/claude-accounts/<id>, spaces kept', () => {
  assert.equal(claudeAccountDir(userData, 'work'), path.join(userData, 'claude-accounts', 'work'));
  assert.equal(claudeAccountDir(userData, '../x'), null);
  assert.equal(claudeAccountDir(userData, 'Work'), null);
  assert.equal(claudeAccountDir('', 'work'), null);
});

test('the account env sets the dir and blanks every identity variable, present or not', () => {
  const dir = path.join(userData, 'claude-accounts', 'work');
  const env = claudeAccountEnv(dir, {});
  assert.equal(env.CLAUDE_CONFIG_DIR, dir);
  for (const k of [
    'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN', 'CLAUDE_CODE_OAUTH_REFRESH_TOKEN',
    'ANTHROPIC_PROFILE', 'ANTHROPIC_BASE_URL', 'ANTHROPIC_CUSTOM_HEADERS', 'AWS_BEARER_TOKEN_BEDROCK',
    'CLAUDE_CODE_USE_BEDROCK', 'CLAUDE_CODE_USE_VERTEX', 'CLAUDE_CODE_USE_FOUNDRY', 'CLAUDE_CODE_USE_MANTLE',
    'CLAUDE_CODE_USE_ANTHROPIC_AWS', 'CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD', 'CLAUDE_CODE_USE_GATEWAY',
    'CLAUDE_CODE_CUSTOM_OAUTH_URL', 'CLAUDE_CODE_SESSION_ACCESS_TOKEN'
  ]) assert.equal(env[k], '', k);
});

test('any other ANTHROPIC_ credential in the ambient env is blanked; model and log choices stay', () => {
  const env = claudeAccountEnv('/d', {
    ANTHROPIC_SOMETHING_NEW_KEY: 'k', ANTHROPIC_MODEL: 'm', ANTHROPIC_DEFAULT_OPUS_MODEL: 'o', ANTHROPIC_DEFAULT_OPUS_MODEL_NAME: 'n', ANTHROPIC_BETAS: 'b', ANTHROPIC_LOG: 'debug', PATH: '/bin'
  });
  assert.equal(env.ANTHROPIC_SOMETHING_NEW_KEY, '');
  assert.equal('ANTHROPIC_MODEL' in env, false);
  assert.equal('ANTHROPIC_DEFAULT_OPUS_MODEL' in env, false);
  assert.equal('ANTHROPIC_DEFAULT_OPUS_MODEL_NAME' in env, false);
  assert.equal('ANTHROPIC_BETAS' in env, false);
  assert.equal('ANTHROPIC_LOG' in env, false);
  assert.equal('PATH' in env, false);
});

test('on Windows an inherited variable is blanked under the spelling it has', () => {
  const env = claudeAccountEnv('C:\\d', { Anthropic_Api_Key: 'k' }, 'win32');
  assert.equal(env.Anthropic_Api_Key, '');
  assert.equal(env.ANTHROPIC_API_KEY, '');
});

test('on Windows every spelling of CLAUDE_CONFIG_DIR points at the account', () => {
  const env = claudeAccountEnv('C:\\acct', { Claude_Config_Dir: 'C:\\other' }, 'win32');
  assert.equal(env.Claude_Config_Dir, 'C:\\acct');
  assert.equal(env.CLAUDE_CONFIG_DIR, 'C:\\acct');
});

test('the env builder is idempotent', () => {
  const once = claudeAccountEnv('/d', { ANTHROPIC_API_KEY: 'k' });
  assert.deepEqual(claudeAccountEnv('/d', { ...once }), once);
});

test('the pty env keeps the blanks even for variables it normally passes through', () => {
  const parent = { CLAUDE_CODE_OAUTH_TOKEN: 'secret', ANTHROPIC_API_KEY: 'k', HOME: '/h' };
  const agent = claudeAccountEnv('/d', parent);
  const child = buildPtyEnv(parent, '/bin', agent, 'linux');
  assert.equal(child.CLAUDE_CODE_OAUTH_TOKEN, '');
  assert.equal(child.ANTHROPIC_API_KEY, '');
  assert.equal(child.CLAUDE_CONFIG_DIR, '/d');
});

test('a blanked name is not re-added by a custom secret', () => {
  const env = claudeAccountEnv('/d', {});
  const out = customSecretEnv(['CLAUDE_CODE_OAUTH_TOKEN', 'MY_TOKEN'], () => 'v', env);
  assert.equal('CLAUDE_CODE_OAUTH_TOKEN' in out, false);
});

const status = (o) => JSON.stringify({
  loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty', configDirectory: '/d', projectsDirectory: '/d/projects',
  email: 'someone@example.com', orgName: 'Acme', ...o
});

test('the status parser keeps the identity-free fields and drops email and org', () => {
  const s = parseIdentityStatus(status({ apiKeySource: 'apiKeyHelper' }));
  assert.deepEqual(s, { loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty', apiKeySource: 'apiKeyHelper', configDirectory: '/d' });
  assert.equal(JSON.stringify(s).includes('example.com'), false);
  assert.equal(JSON.stringify(s).includes('Acme'), false);
});

test('the status parser says null for anything it cannot read', () => {
  for (const bad of [null, '', 'not json', '[]', '{"loggedIn":"yes"}', '{}']) assert.equal(parseIdentityStatus(bad), null, String(bad));
});

test('a logged-in status on the wrong identity is refused, naming the cause but never the user', () => {
  const dir = '/d';
  const bad = [
    status({ authMethod: 'api_key', apiKeySource: 'ANTHROPIC_API_KEY' }),
    status({ authMethod: 'api_key_helper', apiKeySource: 'apiKeyHelper' }),
    status({ authMethod: 'third_party', apiProvider: 'bedrock' }),
    status({ apiProvider: 'vertex' }),
    status({ configDirectory: '/elsewhere' })
  ];
  for (const b of bad) {
    const reason = identityMismatch(parseIdentityStatus(b), dir);
    assert.equal(typeof reason, 'string', b);
    assert.equal(reason.includes('example.com') || reason.includes('Acme'), false);
  }
});

test('a Console login\'s own managed key is the account\'s login, not a leak', () => {
  assert.equal(identityMismatch(parseIdentityStatus(status({ authMethod: 'api_key', apiKeySource: '/login managed key' })), '/d'), null);
});

test('a status with no configDirectory is not refused for it, and a spelling of the same folder matches', () => {
  const noDir = JSON.stringify({ loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty' });
  assert.equal(identityMismatch(parseIdentityStatus(noDir), '/d'), null);
  assert.equal(identityMismatch(parseIdentityStatus(status({ configDirectory: '/d/' })), '/d'), null);
  assert.equal(identityMismatch(parseIdentityStatus(status({ configDirectory: 'C:\\Users\\Me\\acct' })), 'c:\\users\\me\\acct', 'win32'), null);
});

test('a logged-in account, a signed-out account and an unreadable answer are not refused', () => {
  assert.equal(identityMismatch(parseIdentityStatus(status({})), '/d'), null);
  // oauth_token is what a token env var reports, and the string a real claude.ai login reports is not confirmed: never refuse on it alone.
  assert.equal(identityMismatch(parseIdentityStatus(status({ authMethod: 'oauth_token' })), '/d'), null);
  assert.equal(identityMismatch(parseIdentityStatus(status({ loggedIn: false, authMethod: 'none' })), '/d'), null);
  assert.equal(identityMismatch(null, '/d'), null);
});

test('the per-agent account row stays in its hive and does not move to a floor', () => {
  assert.ok(FLOOR_CONFIG_STRIP.includes('agentClaudeAccount'));
});

test('stopping a background session runs claude in the account\'s env and keeps the rest of the environment',
  { skip: process.platform === 'win32' ? 'uses a shell script as the claude binary' : false },
  async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'md-acct-'));
    try {
      const dir = path.join(root, 'my accounts', 'work');
      const sid = 'bbbbbbbb-0000-4000-8000-000000000002';
      fs.mkdirSync(path.join(dir, 'jobs', 'one'), { recursive: true });
      fs.writeFileSync(path.join(dir, 'jobs', 'one', 'state.json'), JSON.stringify({ sessionId: sid, state: 'running', daemonShort: 'abc123' }));
      const seen = path.join(root, 'seen.txt');
      const exe = path.join(root, 'fake claude.sh');
      // PATH must survive: an npm-installed claude is a node script found through it.
      fs.writeFileSync(exe, `#!/bin/sh\nprintf '%s|%s' "$CLAUDE_CONFIG_DIR" "$PATH" > "${seen}"\n`, { mode: 0o755 });
      const done = await releaseClaudeSession(sid, dir, exe, 500, { CLAUDE_CONFIG_DIR: dir });
      assert.deepEqual(done, ['stop abc123 ok']);
      assert.equal(fs.readFileSync(seen, 'utf8'), `${dir}|${process.env.PATH}`);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
