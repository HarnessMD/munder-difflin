/**
 * Pure helpers behind ChatView, kept apart from React so they can be tested
 * directly (test/chat-view-model.test.cjs).
 */

/** Mirrors ChatMessage in main/chatTranscript.ts and preload/index.ts — kept as
 * its own copy because renderer, preload and main compile as separate
 * programs (tsconfig.web.json / tsconfig.node.json). */
export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  ts: number;
}

/** Above this many characters a message is not rendered as Markdown. Parsing
 * cost grows much faster than length: on a real transcript a 15 KB message
 * rendered in ~12 ms but a 125 KB JSON paste took ~3 s and a 492 KB one ~14 s,
 * all of it on the renderer's only thread, which froze the window. */
export const LONG_MESSAGE_CHARS = 8 * 1024;

/** How much of a long message the collapsed bubble shows. */
export const PREVIEW_CHARS = 1200;

export function isLongMessage(text: string): boolean {
  return text.length > LONG_MESSAGE_CHARS;
}

/** The first PREVIEW_CHARS of a long message, cut at a line break when one is near. */
export function previewOf(text: string): string {
  if (text.length <= PREVIEW_CHARS) return text;
  const cut = text.lastIndexOf('\n', PREVIEW_CHARS);
  return `${text.slice(0, cut > PREVIEW_CHARS / 2 ? cut : PREVIEW_CHARS).trimEnd()}…`;
}

/** "492 KB" style size for the show-all button. */
export function sizeLabel(text: string): string {
  const kb = text.length / 1024;
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`;
}

/**
 * A stable id per message, for React keys and the measured-height cache. The
 * list is a sliding window of the newest turns, so an index would shift as
 * old turns drop off; time, role and length do not. Two turns that share all
 * three get a counter.
 */
export function chatRowIds(messages: readonly ChatMessage[]): string[] {
  const seen = new Map<string, number>();
  return messages.map((m) => {
    const base = `${m.ts}:${m.role}:${m.text.length}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}#${n}`;
  });
}

/**
 * Does a fresh poll say the same thing as what is shown? The transcript only
 * grows at the end, and the window only drops from the start, so comparing
 * the length and both ends is enough. Lets a poll that found nothing new skip
 * the re-render entirely.
 */
export function sameChat(a: readonly ChatMessage[] | null | undefined, b: readonly ChatMessage[] | null): boolean {
  if (a === undefined) return false;
  if (a === null || b === null) return a === b;
  if (a.length !== b.length) return false;
  if (a.length === 0) return true;
  const same = (x: ChatMessage, y: ChatMessage) => x.ts === y.ts && x.role === y.role && x.text === y.text;
  return same(a[0], b[0]) && same(a[a.length - 1], b[b.length - 1]);
}
