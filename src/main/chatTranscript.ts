import { closeSync, existsSync, openSync, readSync, statSync } from 'node:fs';
import { isInboxNudge } from '../shared/hiveNudge';
import { isCompactionCommand } from '../shared/providerAutomation';
import { isHiveIdentityPrompt } from '../shared/hivePrompt';

/** One plain-text turn extracted from an agent's transcript — a user prompt or
 * an assistant reply, with every tool_use/tool_result block stripped out. This
 * is the "desktop-app view": just the conversation, none of the raw TUI noise
 * (spinners, tool logs, box drawing) the terminal panel shows. */
export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  ts: number;
  /** Set when the turn carries a question card (Claude Code's AskUserQuestion).
   * `text` may then be empty: the card IS the turn. */
  choices?: ChatChoices;
}

/** One option of a question: what the terminal's picker lists. */
export interface ChatChoiceOption {
  label: string;
  description?: string;
}

export interface ChatQuestion {
  header?: string;
  question: string;
  multiSelect: boolean;
  options: ChatChoiceOption[];
}

/** A question card Claude asked, and what became of it. Claude Code records the
 * question as a tool call and the reply as a LATER record, so `answers` and
 * `declined` are filled in when that record is read (foldChoiceResult). */
export interface ChatChoices {
  /** The tool call's id: how the later answer finds this card. */
  id: string;
  questions: ChatQuestion[];
  /** question text → the answer: an option label, several joined by ", " for a
   * multi-select, or the words typed under "Other". Absent until answered. */
  answers?: Record<string, string>;
  /** The question was dismissed without an answer. */
  declined?: boolean;
}

/** What an answer record says about an earlier question card. Never shown as a
 * turn of its own: it is folded into the card. */
export interface ChatChoiceResult {
  choiceResult: { id: string; answers?: Record<string, string>; declined?: boolean };
}

/** Bounds how many turns a single tab keeps in memory/render — a long-running
 * agent's transcript can hold thousands; the chat tab only needs recent ones.
 * Exported so every provider's reader caps at the same depth. */
export const MAX_CHAT_MESSAGES = 300;

/**
 * Is this user turn the HARNESS talking, rather than the human?
 *
 * Three things the app types into an agent land in the transcript shaped exactly
 * like a typed prompt, and the Chat tab must show none of them:
 *   - the identity/protocol brief injected at spawn (`--prompt`, for every
 *     provider that cannot take it as a system prompt),
 *   - the inbox-wake nudge the mail poll queues,
 *   - the `/compact` the context cap triggers.
 * Each predicate lives with the code that WRITES that text (hivePrompt.ts /
 * hiveNudge.ts / providerAutomation.ts — the same ones the message queue dedupes
 * against), so a reworded nudge cannot leave a stale copy behind here.
 */
export function isAppGeneratedPrompt(text: string): boolean {
  return isHiveIdentityPrompt(text) || isInboxNudge(text) || isCompactionCommand(text);
}

/** Turn one parsed JSONL record into a chat turn, or null to skip it. Each
 * provider's transcript has its own record shape; the tailer below is shared. */
export type ChatRecordParser = (rec: unknown) => ChatMessage | ChatChoiceResult | null;

interface TailEntry {
  size: number;
  mtimeMs: number;
  /** Bytes parsed so far — always ends on a newline boundary, mirroring the
   * usage tailer in transcript.ts so a torn trailing line is simply re-read
   * once the writer completes it. */
  offset: number;
  messages: ChatMessage[];
}

const tailCache = new Map<string, TailEntry>();
/** Soft bound; when crossed, the oldest-inserted half is dropped (entries
 * rebuild on demand). Mirrors USAGE_CACHE_MAX in transcript.ts. */
const TAIL_CACHE_MAX = 512;

/** Concatenate the `text` of every text-bearing block. Claude Code's blocks are
 * `{type:'text', text}`; Codex's are `{type:'input_text'|'output_text', text}`.
 * Anything without a string `text` — tool_use, tool_result, images — is exactly
 * the traffic the Chat tab exists to hide, so it contributes nothing. */
export function textOfBlocks(content: unknown): string {
  if (typeof content === 'string') return content.trim();
  if (!Array.isArray(content)) return '';
  const parts: string[] = [];
  for (const block of content) {
    if (!block || typeof block !== 'object') continue;
    const { type, text } = block as { type?: unknown; text?: unknown };
    if (typeof type === 'string' && /text$/.test(type) && typeof text === 'string' && text.trim()) parts.push(text.trim());
  }
  return parts.join('\n\n');
}

function tsOf(value: unknown): number {
  const parsed = typeof value === 'string' ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : Date.now();
}

/** Text Claude Code itself writes into a `user` record, shaped like a prompt
 * but never typed by the person: a slash command and its output (`<command-…>`,
 * `<local-command-…>`), a `!` shell line and its output (`<bash-…>`), a
 * background task finishing (`<task-notification>`), and the interrupt notice.
 * The same set main/sessionTurn.ts and main/historyNormalize.ts skip. */
export function isClaudeHarnessText(text: string): boolean {
  return /^<(command-|local-command-|bash-|task-notification>)/.test(text) || text.startsWith('[Request interrupted');
}

/** `<system-reminder>` blocks Claude Code appends to a prompt; never the person's words. */
function withoutSystemReminders(text: string): string {
  return text.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '').trim();
}

/** Claude Code's JSONL: `{type:'user'|'assistant', message:{content}, timestamp}`.
 * A record whose content is ONLY tool_use/tool_result blocks yields no text and
 * is skipped — that is exactly the raw tool traffic the chat view exists to hide.
 * So are records Claude Code marks as its own: `isMeta` (caveats, injected
 * context), `isCompactSummary` (the "This session is being continued…" summary
 * a compaction writes as a user turn) and `isSidechain` (a subagent's turns). */
export const parseClaudeRecord: ChatRecordParser = (rec) => {
  const r = rec as {
    type?: unknown; message?: { content?: unknown }; timestamp?: unknown; toolUseResult?: unknown;
    isMeta?: unknown; isCompactSummary?: unknown; isSidechain?: unknown;
  };
  if (r.type !== 'user' && r.type !== 'assistant') return null;
  if (r.isMeta === true || r.isCompactSummary === true || r.isSidechain === true) return null;
  const content = r.message?.content;
  let body = textOfBlocks(content);
  if (r.type === 'user') body = withoutSystemReminders(body);
  if (r.type === 'assistant') {
    // A question card is a tool call, so it carries no text. It is the one kind
    // of tool traffic that is the conversation: the person has to answer it.
    const choices = choicesOfBlocks(content);
    if (choices) return { role: 'assistant', text: body, ts: tsOf(r.timestamp), choices };
  } else if (!body) {
    // The reply to a question card (or its dismissal): folded into the card.
    return choiceResultOf(content, r.toolUseResult);
  }
  if (!body) return null;
  if (r.type === 'user' && (isClaudeHarnessText(body) || isAppGeneratedPrompt(body))) return null;
  return { role: r.type, text: body, ts: tsOf(r.timestamp) };
};

/** Question cards are capped so one odd record cannot bloat every poll. */
const MAX_QUESTIONS = 8;
const MAX_OPTIONS = 12;
const MAX_FIELD_CHARS = 2000;

const str = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() ? v.trim().slice(0, MAX_FIELD_CHARS) : undefined;

/** The AskUserQuestion tool call in an assistant record's content, or null.
 * Input shape: `{questions:[{question, header, multiSelect, options:[{label, description}]}]}`. */
export function choicesOfBlocks(content: unknown): ChatChoices | null {
  if (!Array.isArray(content)) return null;
  for (const block of content) {
    const b = block as { type?: unknown; name?: unknown; id?: unknown; input?: { questions?: unknown } };
    if (!b || b.type !== 'tool_use' || b.name !== 'AskUserQuestion' || typeof b.id !== 'string') continue;
    if (!Array.isArray(b.input?.questions)) continue;
    const questions: ChatQuestion[] = [];
    for (const q of b.input.questions.slice(0, MAX_QUESTIONS)) {
      const o = q as { question?: unknown; header?: unknown; multiSelect?: unknown; options?: unknown };
      const question = str(o?.question);
      if (!question || !Array.isArray(o.options)) continue;
      const options: ChatChoiceOption[] = [];
      for (const opt of o.options.slice(0, MAX_OPTIONS)) {
        const label = str((opt as { label?: unknown })?.label);
        if (label) options.push({ label, description: str((opt as { description?: unknown }).description) });
      }
      if (options.length) questions.push({ header: str(o.header), question, multiSelect: o.multiSelect === true, options });
    }
    if (questions.length) return { id: b.id, questions };
  }
  return null;
}

/** A user record that answers (`toolUseResult.answers`) or dismisses (an error
 * result) a tool call, as the id of that call plus what it said. Null for any
 * other tool result: those are tool traffic and stay hidden. */
function choiceResultOf(content: unknown, toolUseResult: unknown): ChatChoiceResult | null {
  if (!Array.isArray(content)) return null;
  const block = content.find((x) => (x as { type?: unknown })?.type === 'tool_result') as
    { tool_use_id?: unknown; is_error?: unknown } | undefined;
  if (!block || typeof block.tool_use_id !== 'string') return null;
  const answers = (toolUseResult as { answers?: unknown } | null)?.answers;
  if (answers && typeof answers === 'object' && !Array.isArray(answers)) {
    const clean: Record<string, string> = {};
    for (const [q, a] of Object.entries(answers as Record<string, unknown>)) {
      if (typeof a === 'string') clean[q.slice(0, MAX_FIELD_CHARS)] = a.slice(0, MAX_FIELD_CHARS);
    }
    return { choiceResult: { id: block.tool_use_id, answers: clean } };
  }
  return block.is_error === true ? { choiceResult: { id: block.tool_use_id, declined: true } } : null;
}

/** Attach an answer record to the card it answers. The card is almost always
 * the latest, so search back a short way only; an answer whose card is out of
 * the window is dropped. */
function foldChoiceResult(result: ChatChoiceResult['choiceResult'], out: ChatMessage[]): void {
  for (let i = out.length - 1; i >= 0 && i >= out.length - 40; i -= 1) {
    const c = out[i].choices;
    if (c?.id !== result.id) continue;
    if (result.answers) c.answers = result.answers;
    else if (result.declined) c.declined = true;
    return;
  }
}

/** Parse complete JSONL lines into chat turns, appending to `out`. */
function parseChatLines(text: string, parse: ChatRecordParser, out: ChatMessage[]): void {
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let rec: unknown;
    try {
      rec = JSON.parse(trimmed);
    } catch {
      continue;
    }
    const msg = parse(rec);
    if (!msg) continue;
    if ('choiceResult' in msg) foldChoiceResult(msg.choiceResult, out);
    else out.push(msg);
  }
}

/** Read the plain-text conversation out of a live JSONL transcript, tailed
 * incrementally like readAgentUsage's per-file cache: unchanged size+mtime is a
 * cache hit, growth parses only the appended bytes, and a shrink (rewrite)
 * forces a full re-parse. Returns at most MAX_CHAT_MESSAGES, newest last. The
 * cache is keyed by path, so one file is only ever read with one parser. */
export function tailChatJsonl(transcriptPath: string, parse: ChatRecordParser): ChatMessage[] {
  try {
    if (!existsSync(transcriptPath)) return [];
    const st = statSync(transcriptPath);
    const cached = tailCache.get(transcriptPath);
    if (cached && cached.size === st.size && cached.mtimeMs === st.mtimeMs) return cached.messages;

    const fromScratch = !cached || st.size < cached.offset;
    const entry: TailEntry = fromScratch
      ? { size: st.size, mtimeMs: st.mtimeMs, offset: 0, messages: [] }
      : { size: st.size, mtimeMs: st.mtimeMs, offset: cached!.offset, messages: [...cached!.messages] };

    const fd = openSync(transcriptPath, 'r');
    try {
      const len = st.size - entry.offset;
      if (len > 0) {
        const buf = Buffer.alloc(len);
        const read = readSync(fd, buf, 0, len, entry.offset);
        const text = buf.subarray(0, read).toString('utf8');
        const lastNl = text.lastIndexOf('\n');
        if (lastNl !== -1) {
          const complete = text.slice(0, lastNl + 1);
          parseChatLines(complete, parse, entry.messages);
          entry.offset += Buffer.byteLength(complete, 'utf8');
        }
      }
    } finally {
      closeSync(fd);
    }

    if (entry.messages.length > MAX_CHAT_MESSAGES) {
      entry.messages = entry.messages.slice(entry.messages.length - MAX_CHAT_MESSAGES);
    }
    tailCache.set(transcriptPath, entry);
    if (tailCache.size > TAIL_CACHE_MAX) {
      let drop = tailCache.size - TAIL_CACHE_MAX / 2;
      for (const k of tailCache.keys()) {
        if (drop-- <= 0) break;
        tailCache.delete(k);
      }
    }
    return entry.messages;
  } catch {
    return [];
  }
}

/** The Claude Code transcript behind the Chat tab — the path every Claude hook
 * payload carries as `transcript_path`. */
export function readChatTranscript(transcriptPath: string): ChatMessage[] {
  return tailChatJsonl(transcriptPath, parseClaudeRecord);
}
