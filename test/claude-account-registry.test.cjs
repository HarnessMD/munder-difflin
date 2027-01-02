'use strict';

// The list of Claude accounts, an agent's row, the account folders and the sign in
// state shown for each. Throwaway HOME and user data; nothing touches the real ~/.claude.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-registry-'));
process.env.HOME = home;
process.env.USERPROFILE = home;
delete process.env.CLAUDE_CONFIG_DIR;
assert.equal(os.homedir(), home, 'home redirect failed; refusing to run against the real home');
const electron = require.resolve('electron');
require.cache[electron] = { id: electron, filename: electron, loaded: true, exports: { app: { getPath: () => path.join(home, 'user-data') } } };

const userData = path.join(home, 'user data');
const { setOfficePaths } = loadTs('src/core/paths.ts');
setOfficePaths({ userData: () => userData, bundled: (n) => path.join(home, 'bundled', n) });
const shared = loadTs('src/shared/claudeAccounts.ts');
const cfg = loadTs('src/main/config.ts');
const files = loadTs('src/main/claudeAccountFiles.ts');
const { createAccountStatus } = loadTs('src/main/claudeAccountStatus.ts');
const { FLOOR_CONFIG_STRIP } = loadTs('src/main/floorArgs.ts');

test('a label is one clean line of at most 64 characters', () => {
  assert.equal(shared.cleanAccountLabel('  Work   account '), 'Work account');
  assert.equal(shared.cleanAccountLabel('a\nb\tc'), 'a b c');
  assert.equal(shared.cleanAccountLabel('ab‮cd​ef'), 'ab cd ef', 'bidi and zero width marks are removed');
  assert.equal(shared.cleanAccountLabel('x'.repeat(200)).length, 64);
  for (const bad of ['', '   ', '​‮', 5, null, undefined, {}]) assert.equal(shared.cleanAccountLabel(bad), null);
});

test('an id is random, valid, never made from the label, and never one already taken', () => {
  const id = shared.newAccountId(new Set());
  assert.match(id, /^acct-[0-9a-f]{8}$/);
  assert.ok(shared.isAccountId(id));
  assert.notEqual(shared.newAccountId(new Set()), shared.newAccountId(new Set()), 'two ids were the same');
  // A collision is retried, not returned.
  const seq = ['aa', 'aa', 'bb'];
  assert.equal(shared.newAccountId(new Set(['acct-aa']), () => seq.shift()), 'acct-bb');
  assert.throws(() => shared.newAccountId(new Set(['acct-aa']), () => 'aa'), /no free account id/);
});

test('the registry reducers return new objects and treat prototype names as names', () => {
  let reg = shared.withAccountAdded(undefined, 'work', 'Work');
  reg = shared.withAccountAdded(reg, 'home', 'Home');
  assert.deepEqual(reg, { work: { label: 'Work' }, home: { label: 'Home' } });
  assert.throws(() => shared.withAccountAdded(reg, 'work', 'Other'), /already exists/);
  assert.throws(() => shared.withAccountAdded(reg, 'new', 'WORK'), /Another account has that name/);
  assert.throws(() => shared.withAccountAdded(reg, 'new', '   '), /needs a name/);
  assert.throws(() => shared.withAccountAdded(reg, '../x', 'X'), /invalid account id/);
  assert.deepEqual(shared.withAccountRenamed(reg, 'home', 'Personal').home, { label: 'Personal' });
  assert.throws(() => shared.withAccountRenamed(reg, 'home', 'work'), /Another account has that name/);
  assert.throws(() => shared.withAccountRenamed(reg, 'constructor', 'X'), /No such account/);
  assert.deepEqual(Object.keys(shared.withAccountRemoved(reg, 'work')), ['home']);
  assert.throws(() => shared.withAccountRemoved(reg, 'toString'), /No such account/);
  assert.equal(Object.keys(reg).length, 2, 'the input is not changed');
});

test('a damaged registry never reaches a path or a screen', () => {
  const reg = shared.sanitizeAccountRegistry({ work: { label: 'Work' }, '../x': { label: 'X' }, con: { label: 'C' }, ok: { label: '' }, bad: 5, n: null });
  assert.deepEqual(reg, { work: { label: 'Work' } });
  assert.deepEqual(shared.sanitizeAccountRegistry([1, 2]), {});
  assert.deepEqual(shared.sanitizeAccountRegistry('x'), {});
});

test('an agent row: set, replace, remove; prototype and bad names are refused or plain keys', () => {
  let rows = shared.withAgentAccount(undefined, 'a1', 'work');
  rows = shared.withAgentAccount(rows, 'a2', 'work');
  rows = shared.withAgentAccount(rows, 'a1', 'home');
  assert.deepEqual(rows, { a2: 'work', a1: 'home' });
  assert.deepEqual(shared.agentsUsingAccount(rows, 'work'), ['a2']);
  assert.deepEqual(shared.withAgentAccount(rows, 'a1', null), { a2: 'work' });
  // "__proto__" is a legal agent id by the hive's rule: it must become an own key, not change a prototype.
  const odd = shared.withAgentAccount(undefined, '__proto__', 'work');
  assert.equal(Object.hasOwn(odd, '__proto__'), true);
  assert.equal(Object.getPrototypeOf(odd), Object.prototype);
  assert.equal({}.work, undefined, 'Object.prototype was not polluted');
  for (const bad of ['', 'a/b', '../x', 'x'.repeat(200), 5, null]) assert.throws(() => shared.withAgentAccount(undefined, bad, 'work'), /invalid agent id/);
  assert.throws(() => shared.withAgentAccount(undefined, 'a1', '../x'), /invalid account id/);
});

test('config setters: create, rename, bind, refuse removal while used, remove', () => {
  const made = cfg.createClaudeAccount('Acme client (John)', new Set());
  assert.match(made.id, /^acct-[0-9a-f]{8}$/);
  assert.equal(made.id.includes('acme') || made.id.includes('john'), false, 'the label is in the folder name');
  assert.deepEqual(made.config.claudeAccounts, { [made.id]: { label: 'Acme client (John)' } });
  const id = made.id;
  cfg.renameClaudeAccount(id, 'Work (EU)');
  assert.equal(cfg.readConfig().claudeAccounts[id].label, 'Work (EU)');
  assert.throws(() => cfg.setAgentClaudeAccount('a1', 'nope'), /No such account/);
  assert.throws(() => cfg.setAgentClaudeAccount('a1', 'constructor'), /No such account/);
  cfg.setAgentClaudeAccount('a1', id);
  assert.deepEqual(cfg.readConfig().agentClaudeAccount, { a1: id });
  assert.throws(() => cfg.assertAccountRemovable(id), /1 agent uses this account/);
  assert.throws(() => cfg.removeClaudeAccount(id), /1 agent uses this account/);
  assert.throws(() => cfg.assertAccountRemovable('acct-00000000'), /No such account/);
  cfg.setAgentClaudeAccount('a1', null);
  assert.equal(cfg.readConfig().agentClaudeAccount, undefined, 'the last row removes the key');
  assert.throws(() => cfg.removeClaudeAccount(id, ['runner']), /1 agent uses this account/);
  cfg.assertAccountRemovable(id);
  assert.ok(cfg.readConfig().claudeAccounts[id], 'the check alone removed the account');
  cfg.removeClaudeAccount(id);
  assert.equal(cfg.readConfig().claudeAccounts, undefined);
  assert.throws(() => cfg.removeClaudeAccount('../x'), /No such account/);
});

test('a floor does not inherit the registry', () => {
  assert.ok(FLOOR_CONFIG_STRIP.includes('claudeAccounts'));
  assert.ok(FLOOR_CONFIG_STRIP.includes('agentClaudeAccount'));
});

test('the account folder is made owner-only, listed, and removed only when it is really inside the accounts folder', { skip: process.platform === 'win32' }, () => {
  const dir = files.ensureAccountFolder(userData, 'work');
  assert.equal(dir, path.join(userData, 'claude-accounts', 'work'));
  assert.equal(fs.statSync(dir).mode & 0o777, 0o700);
  assert.equal(fs.statSync(path.dirname(dir)).mode & 0o777, 0o700);
  assert.equal(files.ensureAccountFolder(userData, '../x'), null);
  assert.deepEqual([...files.accountIdsOnDisk(userData)], ['work']);
  // A folder made by hand with capitals still holds its name: on a disk that ignores case it is the same folder.
  fs.mkdirSync(path.join(userData, 'claude-accounts', 'Hand-Made'));
  assert.ok(files.accountIdsOnDisk(userData).has('hand-made'));
  fs.rmdirSync(path.join(userData, 'claude-accounts', 'Hand-Made'));
  fs.writeFileSync(path.join(dir, '.claude.json'), '{}');
  assert.deepEqual(files.removeAccountFolder(userData, 'work'), { ok: true });
  assert.equal(fs.existsSync(dir), false);
  assert.deepEqual(files.removeAccountFolder(userData, 'work'), { ok: true }, 'removing a missing folder is fine');
  assert.equal(files.removeAccountFolder(userData, '../x').ok, false);
  // A link planted in the accounts folder must not send the delete elsewhere.
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'md-outside-'));
  fs.writeFileSync(path.join(outside, 'keep.txt'), 'x');
  fs.symlinkSync(outside, path.join(userData, 'claude-accounts', 'planted'));
  assert.deepEqual(files.removeAccountFolder(userData, 'planted'), { ok: true });
  assert.equal(fs.existsSync(path.join(outside, 'keep.txt')), true, 'the link\'s target was deleted');
  assert.equal(fs.existsSync(path.join(userData, 'claude-accounts', 'planted')), false, 'the link itself is removed');
});

test('sign in state: only a state and a plan; a key or another folder is not "signed in"', () => {
  const dir = path.join(userData, 'claude-accounts', 'work');
  const st = (o, plan = null) => shared.accountSignIn(shared.parseIdentityStatus(o === null ? null : JSON.stringify(o)), dir, plan);
  assert.deepEqual(st(null), { state: 'unknown', plan: null });
  assert.deepEqual(st({ loggedIn: false, authMethod: 'none', apiProvider: 'firstParty' }), { state: 'signed-out', plan: null });
  assert.deepEqual(st({ loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty', configDirectory: dir }, 'max'), { state: 'signed-in', plan: 'max' });
  assert.equal(st({ loggedIn: true, authMethod: 'api_key', apiProvider: 'firstParty', apiKeySource: 'ANTHROPIC_API_KEY' }).state, 'other');
  assert.equal(st({ loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty', configDirectory: '/elsewhere/.claude' }).state, 'other');
});

test('the status is asked once at a time, kept a minute, and never carries the address', async () => {
  let t = 0; let asks = 0; let release;
  const text = JSON.stringify({ loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty', email: 'person@example.com', orgName: 'Secret Org', subscriptionType: 'pro' });
  const gate = new Promise((r) => { release = r; });
  const svc = createAccountStatus({
    now: () => t,
    dir: (id) => (id === 'work' ? path.join(userData, 'claude-accounts', 'work') : null),
    ask: async () => { asks++; await gate; return text; }
  });
  const a = svc.read('work'); const b = svc.read('work');
  release();
  const [ra, rb] = await Promise.all([a, b]);
  assert.equal(asks, 1, 'two reads at once asked twice');
  assert.deepEqual(ra, { state: 'signed-in', plan: 'pro' });
  assert.equal(JSON.stringify([ra, rb]).includes('example.com') || JSON.stringify([ra, rb]).includes('Secret'), false);
  await svc.read('work'); assert.equal(asks, 1, 'asked again inside a minute');
  t += 61_000; await svc.read('work'); assert.equal(asks, 2);
  await svc.read('work', true); assert.equal(asks, 3, 'fresh did not ask');
  assert.deepEqual(await svc.read('../x'), { state: 'unknown', plan: null });
  assert.equal(asks, 3, 'an id that is not an account was asked');
});

test('an unknown answer is asked again sooner than a known one, and an error is unknown', async () => {
  let t = 0; let asks = 0; let mode = 'throw';
  const svc = createAccountStatus({ now: () => t, dir: () => '/x', ask: async () => { asks++; if (mode === 'throw') throw new Error('boom'); return JSON.stringify({ loggedIn: false }); } });
  assert.deepEqual(await svc.read('work'), { state: 'unknown', plan: null });
  await svc.read('work'); assert.equal(asks, 1);
  t += 6_000; mode = 'ok';
  assert.equal((await svc.read('work')).state, 'signed-out'); assert.equal(asks, 2);
});

test('an answer in flight when an account is removed is not kept under that name', async () => {
  let asks = 0; let release; const gate = new Promise((r) => { release = r; });
  const svc = createAccountStatus({
    dir: () => '/x',
    ask: async () => { asks++; if (asks === 1) await gate; return JSON.stringify({ loggedIn: false }); }
  });
  const first = svc.read('acct-aa');
  svc.forget('acct-aa');
  release();
  await first;
  await svc.read('acct-aa');
  assert.equal(asks, 2, 'the removed name was answered from what was in flight');
});
