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

const { QwenUsageReader, QwenUsageScheduler, addQwenUsageLine, usageMonths, qwenTargetOf, parsePidTable, descendsFrom, readPidTable, procStartToken } = loadTs('src/main/qwenUsage.ts');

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
    schemaVersion: 1, id: 'x', timestamp: new Date().toISOString(), localDate: '2026-12-03', localMonth: '2026-12',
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

test('Qwen\'s own child process writes the session: it is still the agent\'s, and only its', async () => {
  // Qwen relaunches its CLI in a child (always on Windows; on macOS and Linux when a .env
  // or settings env is loaded, or autoConfigureMemory is on): the child's pid is in the file.
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 5555, start + 500); // andy's Qwen child, under andy's terminal 4242
  runtime(root, SID_B, 7777, start + 600); // bob's, under bob's terminal 9999, same folder
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0) + line(SID_B, 7000, 70, 0));
  let reads = 0;
  const pt = (pairs) => new Map(pairs.map(([pid, ppid, startMs = null]) => [pid, { ppid, startMs }]));
  const table = pt([[5555, 4242], [4242, 1], [7777, 9999], [9999, 1]]);
  const r = new QwenUsageReader(() => NOW, async () => { reads++; return table; });
  const andy = await r.read('andy', { root, pid: 4242, startedAt: start });
  assert.deepEqual([andy.sessionId, andy.totals.input], [SID_A, 100]);
  assert.equal(reads, 1, 'one process table read for every candidate');
  const bob = await r.read('bob', { root, pid: 9999, startedAt: start });
  assert.deepEqual([bob.sessionId, bob.totals.input], [SID_B, 7000], 'two agents in one folder stay apart');
  // Parentage is fixed for a process's life: the next beats ask nothing.
  await r.read('andy', { root, pid: 4242, startedAt: start });
  await r.read('bob', { root, pid: 9999, startedAt: start });
  assert.equal(reads, 2);
  // A terminal whose pid wrote its own file never reads the table.
  const direct = home();
  runtime(direct, SID_A, 4242, start + 500);
  runtime(direct, SID_B, 5555, start + 900);
  fs.writeFileSync(usageFile(direct, MONTH), line(SID_A, 100, 10, 0) + line(SID_B, 7000, 70, 0));
  assert.equal((await r.read('carol', { root: direct, pid: 4242, startedAt: start })).sessionId, SID_A);
  assert.equal(reads, 2);
  // A file whose process is gone (Qwen leaves it on exit): "no", and cached after a good read.
  const stranger = home();
  runtime(stranger, SID_A, 8888, start + 500);
  fs.writeFileSync(usageFile(stranger, MONTH), line(SID_A, 100, 10, 0));
  assert.equal(await r.read('dave', { root: stranger, pid: 4242, startedAt: start }), null);
  for (let beat = 0; beat < 5; beat++) assert.equal(await r.read('dave', { root: stranger, pid: 4242, startedAt: start }), null);
  assert.equal(reads, 3, 'an exited process is not asked about every beat');
});

test('a failed process table read is not cached: the next beat asks again', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 5555, start + 500);
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0));
  const answers = [() => Promise.reject(new Error('ps missing')), () => Promise.resolve(new Map()),
    () => Promise.resolve(new Map([[5555, { ppid: 4242, startMs: null }]]))];
  let reads = 0;
  const r = new QwenUsageReader(() => NOW, () => answers[reads++]());
  const t = { root, pid: 4242, startedAt: start };
  assert.equal(await r.read('andy', t), null, 'the read threw');
  assert.equal(await r.read('andy', t), null, 'the read came back empty');
  assert.equal((await r.read('andy', t)).sessionId, SID_A, 'a good read finds it');
  assert.equal(reads, 3);
});

test('a reused pid does not adopt another session: start time, and Qwen\'s proc_start on Linux', async () => {
  const start = NOW - 60_000;
  const fileStart = start + 500;
  const at = (procStart) => {
    const root = home();
    runtime(root, SID_A, 5555, fileStart);
    if (procStart) {
      const f = path.join(root, 'projects', '-work-app', 'chats', `${SID_A}.runtime.json`);
      fs.writeFileSync(f, JSON.stringify({ ...JSON.parse(fs.readFileSync(f, 'utf8')), proc_start: procStart }));
    }
    fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0));
    return { root, pid: 4242, startedAt: start };
  };
  const reader = (startMs, token = null) =>
    new QwenUsageReader(() => NOW, async () => new Map([[5555, { ppid: 4242, startMs }]]), async () => token);
  // The pid now belongs to a process under the terminal that started after the file was written.
  assert.equal(await reader(fileStart + 60_000).read('a', at()), null, 'started after the file: a reused pid');
  assert.equal((await reader(fileStart - 3_000).read('a', at())).sessionId, SID_A, 'started before it: the writer');
  assert.equal((await reader(fileStart + 1_500).read('a', at())).sessionId, SID_A, 'ps start is whole seconds: slack');
  assert.equal((await reader(null).read('a', at())).sessionId, SID_A, 'no start time known: the pid decides');
  // Linux: the file's proc_start must be the live process's, as Qwen checks it.
  assert.equal(await reader(null, 'boot:222').read('a', at('boot:111')), null, 'another process');
  assert.equal((await reader(null, 'boot:111').read('a', at('boot:111'))).sessionId, SID_A, 'the same process');
  assert.equal((await reader(null, null).read('a', at('boot:111'))).sessionId, SID_A, 'unreadable here: the pid decides');
  // Linux: where the token can be compared it alone decides, so a wall clock stepped
  // forward after the child started (ps then shows a later start) cannot reject it...
  const stepped = fileStart + 60_000;
  assert.equal((await reader(stepped, 'boot:111').read('a', at('boot:111'))).sessionId, SID_A, 'same token: the start time is not asked');
  assert.equal(await reader(fileStart - 3_000, 'boot:222').read('a', at('boot:111')), null, 'other token: rejected even with an earlier start');
  // ...while with no token to compare (macOS and Windows write none; /proc unreadable) the start time still guards.
  assert.equal(await reader(stepped, null).read('a', at()), null, 'no proc_start in the file');
  assert.equal(await reader(stepped, null).read('a', at('boot:111')), null, 'a token in the file that cannot be read again');
});

test('procStartToken reads Qwen\'s token on Linux, and nothing elsewhere', async () => {
  const stat = '4242 (qwen (cli)) S 1 4242 4242 0 -1 4194560 100 0 0 0 5 2 0 0 20 0 11 0 987654 123 456';
  const files = { '/proc/sys/kernel/random/boot_id': 'ab12-cd34\n', '/proc/4242/stat': stat };
  const readText = async (f) => { if (f in files) return files[f]; throw new Error('ENOENT'); };
  assert.equal(await procStartToken(4242, 'linux', readText), 'ab12-cd34:987654', 'field 22, after a comm with ) in it');
  assert.equal(await procStartToken(4243, 'linux', readText), null, 'gone');
  assert.equal(await procStartToken(4242, 'darwin', readText), null, 'Linux only, as Qwen writes it');
});

test('readPidTable: an error or a timeout gives an empty table, never a partial one', async () => {
  const ok = (stdout) => (file, args, opts, cb) => { cb(null, stdout); };
  const got = await readPidTable('darwin', ok('    1     0 Sun Dec  6 12:00:00 2026\n 5555     1 Sun Dec  6 12:48:16 2026\n'));
  assert.deepEqual([...got.keys()], [1, 5555]);
  assert.equal(got.get(5555).startMs, new Date(2026, 11, 6, 12, 48, 16).getTime());
  // execFile kills ps on the 10 s timeout and still hands back what it printed.
  const timedOut = (file, args, opts, cb) => { const e = new Error('timeout'); e.killed = true; e.signal = 'SIGTERM'; cb(e, ' 5555  412 Sun Dec  6 12:48:16 2026\n 412'); };
  assert.equal((await readPidTable('darwin', timedOut)).size, 0);
  assert.equal((await readPidTable('linux', (f, a, o, cb) => cb(Object.assign(new Error('spawn ps ENOENT'), { code: 'ENOENT' }), ''))).size, 0, 'no ps (BusyBox, minimal images)');
  assert.equal((await readPidTable('linux', () => { throw new Error('EAGAIN'); })).size, 0, 'spawn throws');
  // What each platform runs.
  const seen = [];
  const spy = (file, args, opts, cb) => { seen.push([file, args[args.length - 1], opts.env.LC_ALL, opts.timeout]); cb(null, ''); };
  await readPidTable('darwin', spy);
  await readPidTable('win32', spy);
  assert.deepEqual(seen[0], ['ps', 'pid=,ppid=,lstart=', 'C', 10_000]);
  assert.equal(seen[1][0], 'powershell.exe');
  assert.match(seen[1][1], /Get-CimInstance Win32_Process/);
});

test('Qwen\'s /cd rewrites started_at in the same session: the count goes on, its runStart too', async () => {
  const root = home();
  const start = NOW - 120_000;
  const t1 = start + 500;
  const ts = (ms) => ({ timestamp: new Date(ms).toISOString() });
  runtime(root, SID_A, 4242, t1);
  const file = usageFile(root, MONTH);
  fs.writeFileSync(file, line(SID_A, 100, 10, 0, ts(t1 + 10_000)));
  const r = new QwenUsageReader(() => NOW);
  const t = { root, pid: 4242, startedAt: start };
  assert.equal((await r.read('andy', t)).totals.input, 100);
  // A request, then /cd before the next beat: same session, same process, a later started_at.
  fs.appendFileSync(file, line(SID_A, 200, 20, 0, ts(t1 + 40_000)));
  const t2 = t1 + 50_000;
  runtime(root, SID_A, 4242, t2);
  fs.appendFileSync(file, line(SID_A, 400, 40, 0, ts(t2 + 5_000)));
  const after = await r.read('andy', t);
  assert.equal(after.totals.input, 700, 'nothing is lost or counted again');
  assert.equal(after.startedAt, t1, 'the same runStart: token limits and the fleet rate go on');
  // A new process resuming the same session (Restart & Continue) still starts its own count.
  runtime(root, SID_A, 4343, t2 + 20_000);
  fs.appendFileSync(file, line(SID_A, 800, 80, 0, ts(t2 + 25_000)));
  const resumed = await r.read('andy', { root, pid: 4343, startedAt: t2 + 19_000 });
  assert.deepEqual([resumed.totals.input, resumed.startedAt], [800, t2 + 20_000]);
});

test('the process table: ps and Windows lines parse, and descent stops after three links', () => {
  const ps = parsePidTable('    1     0 Sun Dec  6 12:00:00 2026\n  412     1 Sun Dec  6 12:30:05 2026\n 5555  412\n');
  assert.deepEqual([...ps], [[1, { ppid: 0, startMs: new Date(2026, 11, 6, 12, 0, 0).getTime() }],
    [412, { ppid: 1, startMs: new Date(2026, 11, 6, 12, 30, 5).getTime() }], [5555, { ppid: 412, startMs: null }]]);
  const win = parsePidTable('4 0 \r\n1200 4 1796578510609\r\n1300 1200 1796578511000\r\n\r\n');
  assert.deepEqual([...win], [[4, { ppid: 0, startMs: null }], [1200, { ppid: 4, startMs: 1796578510609 }], [1300, { ppid: 1200, startMs: 1796578511000 }]]);
  const chain = new Map([[5, 4], [4, 3], [3, 2], [2, 1], [1, 0]].map(([p, pp]) => [p, { ppid: pp, startMs: null }]));
  assert.equal(descendsFrom(chain, 5, 4), true);
  assert.equal(descendsFrom(chain, 5, 2), true, 'three links up');
  assert.equal(descendsFrom(chain, 5, 1), false, 'four links is too far');
  assert.equal(descendsFrom(chain, 5, 5), false, 'a process does not descend from itself');
  assert.equal(descendsFrom(new Map([[7, { ppid: 7, startMs: null }]]), 7, 1), false, 'a loop ends');
});

test('a real child process: the default table finds the session its pid wrote', { skip: process.platform === 'win32' }, async (t) => {
  const { spawn } = require('node:child_process');
  // The terminal stands in as a shell that starts a child, as Qwen's supervisor does.
  const parent = spawn('/bin/sh', ['-c', 'sleep 30 & echo $!; wait'], { stdio: ['ignore', 'pipe', 'ignore'] });
  t.after(() => { try { process.kill(-parent.pid); } catch {} try { parent.kill('SIGKILL'); } catch {} });
  const childPid = await new Promise((resolve) => parent.stdout.once('data', (d) => resolve(Number(String(d).trim()))));
  t.after(() => { try { process.kill(childPid, 'SIGKILL'); } catch {} });
  const root = home();
  const start = Date.now() - 1000;
  runtime(root, SID_A, childPid, start + 500);
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0));
  const r = new QwenUsageReader();
  const got = await r.read('andy', { root, pid: parent.pid, startedAt: start });
  assert.ok(got, 'the child\'s session is found through the real process table');
  assert.equal(got.sessionId, SID_A);
  // Another terminal, a sibling of that shell: the child does not descend from it.
  const other = spawn('/bin/sh', ['-c', 'sleep 30'], { stdio: 'ignore' });
  t.after(() => { try { other.kill('SIGKILL'); } catch {} });
  assert.equal(await r.read('bob', { root, pid: other.pid, startedAt: start }), null, 'not for a process it does not descend from');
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

test('thoughts: Qwen\'s own output count, so they are never added twice', () => {
  const into = () => ({ input: 0, output: 0, cacheRead: 0, cacheCreation: 0, ts: 0 });
  // Total says the output already holds the thoughts, whatever the auth type: not added again.
  const a = into();
  addQwenUsageLine(line(SID_A, 10, 12, 0, { thoughtsTokens: 7, authType: 'some-new-auth', totalTokens: 22 }), SID_A, a);
  assert.equal(a.output, 12);
  // Total says they come on top: added once.
  const b = into();
  addQwenUsageLine(line(SID_A, 10, 5, 0, { thoughtsTokens: 7, authType: 'gemini', totalTokens: 22 }), SID_A, b);
  assert.equal(b.output, 12);
  assert.equal(b.input + b.output + b.cacheRead, 22, 'adds up to totalTokens');
  // No usable total: the auth type decides, as in Qwen.
  const c = into();
  addQwenUsageLine(line(SID_A, 10, 5, 0, { thoughtsTokens: 7, authType: 'openai-responses', totalTokens: 0 }), SID_A, c);
  assert.equal(c.output, 5);
  const d = into();
  addQwenUsageLine(line(SID_A, 10, 5, 0, { thoughtsTokens: 7, authType: 'gemini', totalTokens: 0 }), SID_A, d);
  assert.equal(d.output, 12);
  assert.equal(addQwenUsageLine('{not json', SID_A, d), null);
  assert.equal(addQwenUsageLine(line(SID_B, 1, 1, 0), SID_A, d), null);
});

test('a resumed session counts only what this process sent, not the session\'s earlier requests', async () => {
  const root = home();
  const start = NOW - 60_000;
  // Qwen writes started_at again when it resumes a session: the runtime file says "from now".
  runtime(root, SID_A, 4242, start + 2_000);
  const before = new Date(NOW - 7 * 86_400_000).toISOString();
  const after = new Date(start + 30_000).toISOString();
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 2_000_000, 9_000, 0, { timestamp: before }) + line(SID_A, 300, 30, 0, { timestamp: after }));
  const got = await new QwenUsageReader(() => NOW).read('andy', { root, pid: 4242, startedAt: start });
  assert.equal(got.totals.input, 300);
  assert.equal(got.totals.output, 30);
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
    read: () => new Promise((resolve) => { release = () => resolve({ sessionId: SID_A, startedAt: 7000, model: 'm', totals: { input: 1, output: 2, cacheRead: 3, cacheCreation: 0, ts: 9 } }); }),
    forget: () => {}
  };
  const s = new QwenUsageScheduler({ target: (id) => (id === 'none' ? null : { root: '/r', pid: 1, startedAt: 0 }), ingest: (x) => seen.push(x), reader });
  await s.poll('none');
  const first = s.poll('andy');
  await s.poll('andy'); // still busy: no second read
  release();
  await first;
  assert.deepEqual(seen, [{ agentId: 'andy', sessionId: SID_A, runStart: 7000, model: 'm', usd: 0, input: 1, output: 2, cacheRead: 3, cacheCreation: 0, ts: 9 }]);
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
  assert.match(src, /new QwenUsageScheduler\(\{[\s\S]*?ingest: \(sample\) => engineUsage\.ingest\(sample\)/);
});

test('with the proxy live, its proxy- id never becomes a Qwen agent\'s resume key', async (t) => {
  const { HiveManager } = loadTs('src/main/hive.ts');
  const { sessionIdFits } = loadTs('src/shared/resumeStore.ts');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qwen-proxy-key-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const hive = new HiveManager(() => dir);
  // A Qwen agent gets its proxy sidecar here: the proxy is live, as in the default setup.
  t.after(() => hive.stopAllProxyBridges());
  await hive.ensureAgent({ id: 'q1', name: 'Q', provider: 'qwen', cwd: dir });
  const PROXY = 'proxy-q1-0123456789ab';
  const sessions = () => fs.readFileSync(path.join(dir, 'hive', 'log.jsonl'), 'utf8').split('\n').filter((l) => l.includes('"kind":"session"')).length;
  // The beat records Qwen's own id; the proxy's hooks (CostSample, PostToolUse, Stop) keep stamping theirs.
  for (let i = 0; i < 3; i += 1) {
    hive.recordSession('q1', SID_A);
    hive.recordSession('q1', PROXY);
  }
  assert.equal(hive.registry().agents.q1.sessionId, SID_A);
  assert.equal(sessions(), 1, 'registry.json written once, not on every flip');
  assert.equal(sessionIdFits('qwen', PROXY), false);
  assert.equal(sessionIdFits('qwen', SID_A), true);
  assert.equal(sessionIdFits('crush', PROXY), true, 'other engines unchanged');
});

test('a character split across two reads is decoded whole', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start + 500);
  const model = 'qwen-ñ-模型';
  // Pad with another session's lines so the model's first multibyte character straddles the 256 KB read boundary.
  const target = line(SID_A, 100, 10, 0, { model });
  const lead = target.indexOf('ñ');
  const pad = line(SID_B, 1, 1, 0);
  let body = '';
  while (Buffer.byteLength(body) + Buffer.byteLength(pad) <= 256 * 1024 - lead - 1 - 400) body += pad;
  const filler = 256 * 1024 - lead - 1 - Buffer.byteLength(body);
  body += line(SID_B, 1, 1, 0, { note: 'x'.repeat(filler - Buffer.byteLength(line(SID_B, 1, 1, 0, { note: '' }))) });
  body += target;
  assert.equal(Buffer.from(body).subarray(256 * 1024 - 1, 256 * 1024 + 1).toString('utf8'), 'ñ', 'the test puts ñ across the boundary');
  fs.writeFileSync(usageFile(root, MONTH), body);
  const got = await new QwenUsageReader(() => NOW).read('andy', { root, pid: 4242, startedAt: start });
  assert.equal(got.model, model);
  assert.equal(got.totals.output, 10);
});

test('a read in flight when the agent is forgotten does not put its state back', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start + 500);
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0));
  const r = new QwenUsageReader(() => NOW);
  const reading = r.read('andy', { root, pid: 4242, startedAt: start });
  r.forget('andy');
  await reading;
  assert.equal(r.agents.has('andy'), false);
  await r.read('andy', { root, pid: 4242, startedAt: start });
  assert.equal(r.agents.has('andy'), true, 'the next read keeps its state as usual');
});

test('forget keeps nothing for an agent once no read of it is in flight', async () => {
  const root = home();
  const start = NOW - 60_000;
  runtime(root, SID_A, 4242, start + 500);
  fs.writeFileSync(usageFile(root, MONTH), line(SID_A, 100, 10, 0));
  const t = { root, pid: 4242, startedAt: start };
  const r = new QwenUsageReader(() => NOW);
  // No read in flight: nothing is left behind.
  await r.read('andy', t);
  r.forget('andy');
  r.forget('gone');
  assert.equal(r.generations.size, 0);
  assert.equal(r.reading.size, 0);
  // Forgotten during one read while a later read runs: the earlier read is still dropped,
  // the later one keeps its state, and the map is empty once both end.
  // The later one reads a folder of its own, held until the earlier one has ended: both race on the disk otherwise.
  const later = home();
  runtime(later, SID_A, 4242, start + 500);
  fs.writeFileSync(usageFile(later, MONTH), line(SID_A, 100, 10, 0));
  let go;
  const held = new Promise((resolve) => { go = resolve; });
  const readFile = r.readFile.bind(r);
  r.readFile = async (dir, ...rest) => { if (dir === fs.realpathSync(later)) await held; return readFile(dir, ...rest); };
  const first = r.read('andy', t);
  r.forget('andy');
  const second = r.read('andy', { ...t, root: later });
  await first;
  assert.equal(r.agents.has('andy'), false, 'the read from before forget put nothing back');
  assert.equal(r.generations.get('andy'), 1, 'kept while a read is still in flight');
  go();
  await second;
  assert.equal(r.agents.has('andy'), true, 'the read from after forget keeps its state');
  assert.equal(r.generations.size, 0);
  assert.equal(r.reading.size, 0);
});

test('token limits count a resumed Qwen session in full: a new runStart is a new count', () => {
  const { TokenUsage } = loadTs('src/main/tokenUsage.ts');
  const tu = new TokenUsage(() => null);
  const s = (value, extra) => ({ agentId: 'andy', sessionId: SID_A, ts: 1, input: value, output: 0, cacheRead: 0, cacheCreation: 0, model: 'm', usd: 0, ...extra });
  assert.equal(tu.record(s(5000, { runStart: 1000 }), 0), 0, 'the first sample is the baseline');
  assert.equal(tu.record(s(10000, { runStart: 1000 }), 0), 5000);
  // Restart & Continue: qwen --resume SID_A counts again from zero, and its first beat already sees 12k.
  assert.equal(tu.record(s(12000, { runStart: 2000 }), 0), 12000);
  assert.equal(tu.record(s(12500, { runStart: 2000 }), 0), 500);
  // A provider without runStart keeps the old rule: same session, higher, is the difference.
  const claude = new TokenUsage(() => null);
  claude.record(s(10000), 0);
  assert.equal(claude.record(s(12000), 0), 2000);
});

test('the reader finds Qwen\'s dir from the env Qwen was started with: a real terminal', { skip: process.platform === 'win32' }, async (t) => {
  const { PtyManager } = loadTs('src/main/pty.ts');
  const dir = home();
  const seen = path.join(home(), 'env.txt');
  const mgr = new PtyManager();
  t.after(() => mgr.killAll());
  // The agent's own env (a custom secret) sets QWEN_RUNTIME_DIR; the child prints what it got.
  const res = mgr.spawn({ id: 'qwen-env', cwd: process.cwd(), command: '/bin/sh',
    args: ['-c', `printf %s "$QWEN_RUNTIME_DIR" > '${seen}'; sleep 30`], env: { QWEN_RUNTIME_DIR: dir } });
  assert.equal(res.ok, true, `spawn failed: ${res.error}`);
  for (let i = 0; i < 100 && !(fs.existsSync(seen) && fs.readFileSync(seen, 'utf8')); i++) await new Promise((r) => setTimeout(r, 20));
  assert.equal(fs.readFileSync(seen, 'utf8'), dir, 'the child runs with the agent env');

  const ctx = { home: '/nowhere', cwd: '/work/app', readText: () => null };
  const info = mgr.info('qwen-env');
  assert.deepEqual(qwenTargetOf('qwen-env', mgr, ctx), { root: dir, pid: info.pid, startedAt: info.startedAt }, 'the target is the dir the child sees');

  // The reader then counts the session that process writes there.
  runtime(dir, SID_A, info.pid, info.startedAt);
  fs.writeFileSync(usageFile(dir, MONTH), line(SID_A, 100, 10, 0));
  const samples = [];
  const s = new QwenUsageScheduler({ target: () => qwenTargetOf('qwen-env', mgr, ctx), ingest: (x) => samples.push(x) });
  await s.poll('andy');
  assert.equal(samples.length, 1);
  assert.deepEqual([samples[0].sessionId, samples[0].input, samples[0].output, samples[0].runStart], [SID_A, 100, 10, info.startedAt]);

  // envOf hands out a copy: changing it moves nothing.
  mgr.envOf('qwen-env').QWEN_RUNTIME_DIR = '/elsewhere';
  assert.equal(qwenTargetOf('qwen-env', mgr, ctx).root, dir);
  // No such terminal: no target.
  assert.equal(qwenTargetOf('nope', mgr, ctx), null);
});
