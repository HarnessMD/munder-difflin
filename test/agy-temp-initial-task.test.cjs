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
 * is filed as read so no wake types it a second time.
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
const { deliverTempDispatch, REPLACES_FIRST_PROMPT } = loadTs('src/main/tempDispatch.ts');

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

// The step processSpawnRequest runs after the start (index.ts is not importable
// on its own: these drive the same function it calls, with a real floor).

/** A floor with god and one agy temp started with TASK; returns what the start gave. */
async function agyTemp(t, id, task = TASK) {
  const home = sandboxHome(t);
  const hive = new HiveManager(() => home);
  await hive.ensureAgent({ id: 'god', name: 'Michael', provider: 'claude', cwd: home, isGod: true });
  const inj = await hive.ensureAgent({ id, name: 'Kelly', provider: 'antigravity', role: 'temp', cwd: home }, { initialTask: task });
  const inbox = path.join(home, 'hive', 'agents', id, 'inbox');
  const sent = [];
  const deps = {
    send: (body) => { sent.push(body); return hive.send({ to: id, conversation: id, act: 'request', subject: 'Kelly', body }, 'god'); },
    settle: (mid) => { hive.settleInbox(id, Number.POSITIVE_INFINITY, new Set([mid])); },
    log: () => {}
  };
  return { hive, inj, inbox, sent, deps };
}

test('carried: the start held the dispatch, so it is sent for the record and filed as read', async (t) => {
  const { hive, inj, inbox, sent, deps } = await agyTemp(t, 'worker-agy-carried');
  let built = 0;
  const out = deliverTempDispatch({
    initialTask: TASK, guessedOwnWorktree: false, actualOwnWorktree: false, args: inj.args,
    build: () => { built++; return 'rebuilt'; }, ...deps
  });
  assert.equal(out, 'carried');
  assert.equal(built, 0, 'nothing is rebuilt');
  assert.deepEqual(sent, [TASK]);
  assert.deepEqual(hive.inbox('worker-agy-carried'), [], 'no pending mail: no wake types it again');
  assert.equal(fs.readdirSync(path.join(inbox, '.done')).length, 1, 'kept, as read, for the record');
});

test('carried compares trimmed: a dispatch with surrounding blanks still counts', async (t) => {
  const { hive, inj, deps } = await agyTemp(t, 'worker-agy-trim', `\n  ${TASK}  \n`);
  const out = deliverTempDispatch({
    initialTask: `\n  ${TASK}  \n`, guessedOwnWorktree: false, actualOwnWorktree: false, args: inj.args,
    build: () => 'rebuilt', ...deps
  });
  assert.equal(out, 'carried');
  assert.deepEqual(hive.inbox('worker-agy-trim'), []);
});

test('failed provisioning: a clone told it has its own worktree, started without one, gets the rebuilt dispatch typed', async (t) => {
  const { hive, inj, sent, deps } = await agyTemp(t, 'worker-agy-clone');
  const asked = [];
  const out = deliverTempDispatch({
    initialTask: TASK, guessedOwnWorktree: true, actualOwnWorktree: false, args: inj.args,
    build: (own) => { asked.push(own); return 'CLONE BRIEF without a cwd'; }, ...deps
  });
  assert.equal(out, 'typed');
  assert.deepEqual(asked, [false], 'rebuilt from the real result');
  assert.equal(sent[0], REPLACES_FIRST_PROMPT + 'CLONE BRIEF without a cwd', 'and it says it replaces the first prompt\'s');
  assert.equal(hive.inbox('worker-agy-clone').length, 1, 'pending, so a wake types it');
});

test('over size: a dispatch too long for one argument stays out of the prompt and is typed', async (t) => {
  const big = TASK + ' ' + 'x'.repeat(INITIAL_PROMPT_MAX_CHARS);
  const { hive, inj, sent, deps } = await agyTemp(t, 'worker-agy-big', big);
  const prompt = inj.args[inj.args.indexOf('-i') + 1];
  assert.ok(!prompt.includes('YOUR TASK NOW'), 'the prompt is the protocol alone');
  assert.ok(prompt.length <= INITIAL_PROMPT_MAX_CHARS);
  const out = deliverTempDispatch({
    initialTask: big, guessedOwnWorktree: false, actualOwnWorktree: false, args: inj.args,
    build: () => big, ...deps
  });
  assert.equal(out, 'typed');
  assert.equal(sent[0], big, 'no replace line: the prompt never held a job');
  assert.equal(hive.inbox('worker-agy-big').length, 1);
});

test('send failure: nothing is carried and nothing is filed', async (t) => {
  const { inj } = await agyTemp(t, 'worker-agy-nosend');
  let settled = 0;
  const logged = [];
  const out = deliverTempDispatch({
    initialTask: TASK, guessedOwnWorktree: false, actualOwnWorktree: false, args: inj.args,
    build: () => TASK,
    send: () => { throw new Error('disk full'); },
    settle: () => { settled++; },
    log: (m) => logged.push(m)
  });
  assert.equal(out, 'failed');
  assert.equal(settled, 0);
  assert.match(logged[0], /send failed/);
});

test('processSpawnRequest hands the real start result to deliverTempDispatch', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src/main/index.ts'), 'utf8');
  const start = src.indexOf('async function processSpawnRequest(');
  const end = src.indexOf('\nasync function ', start + 1);
  const body = src.slice(start, end === -1 ? undefined : end);
  assert.ok(body.includes('buildDispatch(guessedOwnWorktree)'), 'the first prompt is built on the guess');
  assert.ok(body.includes('deliverTempDispatch({'), 'the after-start step is the tested one');
  assert.match(body, /actualOwnWorktree: !!cloneCwd && !!res\.worktreePath/);
  assert.match(body, /args: spawnOpts\.args/);
  assert.equal(body.indexOf('hive.settleInbox(workerId, Number.POSITIVE_INFINITY'), body.indexOf('settle: (id) =>') + 'settle: (id) => { '.length,
    'the only settle is the one passed in');
});
