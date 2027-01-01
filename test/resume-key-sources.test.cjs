'use strict';

/**
 * Issue #651: two sources wrote a resume key that was not the agent's own
 * conversation.
 *  - The proxy bridge makes up a session id (proxy-<agent>-<hash>) and stamps it
 *    on every hook it sends. No CLI can open that id.
 *  - The breaker beat took the last active session under the agent's id, which can
 *    be a child process that inherited its telemetry environment.
 * The hooks go through the real HookServer, the beat is the real runBreakerBeat,
 * and both write to a real HiveManager.
 *
 * A proxy- key saved by an older version is still in the registry after an
 * update. "Restart & Continue" must see that BEFORE it stops the process; that
 * part runs the real restartWithModel from CommandCenterPanel.tsx, and where the
 * session that starts matters, the real createSpawnAgent behind it.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');
const { HookServer } = loadTs('src/core/hookServer.ts');
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');
const { TelemetryCollector } = loadTs('src/main/telemetry.ts');
const { sessionIdFits, resumeSessionsFor } = loadTs('src/shared/resumeStore.ts');
const { sampleProvesConversation } = loadTs('src/shared/resumeKey.ts');
const { resolveSessionCwd } = loadTs('src/main/transcript.ts');

const REAL = '11111111-2222-4333-8444-555555555555';
const CHILD = '22222222-2222-4333-8444-555555555555';
const GONE = '33333333-2222-4333-8444-555555555555';
const PROXY = 'proxy-c1-0123456789ab';

async function crushAgent(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md proxy key '));
  const hive = new HiveManager(() => home);
  t.after(() => removeHive(home, hive));
  await hive.ensureAgent({ id: 'c1', name: 'C', provider: 'crush', cwd: home });
  const server = new HookServer(hive, () => null, () => ({ notifications: false }));
  return { home, hive, server };
}

// The three hooks the sidecar stamps with its own id (PROXY_BRIDGE_SHIM, hive.ts).
const HOOKS = [
  { hook_event_name: 'CostSample', model: 'gpt-4o', input: 10, output: 5, cache_read: 0, cache_creation: 0 },
  { hook_event_name: 'PostToolUse', tool_name: 'bash', tool_input: { command: 'ls' } },
  { hook_event_name: 'Stop' }
];

for (const hook of HOOKS) {
  test(`a proxy ${hook.hook_event_name} leaves a Crush agent's resume key alone`, async (t) => {
    const { hive, server } = await crushAgent(t);
    hive.recordSession('c1', REAL);
    await server.handle({ ...hook, agent_id: 'c1', session_id: PROXY });
    assert.equal(hive.lastSession('c1'), REAL);
    assert.deepEqual(hive.resumeCandidates('c1'), [REAL]);
  });
}

test('a proxy CostSample is still written to the cost ledger under its own id', async (t) => {
  const { home, hive, server } = await crushAgent(t);
  await server.handle({ ...HOOKS[0], agent_id: 'c1', session_id: PROXY });
  assert.equal(hive.lastSession('c1'), undefined, 'no real session seen yet, so no key');
  const rows = fs.readFileSync(path.join(home, 'hive', 'cost-ledger.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].session_id, PROXY);
  assert.equal(rows[0].input, 10);
});

test('no engine accepts a proxy id, so one saved before this fix is not used at restart', () => {
  for (const provider of ['crush', 'qwen', 'copilot', 'gemini', 'opencode', undefined]) {
    assert.equal(sessionIdFits(provider, PROXY), false, String(provider));
  }
  assert.equal(sessionIdFits('crush', REAL), true);
});

// ── The breaker beat ──

const mainPath = path.join(__dirname, '..', 'src', 'main', 'index.ts');
const mainSource = ts.createSourceFile(mainPath, fs.readFileSync(mainPath, 'utf8'), ts.ScriptTarget.ES2022, true);
const beatDeclaration = mainSource.statements.find((s) => ts.isFunctionDeclaration(s) && s.name?.text === 'runBreakerBeat');
assert.ok(beatDeclaration, 'the production runBreakerBeat function must exist');
const beatSource = ts.transpileModule(beatDeclaration.getText(mainSource), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
}).outputText;

/** The production beat over a real hive and the given usage source; the breaker itself decides nothing. */
function beatOver(hive, getAgentUsage) {
  const dependencies = {
    hive,
    usageProvider: { getAgentUsage },
    sampleProvesConversation,
    sessionIdFits,
    isLive: () => true,
    ptyForAgent: (id) => `pty-${id}`,
    qwenUsage: { poll: async () => {} },
    tokenUsage: { record: () => {}, usedSince: () => 0, flush: () => {} },
    ledgerGate: { admits: () => false },
    isClaudeProvider: () => false,
    telemetry: { getSpans: () => [] },
    lastCoordinationAt: () => 0,
    lastWorkAt: () => 0,
    readConfig: () => ({}),
    overLimits: () => new Map(),
    periodStart: () => 0,
    breaker: { tick: () => [] },
    liveWebContents: () => null
  };
  const make = new Function(...Object.keys(dependencies), `${beatSource}\nreturn runBreakerBeat;`);
  const beat = make(...Object.values(dependencies));
  return () => beat(300_000);
}

async function agentOn(t, provider) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md beat key '));
  const hive = new HiveManager(() => home);
  t.after(() => removeHive(home, hive));
  await hive.ensureAgent({ id: 'a1', name: 'A', provider, cwd: home });
  return hive;
}

/** Puts a key in the registry as an older version left it: recordSession would refuse a proxy- id. */
function saveKey(hive, id, keys) {
  const file = path.join(hive.root(), 'registry.json');
  const registry = JSON.parse(fs.readFileSync(file, 'utf8'));
  Object.assign(registry.agents[id], keys);
  fs.writeFileSync(file, JSON.stringify(registry));
}

/** One OTel token count, as Claude Code exports it. */
function tokens(sessionId, value) {
  const attr = (key, v) => ({ key, value: { stringValue: v } });
  return { resourceMetrics: [{
    resource: { attributes: [attr('agent.id', 'a1')] },
    scopeMetrics: [{ metrics: [{
      name: 'claude_code.token.usage',
      sum: { dataPoints: [{ asDouble: value, attributes: [attr('session.id', sessionId), attr('type', 'input')] }] }
    }] }]
  }] };
}

test('a later session in the usage data does not replace the key the hooks recorded', async (t) => {
  const hive = await agentOn(t, 'claude');
  const telemetry = new TelemetryCollector();
  const beat = beatOver(hive, (id) => telemetry.getAgentUsage(id));
  hive.recordSession('a1', REAL);
  telemetry.ingestMetrics(tokens(REAL, 100));
  telemetry.ingestMetrics(tokens(CHILD, 7));
  assert.equal(telemetry.getAgentUsage('a1').sessionId, CHILD, 'the sample names the child session');
  beat();
  assert.equal(hive.lastSession('a1'), REAL);
});

test('the beat still fills a blank key when no hook has landed', async (t) => {
  const hive = await agentOn(t, 'claude');
  const telemetry = new TelemetryCollector();
  telemetry.ingestMetrics(tokens(REAL, 100));
  beatOver(hive, (id) => telemetry.getAgentUsage(id))();
  assert.equal(hive.lastSession('a1'), REAL);
});

test('the beat replaces a saved key the engine refuses', async (t) => {
  const hive = await agentOn(t, 'claude');
  saveKey(hive, 'a1', { sessionId: PROXY });
  const telemetry = new TelemetryCollector();
  telemetry.ingestMetrics(tokens(REAL, 100));
  beatOver(hive, (id) => telemetry.getAgentUsage(id))();
  assert.equal(hive.lastSession('a1'), REAL);
});

test('the beat replaces a saved key the CLI already refused to reopen', async (t) => {
  const hive = await agentOn(t, 'claude');
  hive.recordSession('a1', GONE);
  hive.refuseSession('a1', GONE);
  const telemetry = new TelemetryCollector();
  telemetry.ingestMetrics(tokens(REAL, 100));
  beatOver(hive, (id) => telemetry.getAgentUsage(id))();
  assert.equal(hive.lastSession('a1'), REAL);
  assert.deepEqual(hive.resumeCandidates('a1'), [REAL]);
});

test('the beat still follows a Qwen agent to a new session: it is Qwen\'s only source', async (t) => {
  const hive = await agentOn(t, 'qwen');
  hive.recordSession('a1', REAL);
  beatOver(hive, () => ({ agentId: 'a1', sessionId: CHILD, ts: 1, input: 5, output: 0, cacheRead: 0, cacheCreation: 0, model: 'm', usd: 0 }))();
  assert.equal(hive.lastSession('a1'), CHILD);
});

// ── Restart & Continue on a key saved before the update ──

const panelPath = path.join(__dirname, '..', 'src', 'renderer', 'src', 'components', 'CommandCenterPanel.tsx');
const panelSource = ts.createSourceFile(panelPath, fs.readFileSync(panelPath, 'utf8'), ts.ScriptTarget.ES2022, true, ts.ScriptKind.TSX);
let restartNode;
(function find(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(panelSource) === 'restartWithModel') restartNode = node.initializer;
  else ts.forEachChild(node, find);
})(panelSource);
assert.ok(restartNode, 'the production restartWithModel function must exist');
const restartSource = ts.transpileModule(`const restartWithModel = ${restartNode.getText(panelSource)};`, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
}).outputText;

/**
 * The production spawn over a real registry holding these keys. Only the pty and the host around it are stand-ins.
 * `onDisk` names the sessions in the agent's own Kimi store. `started` collects the arguments of each process.
 */
async function realSpawn(t, provider, keys, onDisk = []) {
  const hive = await agentOn(t, provider);
  saveKey(hive, 'a1', keys);
  const kimiHome = path.join(hive.root(), 'kimi-store');
  fs.mkdirSync(path.join(kimiHome, 'sessions', 'wd_x'), { recursive: true });
  for (const sid of onDisk) fs.mkdirSync(path.join(kimiHome, 'sessions', 'wd_x', `session_${sid}`));
  const started = [];
  const noop = () => {};
  const spawn = createSpawnAgent({
    hive: {
      enabled: () => true,
      ensureAgent: async () => ({ args: [], env: { KIMI_CODE_HOME: kimiHome } }),
      resumeCandidates: () => hive.resumeCandidates('a1'),
      isRefusedSession: (_id, sid) => hive.isRefusedSession('a1', sid)
    },
    ptyManager: {
      isCommandAvailable: () => true,
      commandPath: (bin) => bin,
      childEnv: (env) => env,
      spawn: (o) => { started.push(o.args); return { ok: true }; }
    },
    launchEnvReady: async () => {},
    memory: { active: () => false, bin: () => '', env: () => ({}) },
    knowledge: { active: () => false, env: () => ({}) },
    readConfig: () => ({ autoMode: false }),
    skillsResourceDir: () => '',
    integrations: { getSecret: () => null, listSecretRefs: () => [] },
    brokerGrants: { grant: () => ({}), release: noop },
    BACKEND_KEY_ENV: {},
    providerKeyRef: (key) => key,
    nextRestoreSlowSeq: () => 0,
    isPackaged: () => true,
    workerWake: { noteSpawn: noop },
    loginWatcher: { track: noop },
    spawnFailReason: () => 'other',
    findCodexHomeForSession: () => null,
    ...Object.fromEntries(['ptyOwners', 'ptyToAgent', 'pendingInstallRelaunch', 'pendingCliMissing', 'pendingCliSetup',
      'agentRuns', 'worktreePaths', 'worktreeOrigins', 'worktreeBases', 'worktreeFinalizing'].map((k) => [k, new Map()])),
    ...Object.fromEntries(['syncKeepAwake', 'breakerToast', 'sendCliMissing', 'sendCliSetup', 'endCliSetup', 'watchSignIn',
      'ensureClaudePermissionsAccepted', 'modelForRole', 'claudeHookTransport', 'enableCodexRemoteForSpawn'].map((k) => [k, noop]))
  });
  return { started, spawnPty: (o) => spawn(o, null) };
}

/** Runs the production restartWithModel for an agent with these saved keys: Crush over a stand-in spawn by default. */
async function restart(keys, opts, provider = 'crush', spawnPty = async (o) => ({ ok: true, resumed: o.resume === true })) {
  const kills = [];
  const spawns = [];
  let errors = {};
  const terminal = { term: { cols: 80, rows: 24 }, fit: { fit: () => {} } };
  const dependencies = {
    window: { cth: {
      getConfig: async () => ({}),
      hiveRegistry: async () => ({ godId: null, agents: { c1: { id: 'c1', provider, ...keys } } }),
      resolveSessionCwd: async (sid) => resolveSessionCwd(sid),
      killPty: async (id) => { kills.push(id); return { ok: true }; },
      spawnPty: async (o) => { spawns.push({ ...o }); return spawnPty(o); }
    } },
    setRestarting: () => {},
    setRestartErrors: (update) => { errors = update(errors); },
    inferAgentProvider: (_command, tagged) => tagged,
    resumeSessionsFor,
    acquireTerminal: () => terminal,
    disposeTerminal: () => {},
    resetTerminal: () => {},
    buildSpawnCommand: () => provider,
    tokenizeCommand: (command) => command.split(' '),
    providerPreset: () => ({ label: provider }),
    roleForHiveSpawn: () => 'worker',
    updateAgent: () => {},
    dropDraft: () => {}
  };
  const make = new Function(...Object.keys(dependencies), `${restartSource}\nreturn restartWithModel;`);
  await make(...Object.values(dependencies))({ id: 'c1', name: 'C', ptyId: 'pty-c1', cwd: os.tmpdir(), command: provider, provider }, undefined, opts);
  return { kills, spawns, error: errors.c1 };
}

test('Restart & Continue leaves the process running when the only saved key is a proxy id', async () => {
  const { kills, spawns, error } = await restart({ sessionId: PROXY }, { resume: true });
  assert.deepEqual(kills, [], 'the running process is not stopped');
  assert.deepEqual(spawns, []);
  assert.equal(error, 'No recorded session ID; current process was left running.');
});

test('Restart & Continue starts the real session a proxy id displaced', async (t) => {
  const keys = { sessionId: PROXY, sessionHistory: [REAL] };
  const { started, spawnPty } = await realSpawn(t, 'crush', keys);
  const { kills, spawns, error } = await restart(keys, { resume: true }, 'crush', spawnPty);
  assert.deepEqual(kills, ['pty-c1']);
  assert.equal(spawns[0].requireResume, true);
  assert.equal(started.length, 1);
  assert.ok(started[0].includes(REAL), started[0].join(' '));
  assert.equal(error, '');
});

for (const [name, opts] of [['Restart & Continue', { resume: true }], ['a model change', { resume: true, resumeOptional: true }]]) {
  test(`${name} walks past an earlier session that is gone to an older one on disk`, async (t) => {
    const keys = { sessionId: CHILD, sessionHistory: [GONE, REAL], refusedSessions: [CHILD] };
    const { started, spawnPty } = await realSpawn(t, 'kimi', keys, [REAL]);
    const { kills, error } = await restart(keys, opts, 'kimi', spawnPty);
    assert.deepEqual(kills, ['pty-c1']);
    assert.equal(started.length, 1, 'a process runs again');
    assert.ok(started[0].includes(REAL), started[0].join(' '));
    assert.equal(error, '');
  });
}

/** A temporary home whose Claude Code project folder holds a transcript of each of these sessions. */
function claudeTranscripts(t, sids) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md claude home '));
  const before = { HOME: process.env.HOME, USERPROFILE: process.env.USERPROFILE };
  t.after(() => {
    for (const [name, value] of Object.entries(before)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
    fs.rmSync(home, { recursive: true, force: true });
  });
  process.env.HOME = process.env.USERPROFILE = home;
  const project = path.join(home, '.claude', 'projects', 'x');
  fs.mkdirSync(project, { recursive: true });
  for (const sid of sids) fs.writeFileSync(path.join(project, `${sid}.jsonl`), `${JSON.stringify({ cwd: home })}\n`);
}

for (const [name, opts] of [['Restart & Continue', { resume: true }], ['a model change', { resume: true, resumeOptional: true }]]) {
  test(`${name} on Claude Code walks past an earlier session with no transcript to an older one that has it`, async (t) => {
    // The refused key's transcript is still on disk: refused does not mean gone.
    claudeTranscripts(t, [CHILD, REAL]);
    const keys = { sessionId: CHILD, sessionHistory: [GONE, REAL], refusedSessions: [CHILD] };
    const { started, spawnPty } = await realSpawn(t, 'claude', keys);
    const { kills, error } = await restart(keys, opts, 'claude', spawnPty);
    assert.equal(error, '');
    assert.deepEqual(kills, ['pty-c1']);
    assert.equal(started.length, 1, 'a process runs again');
    assert.equal(started[0][started[0].indexOf('--resume') + 1], REAL, started[0].join(' '));
  });
}

test('Restart & Continue leaves Claude Code running when no session it may try has a transcript', async (t) => {
  claudeTranscripts(t, [CHILD]);
  const { kills, spawns, error } = await restart({ sessionId: CHILD, sessionHistory: [GONE], refusedSessions: [CHILD] }, { resume: true }, 'claude');
  assert.deepEqual(kills, [], 'the running process is not stopped');
  assert.deepEqual(spawns, []);
  assert.equal(error, 'Session transcript not found; current process was left running.');
});

test('a model change on an agent whose only saved key is a proxy id starts fresh', async () => {
  const { kills, spawns, error } = await restart({ sessionId: PROXY }, { resume: true, resumeOptional: true });
  assert.deepEqual(kills, ['pty-c1']);
  assert.equal(spawns.length, 1);
  assert.equal(spawns[0].resume, false);
  assert.equal(spawns[0].resumeSessionId, undefined);
  assert.equal(error, '');
});

test('the sessions a restart may try are all the engine takes and has not refused, newest first', () => {
  assert.deepEqual(resumeSessionsFor('crush', undefined), []);
  assert.deepEqual(resumeSessionsFor('crush', {}), []);
  assert.deepEqual(resumeSessionsFor('crush', { sessionId: REAL, sessionHistory: [CHILD, PROXY] }), [REAL, CHILD]);
  assert.deepEqual(resumeSessionsFor('crush', { sessionId: REAL, sessionHistory: [CHILD, GONE], refusedSessions: [REAL] }), [CHILD, GONE]);
  assert.deepEqual(resumeSessionsFor('opencode', { sessionId: REAL, sessionHistory: ['ses_abc', 'ses_def'] }), ['ses_abc', 'ses_def']);
});
