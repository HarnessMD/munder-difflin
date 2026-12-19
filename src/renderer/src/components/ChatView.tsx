/**
 * CHAT — the "desktop app" view of an agent: just its replies, not the raw
 * scrolling TUI the Terminal tab shows (spinners, tool-call lines, box
 * drawing). Reads main/chatTranscript.ts's parsed user/assistant turns via
 * `window.cth.agentChat`, which strips every tool_use/tool_result block out
 * before it ever reaches the renderer.
 *
 * Polling, not a push channel: chat turns land at human pace (seconds, not the
 * byte-by-byte rate a pty streams at), and the transcript tailer in main is
 * already cheap on repeat reads (offset-cached, like the usage reconciler). A
 * poll that found nothing new does not re-render (sameChat).
 *
 * Kept cheap to open, because opening it is what switching agents does:
 *   - only the bubbles in view (plus an overscan) are mounted, with measured
 *     heights, the same way HistoryView does it (visibleRange);
 *   - a message over LONG_MESSAGE_CHARS (a pasted JSON blob, a log) is never
 *     parsed as Markdown. It shows a plain-text preview, and "show all" shows
 *     the rest as plain text. Markdown on a 492 KB paste took ~14 s.
 */
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MarkdownPreview } from '@/markdown/MarkdownPreview';
import { useRtl } from '@/i18n/useDirection';
import { MessageQueueComposer } from './MessageQueueComposer';
import { PixelButton } from './PixelButton';
import { visibleRange } from './historyModel';
import { chatRowIds, isLongMessage, pickedOptions, previewOf, sameChat, sizeLabel, type ChatChoices, type ChatMessage } from './chatModel';
import type { Agent } from '@/store/store';

const POLL_MS = 1500;
/** Height assumed for a bubble not measured yet. */
const EST_ROW = 72;
/** Pixels rendered above and below the viewport. */
const OVERSCAN = 600;
/** Within this many pixels of the bottom counts as "at the bottom". */
const STICK_PX = 32;
/** Space between bubbles, kept inside each row so the measured height includes it. */
const ROW_GAP = 8;

export function ChatView({ agent }: { agent: Agent }) {
  return (
    <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      {/* Keyed by agent: switching agents starts a clean list (no stale
          bubbles from the previous agent, no stale heights or scroll). */}
      <ChatList key={agent.id} agent={agent} />
      {/* Same queue the Terminal tab uses: typed here lands in the pty exactly
          like a Terminal-tab message, just via a form instead of a raw prompt. */}
      <MessageQueueComposer agent={agent} />
    </div>
  );
}

function ChatList({ agent }: { agent: Agent }) {
  const { t } = useTranslation();
  const rtl = useRtl();
  // null = this provider keeps no readable conversation (see chatSourceOf);
  // [] = there is a source and it has nothing in it yet. Undefined only until
  // the first poll answers, so the tab never flashes an empty state at load.
  const [messages, setMessages] = useState<ChatMessage[] | null | undefined>(undefined);
  const shownRef = useRef<ChatMessage[] | null | undefined>(undefined);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());
  const [scrollTop, setScrollTop] = useState(0);
  const [viewport, setViewport] = useState(0);
  const [, setMeasureTick] = useState(0);
  const scroller = useRef<HTMLDivElement | null>(null);
  const heights = useRef(new Map<string, number>());
  const widthRef = useRef(0);
  // Follow new turns only while the reader is at the bottom: scrolling up to
  // reread must not get yanked back down.
  const stick = useRef(true);

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      try {
        const next = await window.cth.agentChat(agent.id);
        if (cancelled || sameChat(shownRef.current, next)) return;
        shownRef.current = next;
        setMessages(next);
      } catch { /* keep last good */ }
    };
    void poll();
    const id = setInterval(poll, POLL_MS);
    return () => { cancelled = true; clearInterval(id); };
  }, [agent.id]);

  // Viewport size; a width change rewraps every bubble, so measured heights go stale.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== widthRef.current) {
        widthRef.current = el.clientWidth;
        heights.current.clear();
        setMeasureTick((n) => n + 1);
      }
      setViewport(el.clientHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const list = messages ?? [];
  const ids = useMemo(() => chatRowIds(list), [list]);
  const rowHeights = ids.map((id) => heights.current.get(id) ?? EST_ROW);
  const total = rowHeights.reduce((a, b) => a + b, 0);
  // While following, render the bottom of the list straight away rather than
  // the top first and then scrolling (which would mount the wrong rows once).
  const top = stick.current ? Math.max(0, total - viewport) : scrollTop;
  const range = visibleRange(rowHeights, top, viewport, OVERSCAN);

  // After each render: measure the mounted rows, then keep the bottom in view
  // while following.
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let changed = false;
    el.querySelectorAll<HTMLElement>('[data-cid]').forEach((row) => {
      const id = row.dataset.cid!;
      const h = row.offsetHeight;
      if (h > 0 && Math.abs((heights.current.get(id) ?? -1) - h) > 0.5) {
        heights.current.set(id, h);
        changed = true;
      }
    });
    if (stick.current && Math.abs(el.scrollHeight - el.clientHeight - el.scrollTop) >= 1) {
      el.scrollTop = el.scrollHeight;
    }
    if (changed) setMeasureTick((n) => n + 1);
  });

  // Stable, so a poll or a scroll does not re-render every (memoised) row.
  const toggle = useCallback((id: string) => setExpanded((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  }), []);

  return (
    <div
      ref={scroller}
      onScroll={(e) => {
        const el = e.currentTarget;
        stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < STICK_PX;
        setScrollTop(el.scrollTop);
      }}
      style={{
        flex: 1, minHeight: 0, overflowY: 'auto', background: 'var(--cth-paper-200)',
        padding: `10px 10px ${10 - ROW_GAP}px`, fontFamily: 'var(--cth-font-mono)'
      }}
    >
      {messages && messages.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--cth-ink-500)', fontSize: 12 }}>
          {t('commandCenter.noChat')}
        </div>
      )}
      {messages === null && (
        <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--cth-ink-500)', fontSize: 12 }}>
          {t('commandCenter.noChatSource', { name: agent.name })}
        </div>
      )}
      <div style={{ height: range.padTop }} />
      {list.slice(range.first, range.last).map((m, k) => {
        const id = ids[range.first + k];
        return (
          <ChatRow
            key={id}
            id={id}
            message={m}
            accent={agent.accent}
            rtl={rtl}
            expanded={expanded.has(id)}
            latest={range.first + k === list.length - 1}
            onToggle={toggle}
          />
        );
      })}
      <div style={{ height: range.padBottom }} />
    </div>
  );
}

interface ChatRowProps {
  id: string;
  message: ChatMessage;
  accent: Agent['accent'];
  rtl: boolean;
  expanded: boolean;
  /** The newest turn: an unanswered question card there is still waiting. */
  latest: boolean;
  onToggle: (id: string) => void;
}

const ChatRow = memo(function ChatRow({ id, message: m, accent, rtl, expanded, latest, onToggle }: ChatRowProps) {
  const { t } = useTranslation();
  const mine = m.role === 'assistant';
  const long = isLongMessage(m.text);
  return (
    <div
      data-cid={id}
      style={{ display: 'flex', justifyContent: mine ? 'flex-start' : 'flex-end', paddingBottom: ROW_GAP }}
    >
      <div
        dir={rtl ? 'auto' : undefined}
        style={{
          maxWidth: '85%', minWidth: 0,
          background: mine ? 'var(--cth-paper-100)' : `var(--cth-${accent})`,
          color: mine ? 'var(--cth-ink-900)' : 'var(--cth-on-accent)',
          boxShadow: 'inset 0 0 0 1px var(--cth-ink-100)',
          padding: '6px 10px', fontSize: 14, lineHeight: '19px'
        }}
      >
        {long ? (
          <>
            {/* Plain text, never Markdown: see LONG_MESSAGE_CHARS. */}
            <div style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: 12, lineHeight: '16px' }}>
              {expanded ? m.text : previewOf(m.text)}
            </div>
            <div style={{ marginTop: 6 }}>
              <PixelButton size="sm" variant="secondary" onClick={() => onToggle(id)}>
                {expanded ? t('commandCenter.chatShowLess') : t('commandCenter.chatShowAll', { size: sizeLabel(m.text) })}
              </PixelButton>
            </div>
          </>
        ) : m.text ? (
          <MarkdownPreview source={m.text} variant="card" />
        ) : null}
        {m.choices && (
          <div style={{ marginTop: m.text ? 8 : 0 }}>
            <ChoiceCards choices={m.choices} accent={accent} waiting={latest} />
          </div>
        )}
      </div>
    </div>
  );
});

/**
 * The question cards Claude asked (its AskUserQuestion tool). The terminal draws
 * them as a picker; in the transcript they are a tool call, which Chat otherwise
 * hides, so without this the person never sees the question here. Read only:
 * the answer is still given in the Terminal tab, and shows up here once given.
 */
function ChoiceCards({ choices, accent, waiting }: { choices: ChatChoices; accent: Agent['accent']; waiting: boolean }) {
  const { t } = useTranslation();
  const muted = { color: 'var(--cth-ink-500)' } as const;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {choices.questions.map((q, qi) => {
        const answer = choices.answers?.[q.question];
        const { picked, other } = pickedOptions(q, answer);
        return (
          <div key={qi} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {q.header && (
              <div style={{ ...muted, fontSize: 11, lineHeight: '14px', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {q.header}{q.multiSelect ? ` · ${t('commandCenter.chatChoicesMulti')}` : ''}
              </div>
            )}
            <div style={{ fontWeight: 700, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{q.question}</div>
            {q.options.map((opt, oi) => {
              const chosen = picked.has(opt.label);
              return (
                <div
                  key={oi}
                  data-chosen={chosen ? 'true' : undefined}
                  style={{
                    display: 'flex', gap: 8, padding: '4px 8px',
                    background: chosen ? `var(--cth-${accent})` : 'transparent',
                    color: chosen ? 'var(--cth-on-accent)' : 'var(--cth-ink-900)',
                    boxShadow: `inset 0 0 0 1px var(--cth-ink-${chosen ? '300' : '100'})`
                  }}
                >
                  <span style={{ flexShrink: 0, fontFamily: 'var(--cth-font-mono)' }}>{chosen ? '✓' : `${oi + 1}.`}</span>
                  <span style={{ minWidth: 0 }}>
                    <span style={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{opt.label}</span>
                    {opt.description && (
                      <span style={{ display: 'block', fontSize: 12, lineHeight: '16px', overflowWrap: 'anywhere', color: chosen ? 'inherit' : 'var(--cth-ink-500)' }}>
                        {opt.description}
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
            {other && (
              <div style={{ padding: '4px 8px', boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)', background: `var(--cth-${accent})`, color: 'var(--cth-on-accent)', overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>
                ✓ {other}
              </div>
            )}
          </div>
        );
      })}
      {choices.declined ? (
        <div style={{ ...muted, fontSize: 12 }}>{t('commandCenter.chatChoicesDeclined')}</div>
      ) : !choices.answers && waiting ? (
        <div style={{ ...muted, fontSize: 12 }}>{t('commandCenter.chatChoicesWaiting')}</div>
      ) : null}
    </div>
  );
}
