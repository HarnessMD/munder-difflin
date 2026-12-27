'use strict';

/**
 * How a hive agent on Maki is started. Checked against maki 0.8.2: it takes its
 * first prompt after `--`, reads everything behind the `--` as text, and exits 2
 * ("unexpected argument '--resume' found") when a flag lands there.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');
const { providerPreset } = loadTs('src/shared/agentProvider.ts');
const { withResume, withoutResume } = loadTs('src/shared/resumeRetry.ts');
const { sessionIdFits } = loadTs('src/shared/resumeStore.ts');
const { modelInCommand, commandWithModel } = loadTs('src/shared/liveModel.ts');
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');

async function inject(t, provider) {
  // A space in the path on purpose: real hives live under folders with one.
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md hive maki-'));
  t.after(() => removeHive(home));
  const hive = new HiveManager(() => home);
  const injection = await hive.ensureAgent({ id: 'toby-maki', name: 'Toby', provider, cwd: home });
  return { home, injection };
}

test('Maki gets its identity as system prompt text and the hive brief behind `--`', async (t) => {
  const { home, injection } = await inject(t, 'maki');
  assert.equal(injection.seedPrompt, undefined, 'nothing is typed at start');
  assert.deepEqual(injection.args.map((a) => (a.includes('\n') ? '<text>' : a)), ['--append-system-prompt', '<text>', '--', '<text>']);

  const [, identity, , brief] = injection.args;
  assert.match(identity, /^<hive_identity>\nYou are "Toby" \(toby-maki\)/);
  assert.match(brief, /^You are "Toby" \(toby-maki\),/);
  assert.match(brief, /HIVE PROTOCOL/);
  assert.ok(brief.includes(path.join(home, 'hive', 'agents', 'toby-maki', 'outbox')));
});

test('a resumed Maki session goes in front of the `--`, never behind it', () => {
  const { resumeFlag } = providerPreset('maki');
  const fresh = ['--yolo', '--append-system-prompt', 'who you are', '--', 'the brief'];
  const resumed = withResume(fresh, resumeFlag, 'CiLSPXyx4vT8q5RMQSY1w', 2);
  assert.deepEqual(resumed, ['--yolo', '--append-system-prompt', 'who you are', '--resume', 'CiLSPXyx4vT8q5RMQSY1w', '--', 'the brief']);
  assert.deepEqual(withoutResume(resumed, { resumeFlag }), fresh, 'a refused session still restarts fresh');
  // Behind a wrapper there are two: only the last one is the prompt's. Without a prompt, none is.
  assert.deepEqual(withResume(['exec', '--', 'maki', '--', 'the brief'], resumeFlag, 'abc', 2), ['exec', '--', 'maki', '--resume', 'abc', '--', 'the brief']);
  assert.deepEqual(withResume(['exec', '--', 'maki'], resumeFlag, 'abc'), ['exec', '--', 'maki', '--resume', 'abc']);
});

/** What the app launches: the real start code and hive, with stand-ins for the terminal and the rest of the app. */
async function start(t, provider, { recorded = [], refused = [], hiveArgs = [], ...opts }) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md hive maki-'));
  t.after(() => removeHive(home));
  t.mock.method(console, 'warn', () => {});
  const hive = new HiveManager(() => home);
  hive.resumeCandidates = () => recorded;
  hive.isRefusedSession = (_agent, sid) => refused.includes(sid);
  const ensureAgent = hive.ensureAgent.bind(hive);
  hive.ensureAgent = async (...a) => { const inj = await ensureAgent(...a); return { ...inj, args: [...inj.args, ...hiveArgs] }; };
  let args;
  const stub = (own) => new Proxy(own, { get: (o, k) => (k in o ? o[k] : () => undefined) });
  const spawnAgent = createSpawnAgent(stub({
    hive,
    ptyManager: stub({ spawn: (o) => { args = o.args; return { ok: true }; }, isCommandAvailable: () => true }),
    memory: stub({ env: () => ({}) }),
    knowledge: stub({ env: () => ({}) }),
    workerWake: stub({}), loginWatcher: stub({}), brokerGrants: stub({}), integrations: stub({ listSecretRefs: () => [] }),
    readConfig: () => ({ autoMode: true }),
    BACKEND_KEY_ENV: {},
    ...Object.fromEntries(['ptyOwners', 'ptyToAgent', 'pendingInstallRelaunch', 'pendingCliMissing', 'pendingCliSetup', 'agentRuns',
      'worktreePaths', 'worktreeOrigins', 'worktreeBases', 'worktreeFinalizing'].map((k) => [k, new Map()]))
  }));
  const res = await spawnAgent({ id: 'pty-1', cwd: home, command: provider, args: [], cols: 80, rows: 24, provider, hive: { id: 'toby', name: 'Toby', provider, cwd: home }, ...opts }, null);
  return { args: args?.map((a) => (a.includes('\n') ? '<text>' : a)), res };
}

test('the app starts Maki with the resume flag in front of the brief', async (t) => {
  const sid = 'CiLSPXyx4vT8q5RMQSY1w';
  const line = ['--yolo', '--disallowed-tools', 'question', '--append-system-prompt', '<text>', '--resume', sid, '--', '<text>'];
  const { args, res } = await start(t, 'maki', { resume: true, recorded: [sid] });
  assert.deepEqual(args, line);
  assert.equal(res.resumed, true);
  // The hive may one day add a word after the brief.
  assert.deepEqual((await start(t, 'maki', { resume: true, recorded: [sid], hiveArgs: ['more'] })).args, [...line, 'more']);
});

test('a typed session no engine can open starts fresh and says so', async (t) => {
  const uuid = '4bee2d68-5b0e-4c55-9f3a-2f6d1c0e7a11';
  for (const [provider, opts] of [['maki', {}], ['opencode', {}], ['grok', { refused: [uuid] }]]) {
    const { args, res } = await start(t, provider, { resumeSessionId: uuid, ...opts });
    assert.ok(!args.includes(uuid), provider);
    assert.equal(res.resumeNotFound, true, provider);
    assert.equal((await start(t, provider, {})).res.resumeNotFound, undefined, `${provider}, nothing typed`);
  }
});

test('every other engine keeps its resume flag last, also behind a wrapper\'s own `--`', () => {
  const { resumeFlag } = providerPreset('opencode');
  const wrapped = ['exec', '--', 'opencode', '--prompt', 'the brief'];
  assert.deepEqual(withResume(wrapped, resumeFlag, 'ses_1'), [...wrapped, '--session', 'ses_1']);
  assert.deepEqual(withResume(['exec', '--', 'pi'], '--session', 'abc'), ['exec', '--', 'pi', '--session', 'abc']);
});

test('a session another engine recorded is never handed to Maki', () => {
  for (const own of ['CiLSPXyx4vT8q5RMQSY1w', 'CiLTZBoQQ8pfrdYgfBKxu']) assert.equal(sessionIdFits('maki', own), true, own);
  // Claude Code, OpenCode: what an agent that changed engine still has on record.
  for (const other of ['4bee2d68-5b0e-4c55-9f3a-2f6d1c0e7a11', 'ses_6a1f0c2bdffe4Zb1TqXw']) assert.equal(sessionIdFits('maki', other), false, other);
});

test('changing the model replaces Maki\'s short -m too, never adds a second one', () => {
  assert.equal(modelInCommand('maki -m openai/gpt-5.6-sol', 'maki'), 'openai/gpt-5.6-sol');
  assert.equal(commandWithModel('maki -m openai/gpt-5.6-sol --yolo', 'anthropic/claude-opus-5', 'maki'), 'maki --model anthropic/claude-opus-5 --yolo');
});
