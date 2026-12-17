'use strict';

// Plan limits are per Claude account. A bound agent's status line tick is its
// account's reading: kept apart from the default account's, and never shown as
// the engine's own (the chip, the orchestrator's roster and `md-limits` read that).

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-limits-'));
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
const { UsageLimits } = loadTs('src/main/usageLimits.ts');
const { accountIdForAgent, noteBoundAccount } = loadTs('src/core/boundAccounts.ts');
const { accountRefusalFor } = loadTs('src/shared/claudeAccounts.ts');
const { accountLimitsText } = loadTs('src/shared/claudeAccountLimitsText.ts');

const tick = (five, week) => ({ five_hour: { used_percentage: five, resets_at: 1_900_000_000 }, seven_day: { used_percentage: week, resets_at: 1_900_500_000 } });
const make = () => new UsageLimits({
  commandPath: (c) => (c === 'claude' ? '/bin/claude' : null),
  env: () => ({}),
  cwd: () => home,
  askClaudeAccount: async () => null
});
const claude = (snap) => snap.engines.find((e) => e.engine === 'claude');

test('an account\'s tick is kept for the account and not as the engine\'s reading', async () => {
  const l = make();
  l.noteClaudeAccountStatus('work', tick(34, 12));
  const mine = l.readClaudeAccount('work');
  assert.deepEqual(mine.windows.map((w) => [w.kind, w.usedPercent]), [['5h', 34], ['weekly', 12]]);
  assert.equal(typeof mine.asOf, 'number');
  const c = claude(await l.read());
  assert.equal(c.state, 'no-reading', 'the default account showed another account\'s numbers');
  assert.deepEqual(c.windows, []);
  assert.equal(c.fromAgent, null);
});

test('the default account and each account keep their own reading', async () => {
  const l = make();
  l.noteClaudeStatus('plain-agent', tick(80, 50));
  l.noteClaudeAccountStatus('work', tick(5, 1));
  l.noteClaudeAccountStatus('home', tick(60, 20));
  const c = claude(await l.read());
  assert.deepEqual(c.windows.map((w) => w.usedPercent), [80, 50]);
  assert.equal(c.fromAgent, 'plain-agent');
  assert.equal(l.readClaudeAccount('work').windows[0].usedPercent, 5);
  assert.equal(l.readClaudeAccount('home').windows[0].usedPercent, 60);
  assert.equal(l.readClaudeAccount('none'), null);
});

test('a tick with no usable window changes nothing', () => {
  const l = make();
  l.noteClaudeAccountStatus('work', tick(10, 10));
  l.noteClaudeAccountStatus('work', {});
  l.noteClaudeAccountStatus('work', null);
  l.noteClaudeAccountStatus('work', 'x');
  assert.equal(l.readClaudeAccount('work').windows[0].usedPercent, 10);
});

test('the limits line names each window and keeps the number sane', () => {
  assert.equal(accountLimitsText([{ kind: '5h', usedPercent: 33.6 }, { kind: 'weekly', usedPercent: 12 }]), '5h 34% · weekly 12%');
  assert.equal(accountLimitsText([{ kind: 'other', name: 'opus', usedPercent: 250 }, { kind: '5h', usedPercent: -3 }]), 'opus 100% · 5h 0%');
  assert.equal(accountLimitsText([]), '');
});

test('an agent\'s account id is the folder name, from the row or from what the spawn recorded', () => {
  writeConfig({ agentClaudeAccount: { bound: 'work' } });
  assert.equal(accountIdForAgent('bound'), 'work');
  assert.equal(accountIdForAgent('plain'), null);
  assert.equal(accountIdForAgent(undefined), null);
  assert.equal(accountIdForAgent('constructor'), null);
  noteBoundAccount('clone', path.join(userData, 'claude-accounts', 'other'));
  assert.equal(accountIdForAgent('clone'), 'other');
  noteBoundAccount('clone', null);
  assert.equal(accountIdForAgent('clone'), null);
});

test('only an existing Claude agent that is not the orchestrator or the assistant may be given an account', () => {
  assert.equal(accountRefusalFor({}, true), null);
  assert.match(accountRefusalFor(null, true), /No such agent/);
  assert.match(accountRefusalFor({ isGod: true }, true), /default account/);
  assert.match(accountRefusalFor({ isAssistant: true }, true), /default account/);
  assert.match(accountRefusalFor({}, false), /Claude agent only/);
  assert.match(accountRefusalFor({}, true, false, true), /temporary agent/);
});

test('taking an account off is always allowed: an agent the hive does not list, one on another engine, the orchestrator', () => {
  assert.equal(accountRefusalFor(null, false, true), null, 'a start that did not finish leaves a row for an agent the hive never listed');
  assert.equal(accountRefusalFor({}, false, true), null);
  assert.equal(accountRefusalFor({ isGod: true }, true, true), null);
  assert.equal(accountRefusalFor({}, true, true, true), null);
});

test('a removed account\'s numbers do not come back under the same name', () => {
  const l = make();
  l.noteClaudeAccountStatus('acct-aa', tick(70, 40));
  l.forgetClaudeAccount('acct-aa');
  assert.equal(l.readClaudeAccount('acct-aa'), null);
  l.forgetClaudeAccount('never-there');
});
