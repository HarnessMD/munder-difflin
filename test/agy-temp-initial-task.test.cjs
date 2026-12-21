'use strict';
/**
 * An Antigravity temp gets its job in its first prompt (`agy -i "<prompt>"`).
 *
 * Its dispatch used to arrive as a typed wake after boot. The queue held it at
 * agy's prompt (pty-submit `held`, reason `prompt-pending`) and never typed it,
 * so the temp read only its identity ("do not invent an assignment"), found no
 * task and stopped after a few steps (12 Dec 2026, three Gemini Neon temps).
 * Now the provider table marks agy `taskInInitialPrompt`, the spawn puts the
 * whole dispatch after the hive protocol as «YOUR TASK NOW», and the dispatch
 * is put on record as read when it is created (hive.sendFiled), never pending,
 * so no wake types it a second time.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const electron = require.resolve('electron');
require.cache[electron] = {
  id: electron, filename: electron, loaded: true,
  exports: { Notification: class { show() {} static isSupported() { return false; } } }
};

const { HiveManager } = loadTs('src/main/hive.ts');
const { providerPreset, taskRidesInitialPrompt, withInitialTask, INITIAL_PROMPT_MAX_CHARS } = loadTs('src/shared/agentProvider.ts');
const { deliverTempDispatch, dispatchCarried, firstPromptOf, startTemp, REPLACES_FIRST_PROMPT } = loadTs('src/main/tempDispatch.ts');
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');

const TASK = '[TEMP JOB] You are a temp. The job: fix the login button.';

/** A fresh harness home, with HOME redirected so agy's hook install never touches the real ~/.gemini. */
function sandboxHome(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-agy-task-'));
  const realHome = process.env.HOME;
  const realProfile = process.env.USERPROFILE;
  process.env.HOME = home;
  process.env.USERPROFILE = home;
  t.after(() => {
    if (realHome === undefined) delete process.env.HOME; else process.env.HOME = realHome;
    if (realProfile === undefined) delete process.env.USERPROFILE; else process.env.USERPROFILE = realProfile;
    fs.rmSync(home, { recursive: true, force: true });
  });
  assert.equal(os.homedir(), home, 'home redirect failed: aborting before touching the real home');
  return home;
}

test('the provider table marks Antigravity alone as taking the task in its first prompt', () => {
  assert.equal(providerPreset('antigravity').taskInInitialPrompt, true);
  assert.equal(taskRidesInitialPrompt('antigravity'), true);
  for (const p of ['claude', 'codex', 'grok', 'gemini', 'qwen', 'opencode', 'crush', 'custom']) {
    assert.equal(taskRidesInitialPrompt(p), false, `${p} keeps the typed dispatch`);
  }
  assert.equal(taskRidesInitialPrompt(undefined), false, 'no provider means Claude');
});

test('withInitialTask puts the job after the protocol, marked as the task', () => {
  const out = withInitialTask('PROTOCOL', TASK);
  assert.ok(out.startsWith('PROTOCOL\n\nYOUR TASK NOW:'), out);
  assert.ok(out.endsWith(TASK));
  assert.match(out, /not typed to you again/);
  assert.doesNotMatch(out, /already filed/, 'nothing is filed yet when the prompt is written');
  assert.equal(withInitialTask('PROTOCOL', undefined), 'PROTOCOL', 'no task leaves the prompt as it was');
  assert.equal(withInitialTask('PROTOCOL', '   '), 'PROTOCOL');
});

test('an agy temp spawns with its dispatch inside the -i prompt', async (t) => {
  const home = sandboxHome(t);
  const hive = new HiveManager(() => home);
  const inj = await hive.ensureAgent(
    { id: 'worker-agy-job', name: 'Phyllis', provider: 'antigravity', role: 'temp', cwd: home },
    { initialTask: TASK }
  );
  const i = inj.args.indexOf('-i');
  assert.ok(i >= 0, 'agy takes its first prompt under -i');
  const prompt = inj.args[i + 1];
  assert.ok(prompt.includes('YOUR TASK NOW:'), 'the job is marked as the task');
  assert.ok(prompt.endsWith(TASK), 'the whole dispatch rides in, after the protocol');
  assert.ok(prompt.indexOf('YOUR TASK NOW:') > prompt.indexOf('YOU ARE A TEMP'), 'protocol first, task after');
});

test('without a task, and for every other provider, the first prompt is unchanged', async (t) => {
  const home = sandboxHome(t);
  const hive = new HiveManager(() => home);
  const bare = await hive.ensureAgent({ id: 'worker-agy-bare', name: 'Stanley', provider: 'antigravity', role: 'temp', cwd: home });
  const prompt = bare.args[bare.args.indexOf('-i') + 1];
  assert.ok(!prompt.includes('YOUR TASK NOW'), 'a lasting start or a restart gets no task line');

  // Codex takes its first prompt positionally: the task is not added there.
  const codex = await hive.ensureAgent(
    { id: 'worker-codex-job', name: 'Oscar', provider: 'codex', role: 'temp', cwd: home },
    { initialTask: TASK }
  );
  assert.ok(!codex.args.some((a) => a.includes(TASK)), 'codex keeps the typed dispatch');
});

// The step processSpawnRequest runs (index.ts is not importable on its own: its
// start and its dispatch live in tempDispatch.ts, driven here with a real floor
// and the real spawn path, createSpawnAgent, down to hive.ensureAgent).

/** A floor with god on it. */
function floor(t) {
  const home = sandboxHome(t);
  const hive = new HiveManager(() => home);
  return { home, hive };
}

/**
 * The real spawnAgentCore (core/spawnAgent.ts) over a real HiveManager. Only the
 * host is stubbed; the start stops after the hive provisioning (an empty
 * loginScript with manualSetup returns there), so no process is started.
 * `seen` records the initialTask each ensureAgent call received.
 */
function realSpawn(home, hive) {
  const seen = [];
  const ensure = hive.ensureAgent.bind(hive);
  hive.ensureAgent = (meta, o = {}) => { seen.push(o.initialTask); return ensure(meta, o); };
  const none = () => undefined;
  const core = createSpawnAgent({
    ptyManager: { isCommandAvailable: () => true, commandPath: (b) => b, childEnv: (e) => e ?? {} },
    launchEnvReady: async () => {},
    ptyOwners: new Map(), ptyToAgent: new Map(), agentRuns: new Map(),
    pendingInstallRelaunch: new Map(), pendingCliMissing: new Map(), pendingCliSetup: new Map(),
    worktreePaths: new Map(), worktreeOrigins: new Map(), worktreeBases: new Map(), worktreeFinalizing: new Map(),
    loginWatcher: { track: none }, enableCodexRemoteForSpawn: async () => false,
    sendCliMissing: none, watchSignIn: none, endCliSetup: none, sendCliSetup: none,
    hive, workerWake: {},
    memory: { active: () => false, bin: none, env: () => ({}) },
    knowledge: { active: () => false, env: () => ({}) },
    nextRestoreSlowSeq: () => 0, isPackaged: () => false,
    brokerGrants: {}, BACKEND_KEY_ENV: {}, providerKeyRef: (b) => b,
    syncKeepAwake: none, breakerToast: none,
    skillsResourceDir: () => path.join(home, 'no-skills'),
    findCodexHomeForSession: () => null, spawnFailReason: () => 'spawn_error',
    claudeHookTransport: async () => undefined,
    readConfig: () => ({}), ensureClaudePermissionsAccepted: none, modelForRole: none,
    integrations: { getSecret: none, listSecretRefs: () => [] }
  });
  return { core, seen };
}

/** One temp started the way processSpawnRequest starts it, then its dispatch delivered. */
async function startAndDeliver(t, { id, provider = 'antigravity', command = 'agy', cloneCwd, cloneFolder, worktreePath, build, file }) {
  const { home, hive } = floor(t);
  await hive.ensureAgent({ id: 'god', name: 'Michael', provider: 'claude', cwd: home, isGod: true });
  const { core, seen } = realSpawn(home, hive);
  const spawnOpts = {
    id, cwd: home, command, args: [], provider,
    hive: { id, name: 'Kelly', provider, role: 'temp', cwd: home },
    loginScript: '', manualSetup: true, installNow: true
  };
  const asked = [];
  const builder = build ?? ((own) => `${TASK} (own worktree: ${own})`);
  const started = await startTemp({
    rides: taskRidesInitialPrompt(provider),
    cloneCwd, cloneFolder,
    build: (own) => { asked.push(own); return builder(own); },
    start: async (initialTask) => {
      if (initialTask) spawnOpts.initialTask = initialTask;
      const res = await core(spawnOpts, null);
      return worktreePath ? { ...res, worktreePath } : res;
    }
  });
  const sent = [];
  const filed = [];
  const logged = [];
  const dispatch = { to: id, conversation: `worker-${id}`, act: 'request', subject: 'Kelly' };
  const outcome = deliverTempDispatch({
    ...started,
    args: spawnOpts.args,
    promptFlag: providerPreset(provider).initialPromptFlag,
    build: (own) => { asked.push(own); return builder(own); },
    send: (body) => { sent.push(body); return hive.send({ ...dispatch, body }, 'god'); },
    file: file ? file(hive) : (body) => { filed.push(body); return hive.sendFiled({ ...dispatch, body }, 'god'); },
    log: (m) => logged.push(m)
  });
  const inbox = path.join(home, 'hive', 'agents', id, 'inbox');
  const doneDir = path.join(inbox, '.done');
  const pending = fs.readdirSync(inbox).filter((f) => f.endsWith('.json'));
  const done = fs.existsSync(doneDir) && fs.statSync(doneDir).isDirectory() ? fs.readdirSync(doneDir).filter((f) => f.endsWith('.json')) : [];
  return { hive, started, spawnOpts, seen, asked, sent, filed, logged, outcome, pending, done };
}

test('spawnAgent: an agy temp\'s dispatch reaches ensureAgent and rides after -i, then is filed as read, never pending', async (t) => {
  const r = await startAndDeliver(t, { id: 'worker-agy-carried' });
  const job = `${TASK} (own worktree: false)`;
  assert.deepEqual(r.seen, [job], 'spawnAgentCore handed initialTask to ensureAgent');
  const prompt = r.spawnOpts.args[r.spawnOpts.args.lastIndexOf('-i') + 1];
  assert.ok(prompt.endsWith(job), 'the final argv carries it as the first prompt');
  assert.equal(r.outcome, 'carried');
  assert.deepEqual(r.asked, [false], 'built once, on the guess; not rebuilt');
  assert.deepEqual(r.sent, [], 'never sent pending');
  assert.deepEqual(r.filed, [job]);
  assert.deepEqual(r.pending, [], 'nothing pending: no wake or drain can type it');
  assert.equal(r.done.length, 1, 'kept, as read, for the record');
  assert.deepEqual(r.hive.inbox('worker-agy-carried'), []);
});

test('spawnAgent: a clone guessed to get its own worktree that got one carries its dispatch', async (t) => {
  const r = await startAndDeliver(t, { id: 'worker-agy-clone-ok', cloneCwd: '/repo/of/source', worktreePath: '/wt/clone' });
  assert.equal(r.started.guessedOwnWorktree, true);
  assert.equal(r.started.actualOwnWorktree, true, 'res.worktreePath set');
  assert.deepEqual(r.seen, [`${TASK} (own worktree: true)`]);
  assert.equal(r.outcome, 'carried');
  assert.deepEqual(r.pending, []);
});

test('spawnAgent: a clone guessed to get its own worktree that started without one gets the rebuilt dispatch typed', async (t) => {
  const r = await startAndDeliver(t, { id: 'worker-agy-clone', cloneCwd: '/repo/of/source' });
  assert.equal(r.started.guessedOwnWorktree, true);
  assert.equal(r.started.actualOwnWorktree, false, 'no res.worktreePath');
  assert.equal(r.outcome, 'typed');
  assert.deepEqual(r.asked, [true, false], 'the prompt on the guess, the typed one from the real result');
  assert.deepEqual(r.sent, [REPLACES_FIRST_PROMPT + `${TASK} (own worktree: false)`], 'and it says it replaces the first prompt\'s');
  assert.deepEqual(r.filed, []);
  assert.equal(r.pending.length, 1, 'pending, so a wake types it');
});

test('spawnAgent: a clone with a plain folder is never guessed to have a worktree and carries its dispatch', async (t) => {
  const r = await startAndDeliver(t, { id: 'worker-agy-plain', cloneCwd: '/repo/of/source', cloneFolder: '/plain/clone' });
  assert.equal(r.started.guessedOwnWorktree, false);
  assert.equal(r.outcome, 'carried');
});

test('spawnAgent: a provider that does not take its task in the first prompt gets no initialTask and the typed dispatch', async (t) => {
  const r = await startAndDeliver(t, { id: 'worker-codex-job', provider: 'codex', command: 'codex' });
  assert.equal(r.started.initialTask, undefined);
  assert.deepEqual(r.seen, [undefined], 'ensureAgent got no task');
  assert.ok(!r.spawnOpts.args.some((a) => a.includes(TASK)), 'not in the argv');
  assert.equal(r.outcome, 'typed');
  assert.deepEqual(r.sent, [`${TASK} (own worktree: false)`], 'no replace line: the prompt never held a job');
  assert.equal(r.pending.length, 1);
});

test('spawnAgent: a dispatch that fails to build before the start costs only the first prompt\'s copy', async (t) => {
  let calls = 0;
  const r = await startAndDeliver(t, {
    id: 'worker-agy-nobuild',
    build: () => { if (calls++ === 0) throw new Error('index unwritable'); return TASK; }
  });
  assert.deepEqual(r.seen, [undefined], 'the start went on without it');
  assert.equal(r.outcome, 'typed');
  assert.deepEqual(r.sent, [TASK]);
  assert.equal(r.pending.length, 1);
});

test('spawnAgent: a dispatch too long for one argument stays out of the prompt and is typed', async (t) => {
  const big = TASK + ' ' + 'x'.repeat(INITIAL_PROMPT_MAX_CHARS);
  const r = await startAndDeliver(t, { id: 'worker-agy-big', build: () => big });
  const prompt = r.spawnOpts.args[r.spawnOpts.args.lastIndexOf('-i') + 1];
  assert.ok(!prompt.includes('YOUR TASK NOW'), 'the prompt is the protocol alone');
  assert.ok(prompt.length <= INITIAL_PROMPT_MAX_CHARS);
  assert.equal(r.outcome, 'typed');
  assert.deepEqual(r.sent, [big], 'no replace line: the prompt never held a job');
  assert.equal(r.pending.length, 1);
});

test('filing that fails is reported: logged, sent typed once, never "carried"', async (t) => {
  // A file named .done where the folder should be: the real sendFiled cannot write.
  const r = await startAndDeliver(t, {
    id: 'worker-agy-nofile',
    file: (hive) => (body) => {
      const inbox = path.join(hive.root(), 'agents', 'worker-agy-nofile', 'inbox');
      fs.writeFileSync(path.join(inbox, '.done'), 'in the way');
      return hive.sendFiled({ to: 'worker-agy-nofile', act: 'request', subject: 'Kelly', body }, 'god');
    }
  });
  assert.equal(r.outcome, 'typed');
  assert.match(r.logged[0], /could not be filed as read/);
  assert.deepEqual(r.sent, [`${TASK} (own worktree: false)`], 'the same job, no replace line');
  assert.equal(r.pending.length, 1, 'pending once, so the temp still gets it');
  assert.deepEqual(r.done, []);
});

test('sendFiled refuses god, a broadcast and an id that is not on the floor, and writes nothing', async (t) => {
  const { home, hive } = floor(t);
  await hive.ensureAgent({ id: 'god', name: 'Michael', provider: 'claude', cwd: home, isGod: true });
  for (const to of ['god', 'human', 'broadcast', 'worker-nobody']) {
    assert.throws(() => hive.sendFiled({ to, act: 'request', subject: 's', body: 'b' }, 'system'), /sendFiled/);
  }
  assert.deepEqual(hive.inbox('god'), []);
});

test('send failure: nothing is carried and nothing is filed', () => {
  const args = ['-i', `PROTOCOL\n\nYOUR TASK NOW: x\n\n${TASK}`];
  let filed = 0;
  const logged = [];
  const out = deliverTempDispatch({
    initialTask: TASK, guessedOwnWorktree: true, actualOwnWorktree: false, args, promptFlag: '-i',
    build: () => TASK,
    send: () => { throw new Error('disk full'); },
    file: () => { filed++; return { id: 'x' }; },
    log: (m) => logged.push(m)
  });
  assert.equal(out, 'failed');
  assert.equal(filed, 0);
  assert.match(logged[0], /send failed/);
});

test('dispatchCarried reads only the entry right after -i, compared trimmed', () => {
  const base = { initialTask: `\n  ${TASK}  \n`, guessedOwnWorktree: false, actualOwnWorktree: false, promptFlag: '-i' };
  const prompt = `PROTOCOL\n\nYOUR TASK NOW: x\n\n${TASK}`;
  assert.equal(dispatchCarried({ ...base, args: ['--model', 'm', '-i', prompt] }), true);
  assert.equal(dispatchCarried({ ...base, args: ['-i', `${prompt}  \n`] }), true, 'blanks around the prompt do not count');
  assert.equal(dispatchCarried({ ...base, args: ['--note', TASK, '-i', 'PROTOCOL'] }), false, 'the task in another argument is no carry');
  assert.equal(dispatchCarried({ ...base, args: [TASK, '-i'] }), false, 'a flag with no value is no carry');
  assert.equal(dispatchCarried({ ...base, args: [prompt] }), false, 'no -i, no carry');
  assert.equal(dispatchCarried({ ...base, args: ['-i', prompt.replace('fix the', 'fix  the')] }), false, 'a prompt altered by quoting is typed again');
  assert.equal(dispatchCarried({ ...base, args: ['-i', 'old', '-i', prompt] }), true, 'the last -i is the one ensureAgent added');
  assert.equal(dispatchCarried({ ...base, args: ['--x', prompt], promptFlag: undefined }), true, 'positional: the last argument');
  assert.equal(firstPromptOf(['-i'], '-i'), undefined);
});
