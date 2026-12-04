'use strict';
// A Qwen agent showed no tokens anywhere: Qwen Code sends no hooks or OTel, and
// the proxy bridge feeds only the cost ledger (and is skipped when Qwen's own
// settings name a baseUrl). Qwen writes one line per request to
// <runtime dir>/usage/token-usage-<YYYY-MM>.jsonl; qwenUsage.ts sums the
// agent's own session from it, found by the pid in the session's runtime.json.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { QwenUsageReader, QwenUsageScheduler, addQwenUsageLine, usageMonths } = loadTs('src/main/qwenUsage.ts');

const SID_A = '44528962-9db6-4b79-8c07-96e8afe07adf';
const SID_B = '604ae9c1-d321-4471-b634-31079b25ecb4';

function home() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'qwen-usage-'));
}

/** A session's runtime.json, as Qwen Code 0.29.3 writes it. */
function runtime(root, sid, pid, startedAtMs, project = '-work-app') {
  const dir = path.join(root, 'projects', project, 'chats');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${sid}.runtime.json`), JSON.stringify({
    schema_version: 1, pid, proc_start: null, pid_ns: null, session_id: sid,
    work_dir: '/work/app', hostname: 'h', started_at: startedAtMs / 1000, qwen_version: '0.29.3'
  }, null, 2));
}

/** One usage line, as Qwen Code 0.29.3 writes it. */
function line(sid, input, output, cached, extra = {}) {
  return JSON.stringify({
    schemaVersion: 1, id: 'x', timestamp: '2026-12-03T15:36:04.454Z', localDate: '2026-12-03', localMonth: '2026-12',
    sessionId: sid, model: 'inkling-2-mini:latest', authType: 'openai-responses', source: 'main',
    inputTokens: input, outputTokens: output, cachedTokens: cached, thoughtsTokens: 0, totalTokens: input + output, apiDurationMs: 1,
    ...extra
  }) + '\n';
}

function usageFile(root, month) {
  const dir = path.join(root, 'usage');
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, `token-usage-${month}.jsonl`);
}

const NOW = Date.now();
const MONTH = usageMonths(NOW, NOW)[1];

test('sums the agent\'s own session: input less cached, cached as cacheRead, output; totals match Qwen\'s', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start + 500);
  fs.writeFileSync(usageFile(root, MONTH),
    line(SID_A, 16207, 739, 0) + line(SID_B, 99999, 999, 9) + line(SID_A, 30000, 500, 25000));
  const r = new QwenUsageReader(() => NOW);
  const got = await r.read('andy', { root, pid: 4242, startedAt: start });
  assert.equal(got.sessionId, SID_A);
  assert.equal(got.model, 'inkling-2-mini:latest');
  assert.deepEqual({ input: got.totals.input, output: got.totals.output, cacheRead: got.totals.cacheRead, cacheCreation: got.totals.cacheCreation },
    { input: 16207 + 5000, output: 1239, cacheRead: 25000, cacheCreation: 0 });
  assert.equal(got.totals.input + got.totals.output + got.totals.cacheRead, 16946 + 30500, 'adds up to Qwen\'s totalTokens');
});

test('a partial last line is left for the next read, then counted once whole', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start);
  const file = usageFile(root, MONTH);
  const second = line(SID_A, 200, 20, 0);
  fs.writeFileSync(file, line(SID_A, 100, 10, 0) + second.slice(0, 40));
  const r = new QwenUsageReader(() => NOW);
  const t = { root, pid: 4242, startedAt: start };
  assert.equal((await r.read('andy', t)).totals.input, 100);
  fs.appendFileSync(file, second.slice(40) + line(SID_A, 300, 30, 0));
  const got = await r.read('andy', t);
  assert.equal(got.totals.input, 600);
  assert.equal(got.totals.output, 60);
  // Nothing new: the same totals, nothing counted twice.
  assert.equal((await r.read('andy', t)).totals.input, 600);
});

test('two agents in one folder each get their own session, by pid', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start);
  runtime(root, SID_B, 5353, start + 1000);
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0) + line(SID_B, 7000, 70, 0));
  const r = new QwenUsageReader(() => NOW);
  assert.equal((await r.read('andy', { root, pid: 4242, startedAt: start })).totals.input, 100);
  assert.equal((await r.read('bob', { root, pid: 5353, startedAt: start })).totals.input, 7000);
});

test('no usage file, no runtime file, or an older process\'s runtime file: no sample', async () => {
  const start = NOW - 60_000;
  const r = new QwenUsageReader(() => NOW);
  const noUsage = home();
  runtime(noUsage, SID_A, 4242, start);
  assert.equal(await r.read('a', { root: noUsage, pid: 4242, startedAt: start }), null, 'file missing');
  const noRuntime = home();
  fs.writeFileSync(usageFile(noRuntime, MONTH), line(SID_A, 100, 10, 0));
  assert.equal(await r.read('b', { root: noRuntime, pid: 4242, startedAt: start }), null, 'session not yet known');
  const old = home();
  runtime(old, SID_A, 4242, start - 3_600_000);
  fs.writeFileSync(usageFile(old, MONTH), line(SID_A, 100, 10, 0));
  assert.equal(await r.read('c', { root: old, pid: 4242, startedAt: start }), null, 'a reused pid from an earlier run');
  assert.equal(await r.read('d', { root: path.join(noUsage, 'missing'), pid: 4242, startedAt: start }), null, 'no runtime dir');
});

test('a session that runs across a month end is summed from both months\' files', async () => {
  const root = home();
  const start = new Date(2026, 10, 30, 23, 50).getTime();
  const now = new Date(2026, 11, 1, 0, 20).getTime();
  runtime(root, SID_A, 4242, start);
  // The runtime file's mtime is now, at or after the start: fine.
  fs.writeFileSync(usageFile(root, '2026-11'), line(SID_A, 100, 10, 0));
  fs.writeFileSync(usageFile(root, '2026-12'), line(SID_A, 200, 20, 0));
  const r = new QwenUsageReader(() => now);
  const got = await r.read('andy', { root, pid: 4242, startedAt: start - 1000 });
  assert.equal(got.totals.input, 300);
  assert.equal(got.totals.output, 30);
  assert.deepEqual(usageMonths(start, now), ['2026-10', '2026-11', '2026-12', '2027-01']);
});

test('thoughts: added to output only where Qwen\'s output does not already hold them', () => {
  const into = { input: 0, output: 0, cacheRead: 0, cacheCreation: 0, ts: 0 };
  addQwenUsageLine(line(SID_A, 10, 5, 0, { thoughtsTokens: 7, authType: 'openai-responses' }), SID_A, into);
  assert.equal(into.output, 5);
  addQwenUsageLine(line(SID_A, 10, 5, 0, { thoughtsTokens: 7, authType: 'gemini' }), SID_A, into);
  assert.equal(into.output, 17);
  assert.equal(addQwenUsageLine('{not json', SID_A, into), null);
  assert.equal(addQwenUsageLine(line(SID_B, 1, 1, 0), SID_A, into), null);
});

test('a new session in the same process counts from zero as its own sample', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start);
  const file = usageFile(root, MONTH);
  fs.writeFileSync(file, line(SID_A, 100, 10, 0));
  const r = new QwenUsageReader(() => NOW);
  const t = { root, pid: 4242, startedAt: start };
  assert.equal((await r.read('andy', t)).sessionId, SID_A);
  runtime(root, SID_B, 4242, start + 30_000);
  fs.appendFileSync(file, line(SID_B, 50, 5, 0));
  const got = await r.read('andy', t);
  assert.equal(got.sessionId, SID_B);
  assert.equal(got.totals.input, 50);
});

test('the scheduler ingests the sample, one read at a time, and drops a read the agent was forgotten during', async () => {
  const seen = [];
  let release;
  const reader = {
    read: () => new Promise((resolve) => { release = () => resolve({ sessionId: SID_A, model: 'm', totals: { input: 1, output: 2, cacheRead: 3, cacheCreation: 0, ts: 9 } }); }),
    forget: () => {}
  };
  const s = new QwenUsageScheduler({ target: (id) => (id === 'none' ? null : { root: '/r', pid: 1, startedAt: 0 }), ingest: (x) => seen.push(x), reader });
  await s.poll('none');
  const first = s.poll('andy');
  await s.poll('andy'); // still busy: no second read
  release();
  await first;
  assert.deepEqual(seen, [{ agentId: 'andy', sessionId: SID_A, model: 'm', usd: 0, input: 1, output: 2, cacheRead: 3, cacheCreation: 0, ts: 9 }]);
  const second = s.poll('andy');
  s.forget('andy');
  release();
  await second;
  assert.equal(seen.length, 1, 'the dead run\'s total is dropped');
});

test('main reads a Qwen agent on the breaker beat and forgets it at teardown', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'main', 'index.ts'), 'utf8');
  const beat = src.slice(src.indexOf('function runBreakerBeat'), src.indexOf('const sample = usageProvider.getAgentUsage(id);'));
  assert.match(beat, /a\.provider === 'qwen'\) void qwenUsage\.poll\(id\)/);
  assert.match(src, /qwenUsage\.forget\(agentId\)/);
  assert.match(src, /new QwenUsageScheduler\(\{[\s\S]*?ingest: \(sample\) => \{ engineUsage\.set\(sample\.agentId, sample\); \}/);
});
