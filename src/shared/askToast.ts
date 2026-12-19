/**
 * THE ASK ME TOAST (issue #264). A question waiting on the person in Ask Me
 * is the one thing that should reach them outside the window, and nothing
 * posted a notification for it. This rule picks the asks to toast: each open
 * ask once, keyed by its card and when it was asked, so a card asked again
 * later toasts again and a re-read of the same ledger toasts nothing.
 *
 * Pure, so a test takes it directly; its one import, shared/humanAsk, says
 * when an ask is open.
 */

import { openQuestion } from './humanAsk';

export interface AskToastCard { id?: unknown; title?: unknown; status?: unknown; humanQA?: unknown }

export interface AskToast { title: string; body: string }

/** The first sentence of an ask, without the markdown the Ask Me card renders. */
function firstSentence(q: string): string {
  const plain = q.replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim();
  const end = plain.search(/[.?!](\s|$)/);
  const s = end >= 0 ? plain.slice(0, end + 1) : plain;
  return s.length > 200 ? `${s.slice(0, 199)}…` : s;
}

/** The toasts for asks not in `seen`. `seen` becomes the open asks of `cards`,
 *  so an answered ask drops out. With `seen` null (the first look after a
 *  start) nothing toasts: the asks already waiting are not news. */
export function askToasts(cards: readonly AskToastCard[], seen: Set<string> | null): { toasts: AskToast[]; seen: Set<string> } {
  const next = new Set<string>();
  const toasts: AskToast[] = [];
  for (const c of cards) {
    const e = openQuestion<{ q?: unknown; askedAt?: unknown }>(c);
    if (!e || typeof e.q !== 'string') continue;
    const id = typeof c.id === 'string' ? c.id : '';
    const key = `${id}\n${typeof e.askedAt === 'string' ? e.askedAt : e.q}`;
    next.add(key);
    if (!seen || seen.has(key)) continue;
    const title = typeof c.title === 'string' && c.title.trim() ? c.title.trim() : '';
    toasts.push({ title: `Ask Me: ${[id, title].filter(Boolean).join(' ') || 'a question'}`, body: firstSentence(e.q) || 'A question is waiting for you' });
  }
  return { toasts, seen: next };
}
