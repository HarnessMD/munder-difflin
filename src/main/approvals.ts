/**
 * The guardrail's Approvals: what an "Ask me" backstop does.
 *
 * A hook cannot wait for a person: every shim gives up after a few seconds and the
 * call then runs. So an ask never holds the call. It is refused, and the refusal puts
 * a request on the Approvals card at the top of ASK ME. The operator's Approve makes
 * a grant for that one call, and the agent runs the same call again. Deny refuses it,
 * and the same call is refused at once for a while, with no new card.
 *
 * A request and its grant are keyed on the agent, the rule, the tool, the call's
 * input and its working folder. A grant covers exactly that call, once, for 60
 * minutes. A different agent, rule, input or folder is a new request.
 *
 * Kept in `<hive>/policy/approvals.json`, so open requests outlive a restart. Agents
 * cannot write that folder while the guardrail is on (the engine's self-protection).
 * A grant is never read back from the file, nor from tasks.json: it is made only by
 * `decide`, which only the app's own window reaches (IPC), and lives in this run.
 * A row read back from the file is kept only if its key is the hash of the call it
 * shows, so the card can never show one call while Approve covers another.
 *
 * No electron import, so tests drive it directly with their own clock.
 */
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, lstatSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const APPROVALS_FILE = 'approvals.json';

/**
 * Write the approvals file without writing through a link. While the guardrail is off,
 * agents can write the policy folder, so one could plant a symbolic or hard link at a
 * predictable temp name and have the app's save land in another file (config.json).
 * So: refuse a linked policy folder, create the temp file exclusively ('wx' fails on
 * anything already at that name, a link included) under an unguessable name, then
 * rename it into place (a rename replaces a link at the destination, it does not write
 * through it). `tmp` is a parameter only so a test can plant a link at it.
 */
export function writeApprovalsFile(path: string, text: string, tmp = `${path}.${randomBytes(12).toString('hex')}.tmp`): void {
  if (lstatSync(dirname(path)).isSymbolicLink()) throw new Error('the policy folder is a symbolic link');
  writeFileSync(tmp, text, { flag: 'wx', mode: 0o600 });
  try {
    renameSync(tmp, path);
  } catch (e) {
    rmSync(tmp, { force: true });
    throw e;
  }
}
/** How long a request waits for the operator before it is dropped. */
export const REQUEST_TTL_MS = 60 * 60 * 1000;
/** How long an approved call stays runnable. */
export const GRANT_TTL_MS = 60 * 60 * 1000;
/** After Deny, how long the same call is refused with no new card. */
export const DENY_HOLD_MS = 10 * 60 * 1000;
/** Open requests one agent may have at once, so a loop cannot fill the card. */
export const MAX_PENDING_PER_AGENT = 20;

/** Input keys that do not change what a shell call does: Claude Code's Bash
 *  `description` is reworded by the model on every try. Only for shell tools: for an
 *  MCP tool, `description` is often the payload (an issue's body), so it stays. */
const COSMETIC_KEYS = new Set(['description', 'timeout']);
/** Shell tools whose input we know: Claude Code's and Codex's `Bash`, Gemini CLI's
 *  `run_shell_command`. Another engine's shell tool keeps every key, which can only
 *  cost a second card when the model rewords its description. */
const SHELL_TOOLS = new Set(['Bash', 'run_shell_command']);

export interface ApprovalCall {
  agentId: string;
  ruleId: string;
  /** The rule's principle or message, shown on the card. */
  reason?: string;
  tool: string;
  input: unknown;
  cwd?: string | null;
}

export type ApprovalState = 'pending' | 'approved' | 'denied';

export interface ApprovalEntry {
  id: string;
  key: string;
  agent_id: string;
  rule_id: string;
  reason: string;
  tool: string;
  /** What the operator approves, in full: the command for a shell call, else the input as JSON. */
  call: string;
  /** The call's input as keyed (cosmetic keys dropped). On load, `key` and `call` are
   *  worked out again from it, and a row where either differs is dropped. */
  input: unknown;
  cwd: string | null;
  state: ApprovalState;
  asked_at: string;
  decided_at?: string;
  /** Pending: when the request is dropped. Approved: when the grant lapses.
   *  Denied: when the same call may be asked again. */
  expires_at: string;
}

export type ApprovalCheck =
  | { kind: 'granted'; entry: ApprovalEntry }
  | { kind: 'denied'; entry: ApprovalEntry }
  | { kind: 'pending'; entry: ApprovalEntry; fresh: boolean }
  | { kind: 'full' };

/** JSON with sorted keys, so the same input always gives the same key. */
function canonical(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(canonical).join(',')}]`;
  if (v && typeof v === 'object') {
    return `{${Object.keys(v as Record<string, unknown>).sort()
      .map((k) => `${JSON.stringify(k)}:${canonical((v as Record<string, unknown>)[k])}`).join(',')}}`;
  }
  return JSON.stringify(v ?? null) ?? 'null';
}

function effectiveInput(tool: string, input: unknown): unknown {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return input ?? null;
  if (!SHELL_TOOLS.has(tool)) return input;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) if (!COSMETIC_KEYS.has(k)) out[k] = v;
  return out;
}

/** Control characters (but newline and tab), the Unicode bidi controls, the zero-width
 *  characters and the line and paragraph separators, which could make a command read
 *  on the card differently from what runs. */
// eslint-disable-next-line no-control-regex
const HIDDEN = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u061C\u200B-\u200F\u2028-\u202E\u2066-\u2069\uFEFF]/g;
const visible = (s: string): string => s.replace(HIDDEN, (c) => `\\u{${c.codePointAt(0)!.toString(16)}}`);

/** The call as the operator reads it: the command for a shell call, else its input. */
export function callText(tool: string, input: unknown): string {
  const eff = effectiveInput(tool, input);
  if (eff && typeof eff === 'object' && !Array.isArray(eff)) {
    const o = eff as Record<string, unknown>;
    const keys = Object.keys(o);
    if (typeof o.command === 'string' && keys.length === 1) return visible(o.command);
    if (Array.isArray(o.command) && keys.length === 1 && o.command.every((a) => typeof a === 'string')) return visible(o.command.join(' '));
  }
  return visible(canonical(eff));
}

/** The one key a request and its grant share. */
export function approvalKey(call: ApprovalCall): string {
  const body = canonical({ a: call.agentId, r: call.ruleId, t: call.tool, i: effectiveInput(call.tool, call.input), c: call.cwd ?? null });
  return 'sha256:' + createHash('sha256').update(body).digest('hex');
}

const iso = (ms: number): string => new Date(ms).toISOString();
const at = (s: string): number => Date.parse(s);

function isEntry(e: unknown): e is ApprovalEntry {
  const x = e as ApprovalEntry;
  return !!x && typeof x === 'object' && typeof x.id === 'string' && typeof x.key === 'string'
    && typeof x.agent_id === 'string' && typeof x.rule_id === 'string' && typeof x.tool === 'string'
    && typeof x.call === 'string' && 'input' in x && (x.cwd === null || typeof x.cwd === 'string')
    && (x.state === 'pending' || x.state === 'approved' || x.state === 'denied')
    && typeof x.asked_at === 'string' && typeof x.expires_at === 'string' && Number.isFinite(at(x.expires_at));
}

/** The row's key and text are the ones its own input gives. */
function bound(e: ApprovalEntry): boolean {
  return e.key === approvalKey({ agentId: e.agent_id, ruleId: e.rule_id, tool: e.tool, input: e.input, cwd: e.cwd })
    && e.call === callText(e.tool, e.input);
}

export class Approvals {
  private entries: ApprovalEntry[] = [];

  private now: () => number;

  /** `dir` is `<hive>/policy`; null keeps everything in memory (no hive yet).
   *  `onExpired` hears every request that lapsed unanswered, so its agent is told. */
  constructor(private dir: string | null, private opts: {
    now?: () => number;
    onDamaged?: () => void;
    onExpired?: (expired: ApprovalEntry[]) => void;
  } = {}) {
    this.now = opts.now ?? Date.now;
    this.load();
  }

  private file(): string | null { return this.dir ? join(this.dir, APPROVALS_FILE) : null; }

  private load(): void {
    const f = this.file();
    if (!f || !existsSync(f)) return;
    try {
      const raw = JSON.parse(readFileSync(f, 'utf8')) as { entries?: unknown };
      const list = Array.isArray(raw?.entries) ? raw.entries : null;
      if (!list) throw new Error('no entries');
      // A row that is not well formed is dropped. So is every grant: only a click in
      // this run of the app makes one, and a file can be written by hand while the app
      // is closed. Open requests and Denies come back; a lost grant costs a new card.
      // A kept row must still be the call it shows: its key and its text are worked out
      // again from its input. And no row may outlast the hold its state allows from now.
      const t = this.now();
      this.entries = list.filter(isEntry).filter((e) => e.state !== 'approved' && bound(e)).map((e) => {
        const cap = t + (e.state === 'pending' ? REQUEST_TTL_MS : DENY_HOLD_MS);
        return at(e.expires_at) > cap ? { ...e, expires_at: iso(cap) } : e;
      });
    } catch {
      this.entries = [];
      this.opts.onDamaged?.();
    }
  }

  private save(): void {
    const f = this.file();
    if (!f) return;
    try {
      writeApprovalsFile(f, JSON.stringify({ version: 1, entries: this.entries }, null, 2) + '\n');
    } catch { /* memory still holds the truth for this run */ }
  }

  /** Drop what has lapsed, and pass the requests that expired unanswered to
   *  `onExpired`. Returns them too. */
  sweep(): ApprovalEntry[] {
    const t = this.now();
    const lapsed = this.entries.filter((e) => at(e.expires_at) <= t);
    if (!lapsed.length) return [];
    this.entries = this.entries.filter((e) => at(e.expires_at) > t);
    this.save();
    const expired = lapsed.filter((e) => e.state === 'pending').map((e) => ({ ...e }));
    if (expired.length) { try { this.opts.onExpired?.(expired); } catch { /* telling is best effort */ } }
    return expired;
  }

  /**
   * An ask backstop matched this call. A grant for it is used up and the call may
   * run; a recent Deny refuses it; otherwise it waits on a request, new or the one
   * already open.
   */
  check(call: ApprovalCall): ApprovalCheck {
    this.sweep();
    const key = approvalKey(call);
    const hit = this.entries.find((e) => e.key === key);
    if (hit?.state === 'approved') {
      this.entries = this.entries.filter((e) => e !== hit);
      this.save();
      return { kind: 'granted', entry: hit };
    }
    if (hit?.state === 'denied') return { kind: 'denied', entry: hit };
    if (hit) return { kind: 'pending', entry: hit, fresh: false };
    if (this.entries.filter((e) => e.state === 'pending' && e.agent_id === call.agentId).length >= MAX_PENDING_PER_AGENT) {
      return { kind: 'full' };
    }
    const t = this.now();
    const entry: ApprovalEntry = {
      id: 'ap-' + randomBytes(6).toString('hex'),
      key,
      agent_id: call.agentId,
      rule_id: call.ruleId,
      reason: call.reason ?? '',
      tool: call.tool,
      call: callText(call.tool, call.input),
      input: effectiveInput(call.tool, call.input),
      cwd: call.cwd ?? null,
      state: 'pending',
      asked_at: iso(t),
      expires_at: iso(t + REQUEST_TTL_MS),
    };
    this.entries.push(entry);
    this.save();
    return { kind: 'pending', entry, fresh: true };
  }

  /** The open requests, oldest first: the one that has waited longest comes first. */
  pending(): ApprovalEntry[] {
    return this.entries.filter((e) => e.state === 'pending' && at(e.expires_at) > this.now())
      .sort((a, b) => a.asked_at.localeCompare(b.asked_at)).map((e) => ({ ...e }));
  }

  /** The operator's Approve or Deny of an open request. Null for an id that is not
   *  an open request (unknown, made up, already decided or expired). */
  decide(id: unknown, approve: boolean): ApprovalEntry | null {
    if (typeof id !== 'string') return null;
    this.sweep();
    const e = this.entries.find((x) => x.id === id && x.state === 'pending');
    if (!e) return null;
    const t = this.now();
    e.state = approve === true ? 'approved' : 'denied';
    e.decided_at = iso(t);
    e.expires_at = iso(t + (e.state === 'approved' ? GRANT_TTL_MS : DENY_HOLD_MS));
    this.save();
    return { ...e };
  }
}
