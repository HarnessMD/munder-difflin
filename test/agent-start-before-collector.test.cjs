'use strict';

/**
 * #932: an agent woken at launch was started before the telemetry collector was
 * listening, so it never got the telemetry settings, and the live count guard
 * then stopped it for not reporting. Runs the production wiring: startAgent, the
 * collector start and the breaker beat are read from src/main/index.ts.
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
const { createSpawnAgent } = loadTs('src/core/spawnAgent.ts');
const { LiveCountGuard, LIVE_WAIT_MS } = loadTs('src/main/liveCount.ts');
const { customSecretRef } = loadTs('src/shared/customSecrets.ts');
const gatePath = path.join(__dirname, '../src/main/collectorGate.ts');
const CollectorGate = fs.existsSync(gatePath) ? loadTs('src/main/collectorGate.ts').CollectorGate : null;

const source = ts.createSourceFile('index.ts', fs.readFileSync(path.join(__dirname, '../src/main/index.ts'), 'utf8'), ts.ScriptTarget.Latest, true);
const fn = (name) => {
  const node = source.statements.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === name);
  assert.ok(node, `production function ${name} must exist`);
  return node;
};
const collectorStart = fn('bootstrapHiveServices').body.statements.find((s) => s.getText(source).startsWith('void telemetry.start()'));
assert.ok(collectorStart, 'the collector must be started in bootstrapHiveServices');
const production = ts.transpileModule(
  `${fn('startAgent').getText(source)}\n${fn('runBreakerBeat').getText(source)}\nfunction startCollector() { ${collectorStart.getText(source)} }`,
  { compilerOptions: { target: ts.ScriptTarget.ES2022 } }
).outputText;

const ENDPOINT = 'http://127.0.0.1:4318';
const GATE_MS = 100;
/** Stands in for the parts of the app these tests do not reach. */
const idle = new Proxy(function idle() {}, { get: (_, key) => (key === Symbol.toPrimitive ? () => '' : key === 'then' ? undefined : idle), apply: () => undefined });

function office(t, telemetryStart, { gateMs = GATE_MS, secrets = {} } = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md collector gate '));
  t.after(() => removeHive(home));
  t.mock.method(os, 'homedir', () => home);
  const hive = new HiveManager(() => home);
  const live = new Set();
  const spawned = [];
  const stopped = [];
  const running = new Set();
  let now = 1_000_000;
  let turnAt = 0;
  const scope = {
    console: { log() {}, warn() {}, error() {} },
    Date: { now: () => now },
    hive,
    telemetry: { start: telemetryStart, getSpans: () => [] },
    collectorGate: CollectorGate && new CollectorGate(gateMs),
    liveCount: new LiveCountGuard(),
    createSpawnAgent,
    boundSpawnAgent: null,
    launchEnvReady: async () => {},
    claudeHookTransport: async () => ({ path: 'command', reason: 'test' }),
    readConfig: () => ({}),
    ensureClaudePermissionsAccepted: () => {},
    modelForRole: () => undefined,
    integrations: { getSecret: (ref) => secrets[ref] ?? null, listSecretRefs: () => Object.keys(secrets) },
    skillsResourceDir: () => path.join(home, 'no skills'),
    memory: { active: () => false, bin: () => null, env: () => ({}) },
    knowledge: { active: () => false, env: () => ({}) },
    brokerGrants: { grant: () => ({}), release: () => {} },
    app: { isPackaged: true },
    BACKEND_KEY_ENV: {},
    ptyManager: {
      isCommandAvailable: () => true,
      commandPath: (bin) => bin,
      spawn: (opts) => {
        if (running.has(opts.id)) return { ok: false, error: 'already running' };
        running.add(opts.id);
        spawned.push(opts);
        return { ok: true };
      }
    },
    ...Object.fromEntries(['ptyOwners', 'ptyToAgent', 'pendingInstallRelaunch', 'pendingCliMissing', 'pendingCliSetup', 'agentRuns',
      'worktreePaths', 'worktreeOrigins', 'worktreeBases', 'worktreeFinalizing', 'skillsOffAtLaunch'].map((name) => [name, new Map()])),
    // The beat.
    isLive: () => true,
    isClaudeProvider: (p) => p === 'claude',
    ptyForAgent: (id) => `pty-${id}`,
    usageProvider: { getAgentUsage: (id) => (live.has(id) ? { sessionId: 'live' } : null) },
    sampleProvesConversation: () => false,
    ledgerGate: { admits: () => false },
    workerWake: { turnHookAt: () => turnAt, noteSpawn: () => {} },
    overLimits: () => new Map(),
    lastCoordinationAt: () => 0,
    lastWorkAt: () => 0,
    breaker: { tick: () => [] },
    stopUncounted: (id) => stopped.push(id)
  };
  const names = new Proxy(scope, {
    has: () => true,
    get: (o, key) => (key === Symbol.unscopables ? undefined : key in o ? o[key] : key in globalThis ? globalThis[key] : idle)
  });
  const app = new Function('names', `with (names) { ${production}\nreturn { startAgent, runBreakerBeat, startCollector }; }`)(names);
  const start = (id = 'jim', provider = 'claude') => app.startAgent({
    id: `pty-${id}`, cwd: home, command: provider, provider, cols: 80, rows: 24,
    hive: { id, name: id, provider, cwd: home }
  }, null);
  /** The guard's own schedule: seen, a turn finished, then the wait and more. */
  const workPastTheGuard = () => {
    app.runBreakerBeat(300_000);
    turnAt = now += 1_000;
    app.runBreakerBeat(300_000);
    now += LIVE_WAIT_MS + 30_000;
    app.runBreakerBeat(300_000);
  };
  /** The agent's terminal ends, as teardownPty leaves it for the guard. */
  const end = (id = 'jim') => { running.delete(`pty-${id}`); scope.liveCount.forget(id); };
  return { hive, live, spawned, stopped, start, end, startCollector: app.startCollector, workPastTheGuard };
}

const endpointOf = (opts) => opts.env?.OTEL_EXPORTER_OTLP_ENDPOINT;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test('an agent asked to start before the collector is started or ready waits, and gets the telemetry settings', async (t) => {
  const o = office(t, async () => { await wait(20); return { ok: true, endpoint: ENDPOINT }; });
  const started = o.start(); // the start comes first: it must not deadlock
  o.startCollector();
  assert.equal((await started).ok, true);
  assert.equal(endpointOf(o.spawned[0]), ENDPOINT);
});

test('a collector that fails does not hold agents back, and they are not stopped', async (t) => {
  const o = office(t, async () => { await wait(20); return { ok: false, error: 'EADDRINUSE' }; });
  const started = o.start();
  o.startCollector();
  assert.equal((await started).ok, true);
  assert.equal(endpointOf(o.spawned[0]), undefined);
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, []);
});

test('a collector that never answers in time delays the first agents once, and they are not stopped', async (t) => {
  let answer;
  const o = office(t, () => new Promise((resolve) => { answer = resolve; }));
  const from = Date.now();
  const first = o.start('jim');
  o.startCollector();
  assert.equal((await first).ok, true);
  assert.ok(Date.now() - from >= GATE_MS - 10, 'the start waited for the time limit');
  assert.equal(endpointOf(o.spawned[0]), undefined);

  // It answers late: the collector is up, but this agent was started without it.
  answer({ ok: true, endpoint: ENDPOINT });
  await wait(0);
  assert.equal(o.hive.otelEndpoint(), ENDPOINT);
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, []);
});

test('a refused second start does not make the guard expect telemetry from the running agent', async (t) => {
  const o = office(t, async () => ({ ok: false, error: 'EADDRINUSE' }));
  o.startCollector();
  await o.start();
  o.hive.setOtelEndpoint(ENDPOINT);
  assert.equal((await o.start()).ok, false);
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, []);
});

test('the next start of an agent that missed the collector is counted, and guarded, again', async (t) => {
  const o = office(t, async () => ({ ok: false, error: 'EADDRINUSE' }));
  o.startCollector();
  await o.start();
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, []);
  o.end();
  o.hive.setOtelEndpoint(ENDPOINT);
  await o.start();
  assert.equal(endpointOf(o.spawned[1]), ENDPOINT);
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, ['jim']);
});

test('a saved secret named like a telemetry setting is not taken for the one the app gives', async (t) => {
  const o = office(t, async () => ({ ok: false, error: 'EADDRINUSE' }), { secrets: { [customSecretRef('OTEL_EXPORTER_OTLP_ENDPOINT')]: 'http://elsewhere:4318' } });
  o.startCollector();
  await o.start();
  assert.equal(endpointOf(o.spawned[0]), 'http://elsewhere:4318');
  o.hive.setOtelEndpoint(ENDPOINT);
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, []);
});

test('an agent whose person switched telemetry off is still stopped, and one that reports is not', async (t) => {
  const o = office(t, async () => ({ ok: true, endpoint: ENDPOINT }));
  o.startCollector();
  await o.start('off');
  await o.start('counted');
  o.live.add('counted');
  o.workPastTheGuard();
  assert.deepEqual(o.stopped, ['off']);
});

test('an agent of another provider does not wait for the collector', { timeout: 20_000 }, async (t) => {
  const o = office(t, () => new Promise(() => {}), { gateMs: 60_000 });
  o.startCollector();
  // Waiting for the gate would run past the test's own limit.
  assert.equal((await o.start('dev', 'gemini')).ok, true);
  assert.equal(o.spawned.length, 1);
});
