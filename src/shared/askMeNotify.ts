/**
 * ASK ME NATIVE NOTIFICATIONS (public #264).
 *
 * Pure tracker that turns newly opened Ask Me questions on `tasks.json` cards
 * into one-shot desktop notifications, keyed by `(card.id, askedAt)` (or
 * `(card.id, #nth)` when `askedAt` is omitted).
 *
 * Reuses `openQuestion` from `./humanAsk` so the toast rule agrees with the
 * ASK ME tab, bell badge, and kanban view: answered, dismissed, and `done`
 * cards never fire. When a card has two open asks, only the newest fires first;
 * answering it surfaces the older open ask next.
 *
 * Startup priming (B1): the tracker records `startedAtMs` when constructed. On
 * the first board read, asks with a valid `askedAt >= startedAtMs` still fire
 * (so asks written during startup or after an initial torn read are not lost),
 * while older asks — and asks with a missing or unparsable `askedAt` — are
 * primed silently so pre-existing asks never fire in a startup burst.
 */

import { openQuestion, type HumanAskLike } from './humanAsk';
import { stripMarkdown } from './releaseNotes';

export interface AskMeCardLike {
  id?: unknown;
  alias?: unknown;
  title?: unknown;
  status?: unknown;
  humanQA?: readonly HumanAskLike[] | unknown;
}

export interface AskMeToast {
  /** Deduplication key: `${cardId}\0${askedAt}` or `${cardId}\0#${nth}` when `askedAt` is absent. */
  key: string;
  /** Optional pre-key alias key (`${alias}\0...`) so keying a card never double-fires. */
  aliasKey?: string;
  /** Position key `${cardId}\0#${nth}` (checked so adding `askedAt` later to an un-timestamped ask does not re-fire). */
  posKey: string;
  /** True when `askedAt` was omitted/empty (so `posKey` is recorded in the announced set). */
  hasAskedAt: boolean;
  /** Parsed epoch ms of `askedAt`, or undefined when missing/unparsable. */
  askedAtMs?: number;
  cardId: string;
  title: string;
  body: string;
}

const MAX_BODY_CHARS = 160;

/** Extract the first paragraph (before any blank line or list item), strip
 *  markdown via `stripMarkdown`, keep the first sentence, and cap length. */
export function summarizeAskQuestion(raw: string): string {
  const lines = String(raw ?? '').split(/\r?\n/);
  const para: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (para.length) break;
      continue;
    }
    if (para.length && /^(?:[-*]|\d+\.)\s/.test(trimmed)) break;
    para.push(trimmed);
  }
  const plain = stripMarkdown(para.join(' '));
  if (!plain) return '';
  const sentenceMatch = /^.+?[.!?](?=\s|$)/.exec(plain);
  const first = sentenceMatch ? sentenceMatch[0].trim() : plain;
  if (first.length <= MAX_BODY_CHARS) return first;
  return `${first.slice(0, MAX_BODY_CHARS - 1).trimEnd()}…`;
}

/** Collect every currently open Ask Me entry across `cards`, using the single
 *  `openQuestion` rule. Cards without a string id or open question are skipped. */
export function openAskMeToasts(cards: readonly AskMeCardLike[] | null | undefined): AskMeToast[] {
  if (!Array.isArray(cards)) return [];
  const out: AskMeToast[] = [];
  for (const card of cards) {
    if (!card || typeof card !== 'object') continue;
    const cardId = typeof card.id === 'string' ? card.id.trim() : '';
    if (!cardId) continue;
    const open = openQuestion<HumanAskLike>(card);
    if (!open || typeof open.q !== 'string') continue;
    const body = summarizeAskQuestion(open.q);
    if (!body) continue;
    const qa = Array.isArray(card.humanQA) ? card.humanQA : [];
    const nth = qa.lastIndexOf(open);
    const posSuffix = `#${nth >= 0 ? nth : 0}`;
    const rawAskedAt = typeof open.askedAt === 'string' ? open.askedAt.trim() : '';
    const hasAskedAt = rawAskedAt.length > 0;
    const parsedMs = hasAskedAt ? Date.parse(rawAskedAt) : Number.NaN;
    const askedAtMs = Number.isFinite(parsedMs) ? parsedMs : undefined;
    const suffix = hasAskedAt ? rawAskedAt : posSuffix;
    const alias = typeof card.alias === 'string' ? card.alias.trim() : '';
    const aliasKey = alias && alias !== cardId ? `${alias}\0${suffix}` : undefined;
    out.push({
      key: `${cardId}\0${suffix}`,
      ...(aliasKey ? { aliasKey } : {}),
      posKey: `${cardId}\0${posSuffix}`,
      hasAskedAt,
      ...(askedAtMs !== undefined ? { askedAtMs } : {}),
      cardId,
      title: `Ask Me · ${cardId}`,
      body
    });
  }
  return out;
}

export class AskMeToastTracker {
  private primed = false;
  private startedAtMs: number;
  private readonly announced = new Set<string>();

  constructor(startedAtMs: number = Date.now()) {
    this.startedAtMs = startedAtMs;
  }

  get isPrimed(): boolean {
    return this.primed;
  }

  /** Record all currently open asks without returning any toasts. */
  prime(cards: readonly AskMeCardLike[] | null | undefined): void {
    this.primed = true;
    for (const toast of openAskMeToasts(cards)) {
      this.remember(toast);
    }
  }

  /** Clear state when the configured hive root changes. */
  reset(startedAtMs: number = Date.now()): void {
    this.primed = false;
    this.startedAtMs = startedAtMs;
    this.announced.clear();
  }

  private remember(toast: AskMeToast): void {
    this.announced.add(toast.key);
    if (toast.aliasKey) this.announced.add(toast.aliasKey);
    if (!toast.hasAskedAt) this.announced.add(toast.posKey);
  }

  private alreadyAnnounced(toast: AskMeToast): boolean {
    if (this.announced.has(toast.key)) return true;
    if (toast.aliasKey && this.announced.has(toast.aliasKey)) return true;
    if (this.announced.has(toast.posKey)) return true;
    return false;
  }

  /** Return toasts for open asks not yet announced, and mark them announced.
   *  On the first call before `prime()`, stays silent for asks older than
   *  `startedAtMs` (and asks with missing/unparsable `askedAt`), while still
   *  announcing asks created at or after `startedAtMs`. */
  observe(cards: readonly AskMeCardLike[] | null | undefined): AskMeToast[] {
    if (!this.primed) {
      this.primed = true;
      const fresh: AskMeToast[] = [];
      for (const toast of openAskMeToasts(cards)) {
        this.remember(toast);
        if (toast.askedAtMs !== undefined && toast.askedAtMs >= this.startedAtMs) {
          fresh.push(toast);
        }
      }
      return fresh;
    }
    const fresh: AskMeToast[] = [];
    for (const toast of openAskMeToasts(cards)) {
      const seen = this.alreadyAnnounced(toast);
      this.remember(toast);
      if (seen) continue;
      fresh.push(toast);
    }
    return fresh;
  }
}
