/**
 * The Chat tab's model: an agent's conversation as TURNS.
 *
 * The feed is the History tab's (shared/history.ts), asked for with
 * `detail: 'chat'`: a flat list of what was sent in, what the agent wrote,
 * each tool call and each step of thinking. A person does not read a
 * conversation that way. They read "I asked, it worked for a while, it
 * answered", so this groups the list:
 *
 *   prompt  what started the turn: the person's message, mail from another
 *           agent, or something the app sent by itself
 *   steps   everything the agent did on the way, in order: thinking, tool
 *           calls, and the things it said between them
 *   reply   the last thing it wrote, when nothing came after it
 *
 * Pure: no React, no window, no fs. One list in, one list out.
 */
import type { HistoryItem } from './history';

export type ChatStepKind = 'thinking' | 'tool' | 'note';

export interface ChatStep {
  id: string;
  kind: ChatStepKind;
  at: number | null;
  text: string;
  /** A tool step's own tool name. */
  tool?: string;
  /** The file a tool step wrote or changed. */
  path?: string;
  truncated?: boolean;
}

/** One message of a hive mail wake, as the agent was shown it. */
export interface ChatMail {
  from: string;
  subject: string;
  body: string;
}

/** `person`: typed by the human. `mail`: from another agent. `auto`: the app
 *  or the engine sent it (a finished background task, an interruption). */
export type ChatPromptKind = 'person' | 'mail' | 'auto';

export interface ChatPrompt {
  id: string;
  at: number | null;
  kind: ChatPromptKind;
  /** What to show: the person's words, or a line about an automatic prompt. */
  text: string;
  mail?: ChatMail[];
  /** An automatic prompt the chat has its own words for. `briefing`: the
   *  instructions the app types when a session starts. */
  auto?: 'briefing';
  truncated?: boolean;
}

export interface ChatReply {
  id: string;
  at: number | null;
  text: string;
  truncated?: boolean;
}

export interface ChatTurn {
  type: 'turn';
  id: string;
  prompt: ChatPrompt | null;
  steps: ChatStep[];
  reply: ChatReply | null;
  /** When the turn began (the prompt, else its first step) and when its last item was written. */
  startedAt: number | null;
  endedAt: number | null;
}

/** A line across the conversation: it was compacted, a command was run. */
export interface ChatDivider {
  type: 'divider';
  id: string;
  at: number | null;
  text: string;
}

export type ChatEntry = ChatTurn | ChatDivider;

/** The head of every hive mail wake (shared/hiveNudge.ts NUDGE_HEAD). */
const WAKE_HEAD = 'You have new hive inbox message(s)';
/** The person's address in the office (shared/inboxThread.ts). */
const PERSON = 'human';

const field = (block: string, name: string): string => {
  const m = new RegExp(`(?:^|\\n|\\| )${name}: ([^\\n|]*)`).exec(block);
  return m ? m[1].trim() : '';
};

/** The messages a wake printed. Both layouts: one field a line with a quoted
 *  body, and the whole wake on one line for an engine that is typed raw. */
export function parseWake(text: string): ChatMail[] {
  if (!text.startsWith(WAKE_HEAD)) return [];
  const blocks = text.split(/\[\d+ of \d+\]/).slice(1);
  const out: ChatMail[] = [];
  for (const raw of blocks) {
    // The closing lines follow the last block.
    const block = raw.split(/\n\n(?:Your inbox is |These messages are filed|Yours to file: |Open a file only)| \|\| /)[0];
    let body = '';
    const quoted = /\nbody:\n((?:>.*(?:\n|$))+)/.exec(block);
    if (quoted) body = quoted[1].split('\n').map((l) => l.replace(/^> ?/, '')).join('\n').trim();
    else {
      const inline = /(?:^|\n|\| )body: ([\s\S]*)$/.exec(block);
      if (inline) body = inline[1].trim();
    }
    if (body === '(empty)') body = '';
    out.push({ from: field(block, 'from') || 'unknown', subject: field(block, 'subject'), body });
  }
  return out;
}

/** What kind of prompt this is, and what the chat shows for it. */
export function classifyPrompt(text: string): Pick<ChatPrompt, 'kind' | 'text' | 'mail' | 'auto'> {
  const t = text.trim();
  // The briefing the app types at the start of a session (main/hive.ts).
  if (/^You are "[^"\n]*" \([^)\n]*\), an autonomous agent in a collaborating office/.test(t)) {
    return { kind: 'auto', text: '', auto: 'briefing' };
  }
  if (t.startsWith(WAKE_HEAD)) {
    const mail = parseWake(t);
    // Mail the person sent from the Inbox is their own message.
    if (mail.length && mail.every((m) => m.from === PERSON)) {
      return { kind: 'person', text: mail.map((m) => m.body || m.subject).filter(Boolean).join('\n\n') };
    }
    return { kind: 'mail', text: '', mail };
  }
  if (t.startsWith('<task-notification>')) {
    const summary = /<summary>([\s\S]*?)<\/summary>/.exec(t);
    return { kind: 'auto', text: summary ? summary[1].replace(/\s+/g, ' ').trim().slice(0, 300) : '' };
  }
  if (/^\[Request interrupted by user/.test(t)) return { kind: 'auto', text: t.replace(/^\[|\]$/g, '') };
  // A prompt that opens with one of the engines' own wrappers was never typed.
  // Not every tag: a person does type `<div class="x"> will not centre, why?`.
  if (engineWrapped(t)) return { kind: 'auto', text: '' };
  return { kind: 'person', text: t };
}

/** The wrappers the engines are known to use, taken as theirs even when the
 *  text was cut before the closing tag. */
const ENGINE_TAG = /^<(?:system-reminder|command-(?:name|message|args|contents)|local-command-(?:stdout|stderr|caveat)|bash-(?:input|stdout|stderr)|user-prompt-submit-hook|persisted-output|environment_context|user_instructions|user_shell_command|turn_aborted)[\s/>]/i;
/** Any other tag an engine could wrap a prompt in: two or more words joined by
 *  a hyphen or an underscore. */
const WRAPPER_OPEN = /^<([a-z][a-z0-9]*[-_][\w-]*)(?:\s[^<>]*)?(\/?)>/i;

/**
 * Is this prompt one an engine or the app wrapped, not one a person typed?
 * A known wrapper, or a hyphenated tag that is a whole block: closed further
 * on, or closing itself. A person does start a question with a tag (`<div>`,
 * `<my-widget> does not render, why?`), and that one is left open.
 */
function engineWrapped(t: string): boolean {
  if (ENGINE_TAG.test(t)) return true;
  const m = WRAPPER_OPEN.exec(t);
  return !!m && (m[2] === '/' || t.includes(`</${m[1]}>`));
}

/** Group a chat feed into turns and dividers, oldest first. */
export function buildTurns(items: readonly HistoryItem[]): ChatEntry[] {
  const out: ChatEntry[] = [];
  let turn: ChatTurn | null = null;
  // The agent's writing, in order, with where each sits among the steps.
  const open = (id: string, at: number | null, prompt: ChatPrompt | null): ChatTurn => {
    const t: ChatTurn = { type: 'turn', id, prompt, steps: [], reply: null, startedAt: at, endedAt: at };
    out.push(t);
    return t;
  };
  const touch = (t: ChatTurn, at: number | null): void => {
    if (at === null) return;
    if (t.startedAt === null) t.startedAt = at;
    if (t.endedAt === null || at > t.endedAt) t.endedAt = at;
  };
  /** Something came after the reply: it was a remark on the way, not the answer. */
  const demote = (t: ChatTurn): void => {
    if (!t.reply) return;
    const r = t.reply;
    t.steps.push({ id: r.id, kind: 'note', at: r.at, text: r.text, ...(r.truncated ? { truncated: true } : {}) });
    t.reply = null;
  };
  for (const item of items) {
    if (item.kind === 'system') {
      turn = null;
      out.push({ type: 'divider', id: item.id, at: item.at, text: item.text });
      continue;
    }
    if (item.kind === 'user') {
      const c = classifyPrompt(item.text);
      turn = open(item.id, item.at, { id: item.id, at: item.at, ...c, ...(item.truncated ? { truncated: true } : {}) });
      continue;
    }
    if (!turn) turn = open(item.id, item.at, null);
    touch(turn, item.at);
    if (item.kind === 'assistant') {
      demote(turn);
      turn.reply = { id: item.id, at: item.at, text: item.text, ...(item.truncated ? { truncated: true } : {}) };
      continue;
    }
    demote(turn);
    turn.steps.push({
      id: item.id,
      kind: item.kind === 'thinking' ? 'thinking' : 'tool',
      at: item.at,
      text: item.text,
      ...(item.tool ? { tool: item.tool } : {}),
      ...(item.path ? { path: item.path } : {}),
      ...(item.truncated ? { truncated: true } : {})
    });
  }
  return out;
}

/** How long a turn took, or null when its records carry no times. */
export function turnDurationMs(turn: ChatTurn): number | null {
  if (turn.startedAt === null || turn.endedAt === null) return null;
  return Math.max(0, turn.endedAt - turn.startedAt);
}

/** `45s`, `1m 27s`, `1h 02m`: the chat's clock for "Thinking 1m 27s". */
export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
  if (m > 0) return `${m}m ${String(s).padStart(2, '0')}s`;
  return `${s}s`;
}

/** What a step was, in words a person who has never seen a terminal can read. */
export type StepCategory =
  | 'thought' | 'note' | 'read' | 'edit' | 'write' | 'command' | 'search'
  | 'web' | 'helper' | 'todo' | 'message' | 'wait' | 'tool';

const CATEGORY: Array<[RegExp, StepCategory]> = [
  [/^(?:read|view|view_file|read_file|notebookread|view_file_outline|view_code_item)$/, 'read'],
  [/^(?:edit|multiedit|notebookedit|replace_file_content|multi_replace_file_content|str_replace_editor|apply_patch)$/, 'edit'],
  [/^(?:write|create_file|write_file|write_to_file)$/, 'write'],
  [/^(?:bash|bashoutput|killshell|shell|local_shell|powershell|run_command|exec_command|command_status|python|container\.exec)$/, 'command'],
  // A code cell the engine runs for itself (Codex: node_repl.js).
  [/(?:^|[._-])repl(?:$|[._-])/, 'command'],
  [/^(?:sleep|wait|clock\.sleep|taskoutput)$/, 'wait'],
  [/^(?:grep|glob|ls|find|search|codebase_search|grep_search|find_by_name|list_dir|toolsearch)$/, 'search'],
  [/^(?:websearch|webfetch|web search|web_search|web\.search|search_web|read_url_content|fetch)$/, 'web'],
  [/^(?:task|agent)$/, 'helper'],
  [/^(?:todowrite|taskcreate|taskupdate|tasklist|update_plan)$/, 'todo']
];

/** The tool's name: sent with the item, else the head of its one-line summary. */
function toolName(step: ChatStep): string {
  if (step.tool) return step.tool;
  const i = step.text.indexOf(':');
  return i > 0 ? step.text.slice(0, i) : step.text;
}

export function stepCategory(step: ChatStep): StepCategory {
  if (step.kind === 'thinking') return 'thought';
  if (step.kind === 'note') return 'note';
  const name = toolName(step).trim().toLowerCase();
  for (const [re, cat] of CATEGORY) if (re.test(name)) return cat;
  if (/(?:^|[._-])(?:send|reply|message|mail|hive)(?:$|[._-])/.test(name)) return 'message';
  return 'tool';
}

/** The rest of a tool step's line after its name: the file, the command, the search. */
export function stepDetail(step: ChatStep): string {
  if (step.kind !== 'tool') return step.text;
  const i = step.text.indexOf(': ');
  const rest = i > 0 ? step.text.slice(i + 2) : '';
  // A tool the feed has no summary for arrives as its arguments, in JSON. When
  // those carry the code or command it ran, that is the line worth reading.
  // (Cut short, the JSON no longer parses; then the opening is read by hand.)
  if (rest.startsWith('{"')) {
    const m = /^\{"(?:code|command|cmd|script|input)":"((?:[^"\\]|\\.)*)/.exec(rest);
    if (m) {
      try { return JSON.parse(`"${m[1].replace(/\\$/, '')}"`) as string; } catch { return m[1]; }
    }
  }
  return rest;
}
