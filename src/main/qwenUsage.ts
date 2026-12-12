/**
 * Qwen Code token usage for the cost ledger, the dashboard and the breaker.
 *
 * A Qwen agent sends no hooks and no OTel, and its only other path, the proxy
 * bridge, feeds the cost ledger alone (and Qwen skips the proxy when its own
 * settings.json names a baseUrl). So a Qwen agent read as zero tokens
 * everywhere. Qwen Code (0.29.3) writes one line per model request to
 * `<runtime dir>/usage/token-usage-<YYYY-MM>.jsonl` (local month), with its
 * sessionId, model, authType, inputTokens (cached ones included),
 * outputTokens, cachedTokens, thoughtsTokens and totalTokens. This module sums
 * one session's lines into the cumulative sample the beat takes.
 *
 * Which session is the agent's: each Qwen process writes
 * `<runtime dir>/projects/<cwd slug>/chats/<sessionId>.runtime.json` with its
 * own pid and start time. The one whose pid is the agent's terminal process
 * (the pty spawns the CLI itself) and that started in this run is the agent's.
 * Two agents in one folder have two pids, so neither is counted for the other.
 * Qwen often runs its CLI in a child process of its own (relaunchAppInChildProcess:
 * always on Windows, and on macOS and Linux when a .env or settings env is
 * loaded, autoConfigureMemory raises the heap, or Node has no process.execve);
 * the child, with a new pid, writes the runtime file. So when no file carries
 * the terminal's pid, one whose process descends from it (up to three levels)
 * is the agent's, found with one async process table read (ps, or
 * Get-CimInstance on Windows).
 * No such file yet: no sample.
 *
 * Tokens, as Qwen's own totals count them (its addRecordToTotals): input is
 * inputTokens less cachedTokens, cacheRead is cachedTokens, and output is
 * Qwen's outputTokenCount: totalTokens less inputTokens when that lies between
 * outputTokens and outputTokens plus thoughtsTokens, else outputTokens, plus
 * thoughtsTokens unless the auth type's output already holds them. So thoughts
 * are never added twice, and the three add up to Qwen's totalTokens.
 *
 * Only requests from this process's start of the session on are counted: Qwen
 * writes started_at again when a process resumes a session (/resume, or the
 * app's Restart & Continue), and that session's earlier requests were counted
 * by the run that made them. Qwen's /cd also rewrites started_at, in the same
 * session and process: that keeps its count (and its runStart), as every
 * request since the count began was this process's.
 *
 * A runtime file outlives its process (Qwen removes it only on a session
 * switch or when the session is removed). So a file written by another pid
 * counts only if that process is still alive under the terminal and is the
 * one that wrote it: the same proc_start token where Qwen writes one (Linux),
 * else started before the file's started_at (a later one reuses the pid).
 * Each answer is cached per file; only a failed process table read is asked
 * again.
 *
 * Read only, on the beat, async, one read per agent at a time. Only the bytes
 * added since the last read are read. Every file is confined with realpath to
 * the runtime dir, and opened so a pipe swapped in cannot hold the read.
 */
import { execFile } from 'node:child_process';
import { open, readFile, readdir, realpath, stat } from 'node:fs/promises';
import { isAbsolute, join, relative } from 'node:path';
import { READ_FLAGS, guardHolds } from '../core/guardedFile';
import { providerSessionStore } from '../shared/resumeStore';

export interface QwenUsageTotals {
  input: number;
  output: number;
  cacheRead: number;
  cacheCreation: number;
  ts: number;
}

/** One Qwen usage snapshot, in the shape engineUsage takes. */
export interface QwenUsageSample extends QwenUsageTotals {
  agentId: string;
  sessionId: string;
  model: string;
  usd: number;
  /** When this count started from zero (the session's started_at): a resumed session keeps its id but counts again. */
  runStart: number;
}

/** What the reader needs to know about one live Qwen agent. */
export interface QwenTarget {
  /** Qwen's runtime dir for this agent's environment (resumeStore's qwen root). */
  root: string;
  /** The agent's terminal process id, which is the Qwen process. */
  pid: number;
  /** Epoch ms the terminal was spawned. */
  startedAt: number;
}

/** What qwenTargetOf needs from the terminal manager (PtyManager). */
export interface QwenPtyView {
  info(id: string): { pid: number; startedAt: number } | null;
  /** The env the pty's child was started with, or null when there is no such pty. */
  envOf(id: string): Record<string, string> | null;
  childEnv(): Record<string, string>;
}

/** A live Qwen pty's target: its pid and start, and the runtime dir the env Qwen
 *  itself was started with points to. An agent's own env (a custom secret such as
 *  QWEN_RUNTIME_DIR) moves the dir Qwen writes to. Null when there is no such pty,
 *  or a runtimeOutputDir in its settings moves the dir (resumeStore). */
export function qwenTargetOf(
  ptyId: string,
  pty: QwenPtyView,
  ctx: { home: string; cwd?: string; readText: (file: string) => string | null }
): QwenTarget | null {
  const info = pty.info(ptyId);
  if (!info) return null;
  const store = providerSessionStore('qwen', { env: pty.envOf(ptyId) ?? pty.childEnv(), home: ctx.home, cwd: ctx.cwd, readText: ctx.readText });
  return store ? { root: store.root, pid: info.pid, startedAt: info.startedAt } : null;
}

const SESSION_RE = /^[0-9A-Za-z-]{8,64}$/;
const RUNTIME_SUFFIX = '.runtime.json';
/** A runtime file is written a moment after the spawn; this much clock slack either way. */
const START_SLACK_MS = 5_000;
/** A request is logged after the session's started_at; this much slack for rounding. */
const SINCE_SLACK_MS = 1_000;
const MAX_RUNTIME_BYTES = 64 * 1024;
const READ_BLOCK_BYTES = 256 * 1024;
/** A usage line is a few hundred bytes; a longer unfinished one is not a usage line. */
const MAX_LINE_BYTES = 1024 * 1024;
/** Auth types whose outputTokens already include the thoughts (qwen-code's outputIncludesThoughts). */
const OUTPUT_HOLDS_THOUGHTS: ReadonlySet<string> = new Set(['openai', 'openai-responses', 'qwen-oauth', 'qwen-subscription']);

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0 ? value : 0;
}

/** Qwen's outputTokenCount: output with its thoughts, counted once. */
export function qwenOutputTokens(input: number, output: number, thoughts: number, total: number, authType: string): number {
  const derived = total - input;
  if (total > 0 && derived >= output && derived <= output + thoughts) return derived;
  return OUTPUT_HOLDS_THOUGHTS.has(authType) ? output : output + thoughts;
}

/** Add one usage line of `sessionId` made at or after `sinceMs` to `into`; its model when it was one, else null. */
export function addQwenUsageLine(line: string, sessionId: string, into: QwenUsageTotals, sinceMs = 0): string | null {
  // A cheap test first: most lines in a busy month are other sessions'.
  if (!line.includes(sessionId)) return null;
  let row: unknown;
  try { row = JSON.parse(line); } catch { return null; }
  if (!row || typeof row !== 'object') return null;
  const r = row as Record<string, unknown>;
  if (r.sessionId !== sessionId) return null;
  const ts = typeof r.timestamp === 'string' ? Date.parse(r.timestamp) : NaN;
  // Before this process took the session up: counted by the run that made it.
  if (Number.isFinite(ts) && ts < sinceMs) return null;
  const input = count(r.inputTokens);
  const cached = Math.min(count(r.cachedTokens), input);
  into.input += input - cached;
  into.cacheRead += cached;
  into.output += qwenOutputTokens(input, count(r.outputTokens), count(r.thoughtsTokens), count(r.totalTokens), String(r.authType));
  if (Number.isFinite(ts)) into.ts = Math.max(into.ts, ts);
  return typeof r.model === 'string' && r.model ? r.model : '';
}

/** The local months (YYYY-MM) a session that started at `fromMs` can have written to by `toMs`, one either side
 *  for a clock or zone that differs from Qwen's. At most 14. */
export function usageMonths(fromMs: number, toMs: number): string[] {
  const from = new Date(fromMs);
  let y = from.getFullYear();
  let m = from.getMonth() - 1;
  const to = new Date(toMs);
  const endKey = to.getFullYear() * 12 + to.getMonth() + 1;
  const out: string[] = [];
  while (out.length < 14) {
    if (m < 0) { m += 12; y -= 1; }
    if (m > 11) { m -= 12; y += 1; }
    if (y * 12 + m > endKey) break;
    out.push(`${y}-${String(m + 1).padStart(2, '0')}`);
    m += 1;
  }
  return out;
}

function isWithin(root: string, candidate: string): boolean {
  const rel = relative(root, candidate);
  return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel);
}

async function listDir(dir: string): Promise<string[]> {
  try { return await readdir(dir); } catch { return []; }
}

/** A small file under `root`, or null: confined, not a pipe, not over `max` bytes. */
async function readSmall(root: string, file: string, max: number): Promise<string | null> {
  try {
    const resolved = await realpath(file);
    if (!isWithin(root, resolved)) return null;
    const fh = await open(resolved, READ_FLAGS);
    try {
      const st = await fh.stat();
      if (!guardHolds(resolved, st) || st.size > max) return null;
      const buf = Buffer.alloc(st.size);
      const { bytesRead } = await fh.read(buf, 0, st.size, 0);
      return buf.subarray(0, bytesRead).toString('utf8');
    } finally {
      await fh.close();
    }
  } catch {
    return null;
  }
}

/** Where one usage file was read to, for one agent. */
interface FileState {
  ino: number;
  offset: number;
  /** Bytes after the last newline: a line still being written, kept as bytes so a character split across reads stays whole. */
  rest: Buffer;
  totals: QwenUsageTotals;
  model: string;
  any: boolean;
}

interface AgentState {
  sessionId: string;
  /** The process that wrote the session's runtime file. */
  pid: number;
  /** The session's started_at when this count began (the sample's runStart). */
  runStart: number;
  since: number;
  files: Map<string, FileState>;
}

/** A session's runtime file, as sessionOf picks it. */
interface SessionFile {
  sessionId: string;
  startedAt: number;
  /** The process that wrote it: the terminal's, or one descending from it. */
  pid: number;
}

/** A process in the table: its parent, and when it started (epoch ms; null when unknown). */
export interface PidEntry {
  ppid: number;
  startMs: number | null;
}

/** How many parent links a session's process may be below the terminal's: Qwen's
 *  supervised child (1), under a shim or interpreter the terminal started (2 or 3). */
const MAX_ANCESTOR_HOPS = 3;
/** Ancestry answers kept (pid parentage is fixed for a process's life). */
const MAX_ANCESTRY_CACHE = 512;
/** A process start time from ps is whole seconds (lstart); this much slack against started_at. */
const PID_START_SLACK_MS = 2_000;

/** Lines of `ps -axo pid=,ppid=,lstart=` (C locale: "Sun Dec  6 12:48:16 2026", local time)
 *  or the Windows form "pid ppid startMs". */
export function parsePidTable(stdout: string): Map<number, PidEntry> {
  const table = new Map<number, PidEntry>();
  for (const line of stdout.split(/\r?\n/)) {
    const m = /^\s*(\d+)\s+(\d+)(?:\s+(.+?))?\s*$/.exec(line);
    if (!m) continue;
    const when = m[3] === undefined ? NaN : /^\d+$/.test(m[3]) ? Number(m[3]) : Date.parse(m[3]);
    table.set(Number(m[1]), { ppid: Number(m[2]), startMs: Number.isFinite(when) ? when : null });
  }
  return table;
}

type ExecFile = (file: string, args: string[], opts: object, cb: (err: Error | null, stdout: string) => void) => unknown;

/** Every process's parent and start, read with one async call. Empty when the read
 *  fails or times out: partial output is never used, as a missing parent would read
 *  as "not under the terminal" and be cached. */
export function readPidTable(
  platform: NodeJS.Platform = process.platform,
  run: ExecFile = execFile as unknown as ExecFile
): Promise<Map<number, PidEntry>> {
  const [file, args] = platform === 'win32'
    ? ['powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
        'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId) $($_.ParentProcessId) $(if ($_.CreationDate) { ([DateTimeOffset]$_.CreationDate).ToUnixTimeMilliseconds() })" }']]
    : ['ps', ['-axo', 'pid=,ppid=,lstart=']];
  return new Promise((resolve) => {
    try {
      run(file, args as string[], { timeout: 10_000, windowsHide: true, maxBuffer: 8 * 1024 * 1024, env: { ...process.env, LC_ALL: 'C' } },
        (err, stdout) => resolve(err ? new Map() : parsePidTable(String(stdout ?? ''))));
    } catch {
      resolve(new Map());
    }
  });
}

/** Qwen's own proc_start token for a pid (its readProcStartToken): Linux only,
 *  "<boot id>:<start time in clock ticks>" from /proc; null elsewhere or when unreadable. */
export async function procStartToken(
  pid: number,
  platform: NodeJS.Platform = process.platform,
  readText: (file: string) => Promise<string> = (file) => readFile(file, 'utf8')
): Promise<string | null> {
  if (platform !== 'linux' || !Number.isInteger(pid) || pid <= 0) return null;
  try {
    const bootId = (await readText('/proc/sys/kernel/random/boot_id')).trim();
    if (!/^[0-9a-f-]+$/i.test(bootId)) return null;
    const raw = await readText(`/proc/${pid}/stat`);
    const commEnd = raw.lastIndexOf(')');
    if (commEnd === -1) return null;
    const startTime = raw.slice(commEnd + 1).trim().split(/\s+/)[19];
    return startTime !== undefined && /^\d+$/.test(startTime) ? `${bootId}:${startTime}` : null;
  } catch {
    return null;
  }
}

/** True when `ancestor` is `pid`'s parent, or that parent's, up to MAX_ANCESTOR_HOPS links. */
export function descendsFrom(table: Map<number, PidEntry>, pid: number, ancestor: number): boolean {
  let at = pid;
  for (let hop = 0; hop < MAX_ANCESTOR_HOPS; hop++) {
    const parent = table.get(at)?.ppid;
    if (parent === undefined || parent <= 0 || parent === at) return false;
    if (parent === ancestor) return true;
    at = parent;
  }
  return false;
}

const zero = (): QwenUsageTotals => ({ input: 0, output: 0, cacheRead: 0, cacheCreation: 0, ts: 0 });

export class QwenUsageReader {
  private readonly agents = new Map<string, AgentState>();
  /** Bumped by forget, so a read in flight then does not put the dead run's state back.
   *  Kept only while a read of the agent is in flight (reading). */
  private readonly generations = new Map<string, number>();
  /** Reads in flight per agent. */
  private readonly reading = new Map<string, number>();

  /** `${terminal pid}/${runtime pid}/${started}` to whether that process descends from the terminal. */
  private readonly ancestry = new Map<string, boolean>();

  constructor(
    private readonly now: () => number = Date.now,
    /** Every process's parent and start (readPidTable); tests hand in their own. */
    private readonly pidTable: () => Promise<Map<number, PidEntry>> = () => readPidTable(),
    /** Qwen's proc_start token for a live pid (procStartToken); tests hand in their own. */
    private readonly procStart: (pid: number) => Promise<string | null> = (pid) => procStartToken(pid)
  ) {}

  /** The session the Qwen process `pid` (or its own child) started in this run, newest first; null when none is on disk yet. */
  async sessionOf(target: QwenTarget): Promise<SessionFile | null> {
    let root: string;
    try { root = await realpath(target.root); } catch { return null; }
    let best: SessionFile | null = null;
    // Sessions of this run written by another pid: the terminal's, if that pid descends from it.
    const others: (SessionFile & { procStart: string | null })[] = [];
    for (const project of await listDir(join(root, 'projects'))) {
      const chats = join(root, 'projects', project, 'chats');
      for (const entry of await listDir(chats)) {
        if (!entry.endsWith(RUNTIME_SUFFIX)) continue;
        const file = join(chats, entry);
        // Written when its process started: one older than this run is another process's.
        try { if ((await stat(file)).mtimeMs < target.startedAt - START_SLACK_MS) continue; } catch { continue; }
        const text = await readSmall(root, file, MAX_RUNTIME_BYTES);
        if (!text) continue;
        let rt: Record<string, unknown>;
        try { rt = JSON.parse(text) as Record<string, unknown>; } catch { continue; }
        const sid = rt.session_id;
        const started = typeof rt.started_at === 'number' ? rt.started_at * 1000 : NaN;
        if (typeof rt.pid !== 'number' || typeof sid !== 'string' || !SESSION_RE.test(sid)) continue;
        if (!Number.isFinite(started) || started < target.startedAt - START_SLACK_MS) continue;
        if (rt.pid !== target.pid) {
          others.push({ pid: rt.pid, sessionId: sid, startedAt: started, procStart: typeof rt.proc_start === 'string' ? rt.proc_start : null });
          continue;
        }
        if (!best || started > best.startedAt) best = { sessionId: sid, startedAt: started, pid: rt.pid };
      }
    }
    if (!best && others.length) {
      let table: Promise<Map<number, PidEntry>> | null = null;
      const once = (): Promise<Map<number, PidEntry>> => (table ??= this.pidTable().catch(() => new Map<number, PidEntry>()));
      for (const o of others) {
        if (!(await this.descends(o, target.pid, once))) continue;
        if (!best || o.startedAt > best.startedAt) best = { sessionId: o.sessionId, startedAt: o.startedAt, pid: o.pid };
      }
    }
    return best;
  }

  /** The agent's session totals and model, or null when it has no request on disk yet. */
  async read(agentId: string, target: QwenTarget): Promise<{ sessionId: string; startedAt: number; model: string; totals: QwenUsageTotals } | null> {
    this.reading.set(agentId, (this.reading.get(agentId) ?? 0) + 1);
    try {
      return await this.readSession(agentId, target);
    } finally {
      const left = (this.reading.get(agentId) ?? 1) - 1;
      if (left > 0) this.reading.set(agentId, left);
      else { this.reading.delete(agentId); this.generations.delete(agentId); }
    }
  }

  private async readSession(agentId: string, target: QwenTarget): Promise<{ sessionId: string; startedAt: number; model: string; totals: QwenUsageTotals } | null> {
    const generation = this.generations.get(agentId) ?? 0;
    const session = await this.sessionOf(target);
    if (!session) return null;
    let root: string;
    try { root = await realpath(target.root); } catch { return null; }
    let agent = this.agents.get(agentId);
    // A new session (a new process, /clear or /resume in this one) counts from zero, as its own sample.
    // The same session in the same process keeps its count: Qwen's /cd rewrites started_at
    // (refreshCurrentRuntimeStatus), and every request since this count began was this process's.
    if (!agent || agent.sessionId !== session.sessionId || agent.pid !== session.pid) {
      agent = { sessionId: session.sessionId, pid: session.pid, runStart: session.startedAt, since: session.startedAt - SINCE_SLACK_MS, files: new Map() };
    }
    const { since, runStart } = agent;
    const totals = zero();
    let model = '';
    let any = false;
    for (const month of usageMonths(runStart, this.now())) {
      const state = await this.readFile(root, join(root, 'usage', `token-usage-${month}.jsonl`), session.sessionId, since, agent.files.get(month));
      if (!state) { agent.files.delete(month); continue; }
      agent.files.set(month, state);
      if (!state.any) continue;
      any = true;
      totals.input += state.totals.input;
      totals.output += state.totals.output;
      totals.cacheRead += state.totals.cacheRead;
      totals.ts = Math.max(totals.ts, state.totals.ts);
      if (state.model) model = state.model;
    }
    if ((this.generations.get(agentId) ?? 0) === generation) this.agents.set(agentId, agent);
    if (!any) return null;
    return { sessionId: session.sessionId, startedAt: runStart, model, totals: { ...totals, ts: totals.ts || this.now() } };
  }

  /** One month's file read on from `prior`; null when it is not there (or cannot be read). */
  private async readFile(root: string, path: string, sessionId: string, since: number, prior: FileState | undefined): Promise<FileState | null> {
    try {
      const resolved = await realpath(path);
      if (!isWithin(root, resolved)) return null;
      const file = await open(resolved, READ_FLAGS);
      try {
        const opened = await file.stat();
        if (!guardHolds(resolved, opened)) return null;
        // A new file under the same name, or one that shrank: read it from the start.
        let state: FileState = prior && prior.ino === opened.ino && opened.size >= prior.offset
          ? { ...prior, totals: { ...prior.totals } }
          : { ino: opened.ino, offset: 0, rest: Buffer.alloc(0), totals: zero(), model: '', any: false };
        while (state.offset < opened.size) {
          const length = Math.min(READ_BLOCK_BYTES, opened.size - state.offset);
          const block = Buffer.allocUnsafe(length);
          const { bytesRead } = await file.read(block, 0, length, state.offset);
          if (!bytesRead) break;
          state.offset += bytesRead;
          // Split on newline bytes, then decode whole lines: a character that falls across two reads stays whole.
          const bytes = state.rest.length ? Buffer.concat([state.rest, block.subarray(0, bytesRead)]) : block.subarray(0, bytesRead);
          const end = bytes.lastIndexOf(0x0a);
          // After the last newline may be a line Qwen is still writing: kept, and read whole next time.
          state.rest = Buffer.from(bytes.subarray(end + 1));
          if (state.rest.length > MAX_LINE_BYTES) state.rest = Buffer.alloc(0);
          const lines = end < 0 ? [] : bytes.subarray(0, end).toString('utf8').split('\n');
          for (const line of lines) {
            const model = addQwenUsageLine(line, sessionId, state.totals, since);
            if (model === null) continue;
            state.any = true;
            if (model) state.model = model;
          }
        }
        return state;
      } finally {
        await file.close();
      }
    } catch {
      return null;
    }
  }

  /** Whether the process that wrote this session file descends from the terminal `ancestor`.
   *  Read once per file, then cached, "no" included: a process's parent is fixed for its
   *  life, and one absent from a good table has exited (Qwen leaves its runtime file behind
   *  on exit). Only a failed read (empty table) is asked again. */
  private async descends(
    file: { pid: number; startedAt: number; procStart: string | null },
    ancestor: number,
    pidTable: () => Promise<Map<number, PidEntry>>
  ): Promise<boolean> {
    const key = `${ancestor}/${file.pid}/${file.startedAt}`;
    const known = this.ancestry.get(key);
    if (known !== undefined) return known;
    const table = await pidTable();
    if (table.size === 0) return false;
    const entry = table.get(file.pid);
    const yes = entry !== undefined && descendsFrom(table, file.pid, ancestor) && await this.sameWriter(file, entry);
    if (this.ancestry.size >= MAX_ANCESTRY_CACHE) this.ancestry.clear();
    this.ancestry.set(key, yes);
    return yes;
  }

  /** Whether the live process with the file's pid is the one that wrote the file, not a
   *  later process reusing the pid. Where Qwen wrote a proc_start token and it can be read
   *  again (Linux), the token alone decides, as Qwen's own isSameProcess: it is exact and
   *  does not move with the wall clock. Elsewhere (macOS, Windows, or /proc unreadable),
   *  the process must have started no later than the file's started_at: the writer was
   *  running when it wrote it. */
  private async sameWriter(file: { pid: number; startedAt: number; procStart: string | null }, entry: PidEntry): Promise<boolean> {
    if (file.procStart !== null) {
      let current: string | null;
      try { current = await this.procStart(file.pid); } catch { current = null; }
      if (current !== null) return current === file.procStart;
    }
    return entry.startMs === null || entry.startMs <= file.startedAt + PID_START_SLACK_MS;
  }

  forget(agentId: string): void {
    this.agents.delete(agentId);
    // Only a read in flight needs the bump; the last read to end drops it.
    if (this.reading.has(agentId)) this.generations.set(agentId, (this.generations.get(agentId) ?? 0) + 1);
  }
}

export interface QwenUsageSchedulerDeps {
  /** The agent's Qwen runtime dir, pid and start, or null when it is not a live Qwen agent (or its dir cannot be told). */
  target(agentId: string): QwenTarget | null;
  /** Where a fresh snapshot goes (engineUsage). */
  ingest(sample: QwenUsageSample): void;
  /** The reader; tests hand in one of their own. */
  reader?: Pick<QwenUsageReader, 'read' | 'forget'>;
}

/** Reads on the beat: one read per agent at a time, async, and a read that was in flight when the agent was
 *  forgotten is dropped (the Codex and agy schedulers' epoch). No electron import. */
export class QwenUsageScheduler {
  private readonly busy = new Set<string>();
  private readonly epochs = new Map<string, number>();
  private readonly reader: Pick<QwenUsageReader, 'read' | 'forget'>;

  constructor(private readonly deps: QwenUsageSchedulerDeps) {
    this.reader = deps.reader ?? new QwenUsageReader();
  }

  /** Start a read for this agent unless one is running. Resolves when it is done; never rejects. */
  poll(agentId: string): Promise<void> {
    if (!agentId || this.busy.has(agentId)) return Promise.resolve();
    const target = this.deps.target(agentId);
    if (!target) return Promise.resolve();
    this.busy.add(agentId);
    const epoch = this.epochOf(agentId);
    return (async () => {
      try {
        const usage = await this.reader.read(agentId, target);
        // Forgotten while the read was in flight: this is the dead run's total.
        if (!usage || this.epochOf(agentId) !== epoch) return;
        this.deps.ingest({ agentId, sessionId: usage.sessionId, runStart: usage.startedAt, model: usage.model, usd: 0, ...usage.totals });
      } catch { /* usage must never affect the beat */ } finally {
        this.busy.delete(agentId);
      }
    })();
  }

  /** The agent's PTY is torn down: invalidate a read in flight and start the next run's count afresh. */
  forget(agentId: string): void {
    this.epochs.set(agentId, this.epochOf(agentId) + 1);
    this.reader.forget(agentId);
  }

  private epochOf(agentId: string): number {
    return this.epochs.get(agentId) ?? 0;
  }
}
