'use strict';

// An agent bound to a Claude account keeps its CLI files in the account's folder.
// The readers of those files (history, the cost fallback) have to look there, and
// still refuse a path outside the stores. Throwaway HOME and user data; nothing
// here touches the real ~/.claude.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-bound-'));
process.env.HOME = home;
process.env.USERPROFILE = home;
delete process.env.CLAUDE_CONFIG_DIR;
assert.equal(os.homedir(), home, 'home redirect failed; refusing to run against the real home');

const electron = require.resolve('electron');
require.cache[electron] = { id: electron, filename: electron, loaded: true, exports: { app: { getPath: () => path.join(home, 'user-data') } } };

const userData = path.join(home, 'user data');
const { setOfficePaths } = loadTs('src/core/paths.ts');
setOfficePaths({ userData: () => userData, bundled: (n) => path.join(home, 'bundled', n) });
const { writeConfig } = loadTs('src/main/config.ts');
const { accountDirForAgent, claudeEnvForAgent, claudeEnvForNextStart, noteBoundAccount } = loadTs('src/core/boundAccounts.ts');
const { HistoryService } = loadTs('src/main/historyService.ts');
const { readAgentUsage, resolveSessionCwd } = loadTs('src/main/transcript.ts');
const { withoutAccountKeys, ACCOUNT_SETTER_KEYS, accountIdFromRows } = loadTs('src/shared/claudeAccounts.ts');

const work = path.join(userData, 'claude-accounts', 'work');
const other = path.join(userData, 'claude-accounts', 'other');
const cwd = path.join(home, 'workspace', 'project');
const key = cwd.replace(/[^a-zA-Z0-9]/g, '-');
const SID = '11111111-2222-3333-4444-555555555555';
const line = (sid) => JSON.stringify({ type: 'assistant', sessionId: sid, cwd, timestamp: new Date().toISOString(), message: { role: 'assistant', model: 'claude-opus-5-5', content: [{ type: 'text', text: 'hi' }], usage: { input_tokens: 7, output_tokens: 3, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 } } }) + '\n';
// The fixture is written by hand at the CLI's own path, not through the resolver under test.
function writeTranscript(configDir, sid) {
  const dir = path.join(configDir, 'projects', key);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${sid}.jsonl`);
  fs.writeFileSync(file, line(sid));
  return file;
}

writeConfig({ agentClaudeAccount: { bound: 'work', constructorless: 'other' } });

test('an agent with no row uses the default account', () => {
  assert.equal(accountDirForAgent('nobody'), null);
  assert.equal(accountDirForAgent(undefined), null);
  const base = { A: '1' };
  assert.equal(claudeEnvForAgent('nobody', base), base);
});

test('a row resolves to the account folder; prototype names do not', () => {
  assert.equal(accountDirForAgent('bound'), work);
  for (const k of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) assert.equal(accountDirForAgent(k), null, k);
  assert.deepEqual(claudeEnvForAgent('bound', { A: '1' }), { A: '1', CLAUDE_CONFIG_DIR: work });
});

test('what the spawn recorded wins over the row (a clone runs on its source)', () => {
  noteBoundAccount('clone-1', other);
  assert.equal(accountDirForAgent('clone-1'), other);
  noteBoundAccount('clone-1', null);
  assert.equal(accountDirForAgent('clone-1'), null);
});

test('an agent that started on the default account stays there until its next start, whatever its row says now', () => {
  noteBoundAccount('started-plain', null);
  writeConfig({ agentClaudeAccount: { bound: 'work', 'started-plain': 'work' } });
  assert.equal(accountDirForAgent('started-plain'), null);
  noteBoundAccount('started-plain', work);
  assert.equal(accountDirForAgent('started-plain'), work);
});

test('only an agent\'s own row counts, never one inherited through the prototype', () => {
  const inherited = Object.create({ ghost: 'work' });
  assert.equal(accountIdFromRows(inherited, 'ghost'), null);
  assert.equal(accountIdFromRows({ own: 'work' }, 'own'), 'work');
  assert.equal(accountIdFromRows({ own: '../x' }, 'own'), null, 'a damaged row is not an id');
  assert.equal(accountIdFromRows({ constructor: 'work' }, 'constructor'), 'work', 'a plain key with a prototype name is a name like any other');
  assert.equal(accountIdFromRows(undefined, 'a'), null);
});

test('a bound agent\'s session is found in its account folder, and a default agent\'s is not', () => {
  const sid = '66666666-2222-3333-4444-555555555555';
  writeTranscript(work, sid);
  assert.equal(resolveSessionCwd(sid, claudeEnvForAgent('bound')), cwd);
  assert.equal(resolveSessionCwd(sid, claudeEnvForAgent('nobody')), null);
});

const deps = (facts, hook) => ({ agent: (id) => facts[id] ?? null, transcriptPath: (id) => hook[id], codexHomeFor: () => null, geminiHome: () => path.join(home, 'gemini') });

test('history finds a bound agent\'s transcript by session id in the account folder', () => {
  const file = writeTranscript(work, SID);
  const svc = new HistoryService(deps({ bound: { provider: 'claude', cwd, sessionId: SID } }, {}));
  const r = svc.resolve('bound');
  assert.equal(r.file && fs.realpathSync(r.file), fs.realpathSync(file));
});

test('history accepts the hook\'s transcript path inside the account folder', () => {
  const sid = '22222222-2222-3333-4444-555555555555';
  const file = writeTranscript(work, sid);
  const svc = new HistoryService(deps({ bound: { provider: 'claude', cwd, sessionId: sid } }, { bound: file }));
  assert.equal(fs.realpathSync(svc.resolve('bound').file), fs.realpathSync(file));
});

test('history still refuses a hook path inside another account\'s folder', () => {
  const sid = '33333333-2222-3333-4444-555555555555';
  const file = writeTranscript(other, sid);
  const svc = new HistoryService(deps({ bound: { provider: 'claude', cwd, sessionId: sid } }, { bound: file }));
  const r = svc.resolve('bound');
  assert.equal(r.file, undefined, 'read a transcript from another account');
});

test('a default agent does not see the account folder', () => {
  const sid = '44444444-2222-3333-4444-555555555555';
  writeTranscript(work, sid);
  const svc = new HistoryService(deps({ plain: { provider: 'claude', cwd, sessionId: sid } }, {}));
  assert.equal(svc.resolve('plain').file, undefined);
});

test('the cost fallback reads the account folder only when given the agent\'s env', () => {
  const sid = '55555555-2222-3333-4444-555555555555';
  writeTranscript(work, sid);
  const asDefault = readAgentUsage(cwd, { sessionId: sid });
  const asBound = readAgentUsage(cwd, { sessionId: sid, env: claudeEnvForAgent('bound') });
  assert.equal(asDefault.inputTokens, 0);
  // A first read may be pending (null) while the file is parsed in the background; read until it lands.
  let u = asBound; const t0 = Date.now();
  while (u === null && Date.now() - t0 < 3000) u = readAgentUsage(cwd, { sessionId: sid, env: claudeEnvForAgent('bound') });
  assert.equal(u && u.inputTokens, 7);
  assert.equal(u && u.outputTokens, 3);
});

test('a general config patch cannot carry the account keys', () => {
  const patch = { defaultModel: 'x', agentClaudeAccount: { a: 'b' }, claudeAccounts: { b: { label: 'B' } } };
  const out = withoutAccountKeys(patch);
  assert.deepEqual(out, { defaultModel: 'x' });
  assert.ok('agentClaudeAccount' in patch, 'the caller\'s object is not changed');
  assert.deepEqual([...ACCOUNT_SETTER_KEYS], ['agentClaudeAccount', 'claudeAccounts']);
  assert.equal(withoutAccountKeys(undefined), undefined);
});

test('the check before a restart looks where the NEXT start will: the row, not what the agent runs on now', () => {
  writeConfig({ agentClaudeAccount: { moved: 'work' } });
  noteBoundAccount('moved', other); // running on another account now
  assert.equal(claudeEnvForAgent('moved').CLAUDE_CONFIG_DIR, other);
  assert.equal(claudeEnvForNextStart('moved').CLAUDE_CONFIG_DIR, work);
  assert.equal(claudeEnvForNextStart('nobody').CLAUDE_CONFIG_DIR, undefined);
  const sid = '77777777-2222-3333-4444-555555555555';
  writeTranscript(work, sid);
  assert.equal(resolveSessionCwd(sid, claudeEnvForNextStart('moved')), cwd);
});
