/**
 * Watches a fresh CLI's output for its sign in prompt (0.5.3, I2 part 2).
 *
 * One window of recent plain text per pty. When it reads a prompt the modal
 * can draw (shared/cliLogin.ts), it says so once; when the text after the
 * prompt says the sign in ended, it says that and stops. Only a pty that was
 * registered with its provider is watched, and only for a while after its
 * start: a sign in happens at the start of a session, and a link with a code
 * like string in an agent's ordinary work an hour later is not one.
 *
 * After that window a low frequency poll keeps one cheap check per pty: a
 * sign in that expires mid session (readAuthExpired) arms the reading again,
 * so the modal comes back and the agent resumes once signed in.
 *
 * Electron free so it runs under node --test; main hands it the pty output
 * and sends what it emits over `pty:login:<id>`.
 */
import type { AgentProvider } from '../shared/agentProvider';
import { RELOGIN_COMMAND, detectLoginOutcome, detectLoginPrompt, sameLoginPrompt, stripAnsi, type LoginEvent, type LoginPrompt } from '../shared/cliLogin';

interface Watched {
  provider: AgentProvider;
  since: number;
  window: string;
  /** What is on screen now, or null. */
  prompt: LoginPrompt | null;
  /** Output since the prompt, for the outcome. */
  after: string;
  ended: boolean;
  /** The last raw output, kept for the whole session for the expiry poll (stripped only when polled). */
  tail: string;
  lastOutput: number;
  /** Output came since the poll last read the tail. */
  dirty: boolean;
  /** The reading was armed again for a sign in that expired mid session: its success resumes the agent. */
  resume: boolean;
  /** While resuming: a line was submitted or a sign in prompt read, so a success can be one. */
  asked: boolean;
}

/**
 * AN API'S ERROR, NOT A SIGN IN (0.5.10, founder on RC13, 17 Nov). A Gemini agent that woke from sleep printed Google's
 * "UNAUTHENTICATED (code 401): Request had invalid authentication credentials. Expected OAuth 2 access token, login
 * cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project."
 * Its "login cookie" is a sign in word and the line has a link, so the generic reading offered Google's help page as
 * a sign in, while the CLI refreshed its token by itself and kept working. An error from a model's API is the CLI's
 * business: it retries, refreshes, or says how to sign in again in words of its own, which are read as before.
 *
 * So the generic reading is done again with every API error line left out (withoutApiErrors): an error's words are
 * no sign in context, for that reading or for one after it (Antigravity's link after a 401 is read by its own recipe,
 * not the generic reading, which the error's "login" would have let in first). Then its link is judged (apiErrorAsk):
 * a help page, or the rest of an error line a terminal broke onto the next row, is no sign in. A real sign in that
 * comes after an error has its words and its link on lines of their own, and reads as before. A provider's own
 * recipe is never second guessed: it reads its own sign in pages only.
 */
/** Google's and gRPC's status names, as an API prints them: upper case only, so ordinary words are not read. */
const API_STATUS = /\b(UNAUTHENTICATED|PERMISSION_DENIED|RESOURCE_EXHAUSTED|INVALID_ARGUMENT|FAILED_PRECONDITION|DEADLINE_EXCEEDED)\b/;
/** An HTTP error status where an API writes one: `code 401`, `(code 401)`, `"code": 401`, `status: 403`, `HTTP/1.1 401`,
 *  `error 429`, or a status with its reason (`401 Unauthorized`), and the words APIs answer a bad credential with. */
const API_ERROR = new RegExp([
  '\\b(?:code|status|http(?:/\\d(?:\\.\\d)?)?|error)["\']?[\\s:=(]*[45]\\d\\d\\b',
  '\\b[45]\\d\\d\\s+(?:unauthori[sz]ed|forbidden|too many requests|bad request|not found|internal server error|service unavailable|bad gateway|gateway timeout)\\b',
  '\\bapi error\\b',
  '\\binvalid authentication credentials?\\b',
  '\\brequest had invalid\\b'
].join('|'), 'i');
/** A help page, never a sign in page: a docs, developers, support or help site, or a `/docs/` path. No provider's
 *  sign in host (LOGIN_HOSTS) is one. */
function helpPage(url: string): boolean {
  let u: URL;
  try { u = new URL(url); } catch { return false; }
  const host = u.hostname.toLowerCase();
  return /^(developers|docs|support|help)\./.test(host) || host === 'cloud.google.com' || host === 'ai.google.dev' || /\/docs?\//i.test(u.pathname);
}
const errorLine = (line: string): boolean => API_STATUS.test(line) || API_ERROR.test(line);
/** The window with every API error line left blank, the rows kept. */
export function withoutApiErrors(window: string): string {
  return window.split('\n').map((l) => (errorLine(l) ? '' : l)).join('\n');
}

/** What the watcher offers for this window, or null: a provider's own recipe as read; the generic reading only on
 *  the window without its API errors, and only when its link is no help page or broken off error line. */
export function readLoginAsk(provider: AgentProvider, window: string): LoginPrompt | null {
  const p = detectLoginPrompt(provider, window, { local: true });
  if (!p || p.recipe === 'provider') return p;
  const g = detectLoginPrompt(provider, withoutApiErrors(window), { local: true });
  if (!g) return null;
  if (g.recipe === 'generic' && apiErrorAsk(window, g)) return null;
  return g;
}

/** Whether the generic reading's ask is an API's error: its link is a help page, or sits on an error line, or is
 *  the rest of one a terminal broke onto the next row (the row is the link alone after an error line that stops
 *  mid sentence, or "See" and the link after any error line). With no link, its line is an error line. A link on a
 *  row of its own after a whole sentence ("Token expired (401). Please sign in again.") is still read as a sign in. */
export function apiErrorAsk(window: string, prompt: LoginPrompt): boolean {
  if (prompt.recipe !== 'generic') return false;
  if (!prompt.url) return errorLine(prompt.line);
  if (helpPage(prompt.url)) return true;
  const lines = window.split('\n').map((l) => l.trim());
  let at = -1;
  for (let i = lines.length - 1; i >= 0 && at < 0; i--) if (lines[i].includes(prompt.url)) at = i;
  if (at < 0) return errorLine(prompt.line);
  if (errorLine(lines[at])) return true;
  let before = at - 1;
  while (before >= 0 && lines[before] === '') before--;
  if (before < 0 || !errorLine(lines[before])) return false;
  const lead = lines[at].slice(0, lines[at].indexOf(prompt.url)).trim();
  if (/^see:?$/i.test(lead)) return true;
  return lead === '' && !/[.:!?]$/.test(lines[before]);
}

/**
 * A SIGN IN THAT RAN OUT MID SESSION. Hours into a session a CLI's token can expire; it prints an error and waits at
 * its prompt (Claude Code: `API Error: 401 {... "authentication_error" ... "OAuth token has expired" ...} · Please run
 * /login`; Codex: `401 Unauthorized: ... authentication token is expired. Please try signing in again.`), and the
 * agent sits there until someone signs in and says continue. The words are read the same for every CLI: a row that
 * starts as a CLI's own error does (ERROR_HEAD, behind its glyph), and within it and the rows it wraps onto says a
 * token, credential or session expired, was revoked or could not be refreshed, AND asks to sign in again or is an
 * API error. All in the last lines of output. The same words inside a sentence are prose (an agent at work on auth
 * code says them); Gemini's self healing `UNAUTHENTICATED ... invalid authentication credentials` says no expiry. The
 * poll reads this only once the output has gone quiet and no work hook came after it (agentWorking).
 */
const EXPIRED = /\b(token|credentials?|session|login|sign[- ]?in)\b[^\n.]{0,40}?\b(has expired|have expired|is expired|was expired|expired|been revoked|was revoked|is revoked|could not be refreshed|is no longer valid)\b|\brefresh token\b[^\n.]{0,60}?\b(already (been )?used|expired|invalid|revoked)\b|\bauthentication_error\b[^\n]*\bexpired\b|\btoken_expired\b/i;
const RELOGIN_ASK = /\bplease (run |use )?[`'"]?\/?(log ?in|login|sign ?in|auth)\b|\b(log|sign)(g?ing)? ?(back )?in again\b|\bre-?(authenticate|login|log in|sign in)\b|\brun [`'"]?\/login\b/i;
const EXPIRY_LINES = 12;
/** Rows one error is read over: a terminal wraps a long one. */
const ERROR_ROWS = 4;
/** The marks a CLI draws before its own lines. */
const GLYPHS = /^[\s⏺⎿■●✗✘✖⚠│|]+/;
const ERROR_HEAD = /^(api error\b|error:|unexpected status 40[13]\b|40[13] unauthori[sz]ed\b|oauth (access )?token\b|authentication_error\b|token_expired\b|login expired\b|(your )?((oauth|access|refresh|authentication|auth|login|sign[- ]?in) )?(token|session|credentials?|login) (has|have|is|was|could)\b)/i;

/** The CLI's own line saying its sign in expired, or null. `text` is recent output, raw or plain. */
export function readAuthExpired(text: string): string | null {
  const lines = stripAnsi(text).split('\n').map((l) => l.trim()).filter(Boolean).slice(-EXPIRY_LINES);
  for (let i = lines.length - 1; i >= 0; i--) {
    const head = lines[i].replace(GLYPHS, '');
    if (!ERROR_HEAD.test(head)) continue;
    const error = [head, ...lines.slice(i + 1, i + ERROR_ROWS)].join(' ');
    if (EXPIRED.test(error) && (RELOGIN_ASK.test(error) || errorLine(error))) return lines[i].slice(0, 200);
  }
  return null;
}

/** Hook events that mean the agent is at work, so past any sign in: it took a prompt, ran a tool, ended a turn.
 *  Not SessionStart or Status, which a CLI may send before its sign in is done. */
export const WORK_EVENTS: ReadonlySet<string> = new Set(['UserPromptSubmit', 'PreToolUse', 'PostToolUse', 'Stop']);

const WINDOW_MAX = 6000;
/** A sign in happens before the CLI's first prompt. The watcher stops at the
 *  first thing that proves the person is past it (a line submitted to the
 *  pty, a hook event from the agent) and, as the outer bound, after this. */
export const WATCH_MS = 5 * 60 * 1000;

/** The expiry poll (readAuthExpired): how long the output must have been quiet, so the CLI is waiting and not
 *  retrying or refreshing by itself, and how often the poll looks. Cheap: a tail is read only once per burst of
 *  output, and only for a pty whose first sign in window is over. */
export const EXPIRY_QUIET_MS = 10 * 1000;
export const EXPIRY_POLL_MS = 5 * 1000;
const TAIL_MAX = 8000;

export class CliLoginWatcher {
  private ptys = new Map<string, Watched>();
  private timer: ReturnType<typeof setInterval> | null = null;
  /** `pollMs` 0 starts no timer (a test calls poll() itself). */
  constructor(private readonly emit: (id: string, e: LoginEvent) => void, private readonly now: () => number = Date.now, private readonly pollMs: number = EXPIRY_POLL_MS) {}

  /** A CLI just started (or restarted) in this pty. */
  track(id: string, provider: AgentProvider): void {
    const at = this.now();
    this.ptys.set(id, { provider, since: at, window: '', prompt: null, after: '', ended: false, tail: '', lastOutput: at, dirty: false, resume: false, asked: false });
    if (!this.timer && this.pollMs > 0) {
      this.timer = setInterval(() => this.poll(), this.pollMs);
      this.timer.unref?.();
    }
  }
  forget(id: string): void {
    this.ptys.delete(id);
    if (this.ptys.size === 0 && this.timer) { clearInterval(this.timer); this.timer = null; }
  }
  /** What the modal shows for this pty now, for the actions. */
  current(id: string): LoginPrompt | null { return this.ptys.get(id)?.prompt ?? null; }
  /** The person closed the modal: the same ask is not shown again. */
  dismiss(id: string): void { const w = this.ptys.get(id); if (w) { w.prompt = null; w.ended = true; w.resume = false; } }
  /** The CLI is past its sign in: a line was submitted to it (the person is
   *  at its prompt), or it sent a hook event (it is working). Nothing after
   *  this is a sign in, whatever it looks like. Not during a sign in after an
   *  expired one: the relogin command and the person's picks in the CLI's own
   *  menu are submitted lines too. */
  pastLogin(id: string): void { const w = this.ptys.get(id); if (w && !w.prompt && !w.resume) { w.ended = true; } }
  /** A line was submitted to the pty. Outside a resume that is pastLogin. During one it is the relogin command or a
   *  pick in the CLI's menu: only output after it can say the sign in succeeded. */
  lineSubmitted(id: string): void {
    const w = this.ptys.get(id);
    if (w?.resume && !w.prompt) { w.asked = true; w.after = ''; }
    else this.pastLogin(id);
  }
  /** The agent is at work (a WORK_EVENTS hook): whatever it printed was no sign in it needed, or one it finished
   *  without a word the outcome reads (a token it refreshed by itself). An ask still on screen closes quietly, the
   *  same "done" main's closeLoginModal sends, and nothing after is read. The output before it is no expiry either,
   *  except before a Stop: a turn that ended on an API error may still end with Stop. During a sign in after an
   *  expired one, a submitted prompt (UserPromptSubmit) or a turn's end (Stop) is no proof of work: ignored. */
  agentWorking(id: string, event?: string): void {
    const w = this.ptys.get(id);
    if (!w) return;
    if (w.resume && (event === 'UserPromptSubmit' || event === 'Stop')) return;
    // A resume the agent no longer needs is said too: a relogin still queued is taken back.
    const open = w.prompt || w.resume;
    w.prompt = null; w.ended = true; w.after = ''; w.resume = false;
    if (event !== 'Stop') w.dirty = false;
    if (open) this.emit(id, { done: { outcome: 'failure', line: '' } });
  }
  /** For a test: whether this pty is still being read. */
  watching(id: string): boolean { const w = this.ptys.get(id); return !!w && !w.ended; }

  observe(id: string, data: string): void {
    const w = this.ptys.get(id);
    if (!w) return;
    const at = this.now();
    // For the expiry poll: kept raw, so the hot path is a copy; stripped only when polled.
    w.tail = (w.tail + data).slice(-TAIL_MAX); w.lastOutput = at; w.dirty = true;
    if (w.ended) return;
    // A sign in after an expired one is bounded the same way: past it, no resume is typed.
    if (at - w.since > WATCH_MS) { w.ended = true; w.prompt = null; w.after = ''; w.resume = false; return; }
    const plain = stripAnsi(data);
    w.window = (w.window + plain).slice(-WINDOW_MAX);
    if (w.prompt || w.resume) {
      w.after = (w.after + plain).slice(-WINDOW_MAX);
      // A CLI redraws its "Welcome back" banner at any time: no success during a resume.
      const done = detectLoginOutcome(w.resume ? w.after.replace(/^.*welcome back.*$/gim, '') : w.after);
      // With no ask on screen (signed in in the terminal itself), only a success after a submitted line is news.
      if (done && (w.prompt || (w.asked && done.outcome === 'success'))) {
        const resume = w.resume && done.outcome === 'success';
        w.prompt = null; w.ended = done.outcome === 'success'; w.after = '';
        if (resume) w.resume = false;
        this.emit(id, { done: resume ? { ...done, resume: true } : done });
        return;
      }
      if (w.prompt) return;
    }
    // A prompt is judged on whole lines: a link cut mid chunk is not a link yet.
    if (!plain.includes('\n')) return;
    // A CLI on this computer: its localhost callback is its own.
    // An API's error is no sign in (readLoginAsk); this computer's word ({ local: true }) is given inside.
    const p = readLoginAsk(w.provider, w.window);
    if (p && !sameLoginPrompt(p, w.prompt)) {
      w.prompt = p; w.after = ''; w.asked = true;
      this.emit(id, { prompt: p });
    }
  }

  /**
   * The expiry poll. A pty past its first sign in window whose output has gone quiet is read once (readAuthExpired).
   * A sign in that ran out arms the sign in reading again, as at the start, so the CLI's next sign in prompt opens
   * the modal, and says so (`expired`, with the CLI's relogin command when it has one). That sign in's success comes
   * with `resume`.
   */
  poll(): void {
    const at = this.now();
    for (const [id, w] of this.ptys) {
      if (!w.ended || !w.dirty || at - w.lastOutput < EXPIRY_QUIET_MS) continue;
      w.dirty = false;
      const line = readAuthExpired(w.tail);
      if (!line) continue;
      w.ended = false; w.since = at; w.window = ''; w.prompt = null; w.after = ''; w.tail = ''; w.resume = true; w.asked = false;
      const relogin = RELOGIN_COMMAND[w.provider];
      this.emit(id, { expired: relogin ? { line, relogin } : { line } });
    }
  }
}
