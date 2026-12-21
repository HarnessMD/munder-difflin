/**
 * The Chat tab: talk to an agent the way you would in a chat app.
 *
 * It reads the engine's own record of the session (the History tab's reader,
 * with the fuller `chat` detail) and shows it as turns: what you sent, what
 * the agent did on the way (thinking, each tool it used, what it said between
 * them) folded into one line you can open, and its answer as formatted text
 * with the files it names one click away.
 *
 * While the agent works the newest turn stays open and counts: "Thinking
 * 1m 27s", with each step appearing as it finishes. The engine writes a step
 * to its record when the step is DONE, so a reply arrives whole rather than
 * letter by letter; the clock and the steps are what move in between.
 *
 * Sending is the composer's job (MessageQueueComposer, mounted under this by
 * the panel). The terminal is still there, one tab over, for whoever wants it.
 */
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';
import {
  buildTurns,
  formatElapsed,
  stepCategory,
  stepDetail,
  turnDurationMs,
  type ChatDivider,
  type ChatMail,
  type ChatPrompt,
  type ChatStep,
  type ChatTurn,
  type StepCategory
} from '@shared/chatTurns';
import { fileGuessOf, fileGuessesIn, linkFileRef, resolveFileRef } from '@shared/chatFiles';
import { useStore, type Agent } from '@/store/store';
import { useRtl } from '@/i18n/useDirection';
import { MarkdownPreview } from '@/markdown/MarkdownPreview';
import { Icon, type IconName } from '../Icon';
import { PixelButton } from '../PixelButton';
import { clockOf } from '../historyModel';
import { ChatFileRow, openChatRef } from './ChatFiles';
import { useChatFeed } from './useChatFeed';
import { usePtyStreamTap } from './usePtyStreamTap';
import './chat.css';

/** Statuses that mean the agent is in the middle of a turn. */
const BUSY: ReadonlySet<string> = new Set(['thinking', 'working', 'compacting', 'looping']);
/** A turn that began this long before "busy" was first seen is still that run's turn. */
const SAME_RUN_MS = 20_000;
/** A reply longer than this is shown as plain text. Formatting a very long one
 *  holds the window still while it is worked out (seconds for 60,000 characters
 *  of one-line JSON or of unclosed links), and that would be paid again on every
 *  switch back to the tab. */
const MARKDOWN_MAX = 12_000;
/** While it works, only the newest few steps are listed. */
const LIVE_STEPS = 6;
/** The compaction markers main writes (main/historyNormalize.ts). */
const COMPACTED: ReadonlySet<string> = new Set(['Conversation compacted', 'Context compacted']);

const noop = (): void => { /* no stream to read */ };

/** A clock that ticks once a second, only while something is counting. */
function useNow(on: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!on) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [on]);
  return now;
}

/* ---- small pieces -------------------------------------------------------- */

const muted: CSSProperties = { fontSize: 11, lineHeight: '16px', color: 'var(--cth-ink-500)', fontFamily: 'var(--cth-font-ui)' };

function Dots() {
  return <span className="cth-chat-dots" aria-hidden><i /><i /><i /></span>;
}

/** Long text, folded to a few lines until asked for. */
function Clamp({ text, lines, style }: { text: string; lines: number; style?: CSSProperties }) {
  const { t } = useTranslation();
  const rtl = useRtl();
  const [open, setOpen] = useState(false);
  const long = text.length > lines * 90 || text.split('\n').length > lines;
  const folded: CSSProperties = long && !open
    ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden' }
    : {};
  return (
    <div style={{ minWidth: 0 }}>
      <div dir={rtl ? 'auto' : undefined} style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', userSelect: 'text', ...style, ...folded }}>{text}</div>
      {long && (
        <button type="button" className="cth-chat-linkish" onClick={() => setOpen((o) => !o)} style={{ ...muted, marginTop: 2 }}>
          {t(open ? 'chat.showLess' : 'chat.showMore')}
        </button>
      )}
    </div>
  );
}

function Rule({ children, title }: { children: ReactNode; title?: string }) {
  const line: CSSProperties = { flex: 1, height: 1, background: 'var(--cth-ink-300)' };
  return (
    <div title={title} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', ...muted }}>
      <span style={line} />
      <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '80%' }}>{children}</span>
      <span style={line} />
    </div>
  );
}

/* ---- what started a turn -------------------------------------------------- */

function PersonBubble({ text, cwd, note, faded }: { text: string; cwd: string | undefined; note?: string; faded?: boolean }) {
  const refs = useMemo(() => fileGuessesIn(text), [text]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', padding: '6px 12px 2px' }}>
      <div style={{
        maxWidth: '88%', minWidth: 0, padding: '8px 10px',
        background: 'var(--cth-sky-light)', boxShadow: 'inset 0 0 0 1px var(--cth-ink-900)',
        opacity: faded ? 0.6 : 1
      }}>
        <Clamp text={text} lines={12} style={{ fontFamily: 'var(--cth-font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--cth-ink-900)' }} />
        <ChatFileRow cwd={cwd} refs={refs} />
      </div>
      {note && <span style={{ ...muted, marginTop: 2 }}>{note}</span>}
    </div>
  );
}

function MailRow({ mail, from }: { mail: ChatMail; from: string }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <div style={{ padding: '2px 12px' }}>
      <button
        type="button"
        className="cth-chat-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%', minWidth: 0, padding: '4px 6px', textAlign: 'start', ...muted, color: 'var(--cth-ink-700)' }}
      >
        <Icon name="bell" />
        <span style={{ flexShrink: 0 }}>{t('chat.mailFrom', { from })}</span>
        {mail.subject && mail.subject !== '(none)' && (
          <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--cth-ink-900)' }}>{mail.subject}</span>
        )}
      </button>
      {open && mail.body && (
        <div style={{ margin: '2px 0 4px 28px', padding: '6px 8px', background: 'var(--cth-paper-100)', boxShadow: 'inset 0 0 0 1px var(--cth-ink-100)' }}>
          <Clamp text={mail.body} lines={14} style={{ fontFamily: 'var(--cth-font-ui)', fontSize: 12, lineHeight: '18px', color: 'var(--cth-ink-900)' }} />
        </div>
      )}
    </div>
  );
}

function PromptView({ prompt, cwd, nameOf }: { prompt: ChatPrompt; cwd: string | undefined; nameOf: (id: string) => string }) {
  const { t } = useTranslation();
  if (prompt.kind === 'person') return prompt.text ? <PersonBubble text={prompt.text} cwd={cwd} /> : null;
  if (prompt.kind === 'mail') {
    return <>{(prompt.mail ?? []).map((m, i) => <MailRow key={i} mail={m} from={nameOf(m.from)} />)}</>;
  }
  const words = prompt.auto === 'briefing' ? t('chat.briefed') : prompt.text ? `${t('chat.auto')}: ${prompt.text}` : t('chat.auto');
  return <Rule title={prompt.at !== null ? new Date(prompt.at).toLocaleString() : undefined}>{words}</Rule>;
}

/* ---- what the agent did on the way ---------------------------------------- */

const STEP_ICON: Record<StepCategory, IconName> = {
  thought: 'sparkle', note: 'info', read: 'folder', edit: 'edit', write: 'edit', command: 'terminal',
  search: 'code', web: 'web', helper: 'mcp', todo: 'check', message: 'bell', wait: 'clock', tool: 'gear'
};

const StepRow = memo(function StepRow({ step, cwd }: { step: ChatStep; cwd: string | undefined }) {
  const { t } = useTranslation();
  const cat = stepCategory(step);
  const when = step.at !== null ? new Date(step.at).toLocaleString() : undefined;
  const row: CSSProperties = { display: 'flex', gap: 6, alignItems: 'flex-start', padding: '2px 0', minWidth: 0 };
  const icon = <span style={{ flexShrink: 0, height: 18, display: 'inline-flex', alignItems: 'center', opacity: 0.8 }}><Icon name={STEP_ICON[cat]} /></span>;
  if (cat === 'note') {
    return (
      <div style={row} title={when}>
        {icon}
        <Clamp text={step.text} lines={3} style={{ fontFamily: 'var(--cth-font-ui)', fontSize: 12, lineHeight: '18px', color: 'var(--cth-ink-700)' }} />
      </div>
    );
  }
  if (cat === 'thought') {
    return (
      <div style={row} title={when}>
        {icon}
        <div style={{ minWidth: 0, flex: 1 }}>
          <span style={{ fontFamily: 'var(--cth-font-ui)', fontSize: 12, lineHeight: '18px', color: 'var(--cth-ink-700)' }}>{t('chat.step.thought')}</span>
          {step.text && (
            <Clamp text={step.text} lines={3} style={{ fontFamily: 'var(--cth-font-ui)', fontStyle: 'italic', fontSize: 12, lineHeight: '18px', color: 'var(--cth-ink-500)' }} />
          )}
        </div>
      </div>
    );
  }
  const detail = stepDetail(step);
  const detailStyle: CSSProperties = {
    flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
    fontFamily: 'var(--cth-font-mono)', fontSize: 11, lineHeight: '18px', color: 'var(--cth-ink-500)'
  };
  return (
    <div style={row} title={when}>
      {icon}
      <span style={{ flexShrink: 0, fontFamily: 'var(--cth-font-ui)', fontSize: 12, lineHeight: '18px', color: 'var(--cth-ink-700)' }}>{t(`chat.step.${cat}`)}</span>
      {detail && (step.path
        ? <button type="button" dir="ltr" className="cth-chat-linkish" title={step.path} onClick={() => { void openChatRef(cwd, step.path!); }} style={detailStyle}>{detail}</button>
        : <span dir="ltr" title={detail} style={detailStyle}>{detail}</span>)}
    </div>
  );
});

interface StepsProps {
  turn: ChatTurn;
  running: boolean;
  /** "Thinking" / "Working", while running. */
  label: string;
  /** Milliseconds on the running clock. */
  elapsed: number;
  cwd: string | undefined;
}

function Steps({ turn, running, label, elapsed, cwd }: StepsProps) {
  const { t } = useTranslation();
  // The person's own choice wins; until they make one, a running turn is open
  // and a finished one is folded.
  const [chosen, setChosen] = useState<boolean | null>(null);
  const [all, setAll] = useState(false);
  const open = chosen ?? running;
  const count = turn.steps.length;
  if (!count && !running) return null;
  const took = turnDurationMs(turn);
  const summary = running
    ? <><Dots /><span style={{ color: 'var(--cth-ink-900)' }}>{label}</span><span style={{ fontFamily: 'var(--cth-font-mono)' }}>{formatElapsed(elapsed)}</span></>
    : <>
        {took !== null && took >= 1000 && <span>{t('chat.workedFor', { time: formatElapsed(took) })}</span>}
        <span>{t('chat.steps', { count })}</span>
      </>;
  const shown = running && !all ? turn.steps.slice(-LIVE_STEPS) : turn.steps;
  const hidden = count - shown.length;
  return (
    <div style={{ margin: '2px 0 6px' }}>
      <button
        type="button"
        className="cth-chat-toggle"
        onClick={() => setChosen(!open)}
        aria-expanded={open}
        disabled={!count}
        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px', marginInlineStart: -6, ...muted, fontSize: 12, lineHeight: '18px', cursor: count ? 'pointer' : 'default' }}
      >
        {count > 0 && <span aria-hidden style={{ width: 8, flexShrink: 0, fontFamily: 'var(--cth-font-mono)' }}>{open ? '-' : '+'}</span>}
        {summary}
      </button>
      {open && count > 0 && (
        <div style={{ margin: '2px 0 0 2px', paddingInlineStart: 10, boxShadow: 'inset 1px 0 0 var(--cth-ink-100)' }}>
          {hidden > 0 && (
            <button type="button" className="cth-chat-linkish" onClick={() => setAll(true)} style={{ ...muted, padding: '2px 0' }}>
              {t('chat.earlierSteps', { count: hidden })}
            </button>
          )}
          {shown.map((s) => <StepRow key={s.id} step={s} cwd={cwd} />)}
        </div>
      )}
    </div>
  );
}

/* ---- one turn -------------------------------------------------------------- */

interface TurnProps {
  turn: ChatTurn;
  running: boolean;
  label: string;
  elapsed: number;
  agentName: string;
  accent: string;
  cwd: string | undefined;
  nameOf: (id: string) => string;
}

/** A poll rebuilds every turn object; only a turn that actually changed is drawn again. */
function sameTurn(a: TurnProps, b: TurnProps): boolean {
  if (a.running !== b.running || a.label !== b.label || a.agentName !== b.agentName || a.accent !== b.accent || a.cwd !== b.cwd || a.nameOf !== b.nameOf) return false;
  if (a.running && a.elapsed !== b.elapsed) return false;
  const x = a.turn, y = b.turn;
  return x.id === y.id
    && x.steps.length === y.steps.length
    && x.reply?.id === y.reply?.id
    && x.reply?.text === y.reply?.text
    && x.endedAt === y.endedAt
    && x.prompt?.text === y.prompt?.text;
}

const TurnView = memo(function TurnView({ turn, running, label, elapsed, agentName, accent, cwd, nameOf }: TurnProps) {
  const { t } = useTranslation();
  const reply = turn.reply;
  const refs = useMemo(() => {
    const out = reply ? fileGuessesIn(reply.text) : [];
    const seen = new Set(out.map((g) => g.ref.toLowerCase()));
    let wrote = 0;
    // What it wrote or changed in this turn is offered too, named or not.
    for (const s of turn.steps) {
      if (!s.path || wrote >= 12) continue;
      const cat = stepCategory(s);
      if (cat !== 'write' && cat !== 'edit') continue;
      const k = s.path.toLowerCase();
      if (!seen.has(k)) { seen.add(k); out.push(fileGuessOf(s.path, wrote++)); }
    }
    return out;
    // The step count stands for the steps: they only ever grow.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reply?.text, turn.steps.length]);
  // A link the agent wrote to a file opens the way the file buttons do.
  const localLink = useCallback((href: string) => {
    const ref = linkFileRef(href);
    return ref && resolveFileRef(cwd, ref) ? () => { void openChatRef(cwd, ref); } : null;
  }, [cwd]);
  const hasAgent = !!reply || turn.steps.length > 0 || running;
  const clock = clockOf(reply?.at ?? turn.endedAt);
  return (
    <div data-turn={turn.id}>
      {turn.prompt && <PromptView prompt={turn.prompt} cwd={cwd} nameOf={nameOf} />}
      {hasAgent && (
        <div style={{ padding: '6px 12px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span aria-hidden style={{ width: 8, height: 8, flexShrink: 0, background: `var(--cth-${accent})`, boxShadow: '0 0 0 1px var(--cth-ink-900)' }} />
            <span style={{ fontFamily: 'var(--cth-font-display)', fontSize: 8, lineHeight: '14px', color: 'var(--cth-ink-900)' }}>{agentName.toUpperCase()}</span>
            {clock && !running && <span style={{ ...muted, fontFamily: 'var(--cth-font-mono)' }}>{clock}</span>}
          </div>
          <Steps turn={turn} running={running} label={label} elapsed={elapsed} cwd={cwd} />
          {reply && (
            <div className="cth-chat-reply">
              {reply.text.length > MARKDOWN_MAX
                ? <Clamp text={reply.text} lines={40} style={{ fontFamily: 'var(--cth-font-ui)', fontSize: 13, lineHeight: '20px', color: 'var(--cth-ink-900)' }} />
                : <MarkdownPreview source={reply.text} variant="card" root={cwd} localLink={localLink} />}
              {reply.truncated && <small style={muted}>{t('history.cut')}</small>}
            </div>
          )}
          <ChatFileRow cwd={cwd} refs={refs} />
        </div>
      )}
    </div>
  );
}, sameTurn);

function DividerView({ divider }: { divider: ChatDivider }) {
  const { t } = useTranslation();
  return (
    <Rule title={divider.at !== null ? new Date(divider.at).toLocaleString() : undefined}>
      {COMPACTED.has(divider.text) ? t('history.compacted') : divider.text}
    </Rule>
  );
}

/* ---- the view --------------------------------------------------------------- */

export interface ChatViewProps {
  agent: Agent;
  /** Switch to the terminal: for an engine the chat cannot read, and for a question only the terminal can answer. */
  onOpenTerminal?: () => void;
  /** The status parser's tap, kept fed while no terminal is on show. */
  onStream?: (chunk: string) => void;
}

export function ChatView({ agent, onOpenTerminal, onStream }: ChatViewProps) {
  const { t } = useTranslation();
  const busy = BUSY.has(agent.status) && !agent.exit && !agent.sleeping;
  const feed = useChatFeed(agent.id, busy, agent.provider);
  usePtyStreamTap(onStream ? agent.ptyId : undefined, onStream ?? noop);
  const entries = useMemo(() => buildTurns(feed.win.items), [feed.win.items]);

  // Names for mail: an id, or `god` for whoever runs the floor.
  const roster = useStore(useShallow((s) => s.agents.map((a) => `${a.id}\u0000${a.name}\u0000${a.isGod ? 1 : 0}`)));
  const nameOf = useMemo(() => {
    const byId = new Map<string, string>();
    let god = '';
    for (const row of roster) {
      const [id, name, isGod] = row.split('\u0000');
      byId.set(id, name);
      if (isGod === '1') god = name;
    }
    return (id: string): string => byId.get(id) ?? (id === 'god' && god ? god : id);
  }, [roster]);

  // When "busy" began, as seen here. Null when the view opened on a run already
  // going: the record's own time for the newest turn is the truth then.
  const [busySince, setBusySince] = useState<number | null>(null);
  const opened = useRef(true);
  // Stopped to ask the person something: the turn is held, not over, and its
  // clock goes on from where it was once the answer is in.
  // (Michael is 'blocked' then, any other agent 'waiting'.) Holds the time the
  // stop began: a message sent since then is a new turn, with a clock of its own.
  const held = useRef<number | null>(null);
  const holding = agent.status === 'blocked' || agent.status === 'waiting';
  useEffect(() => {
    if (busy) {
      const since = held.current;
      held.current = null;
      const fresh = since === null || (useStore.getState().sentLog[agent.id] ?? []).some((e) => e.ts >= since);
      if (fresh) setBusySince(opened.current ? null : Date.now());
    } else if (holding) {
      if (held.current === null) held.current = Date.now();
    } else {
      held.current = null;
      setBusySince(null);
    }
    opened.current = false;
  }, [busy, holding, agent.id]);
  const openedAt = useRef(Date.now());

  let last: ChatTurn | null = null;
  for (let i = entries.length - 1; i >= 0 && !last; i -= 1) {
    const e = entries[i];
    if (e.type === 'turn') last = e;
  }
  // The newest turn is the running one unless it began well before this run did
  // (the new prompt has not reached the record yet).
  const runningId = busy && last && (busySince === null || (last.startedAt !== null && last.startedAt >= busySince - SAME_RUN_MS))
    ? last.id
    : null;
  const liveStart = runningId && last?.startedAt != null ? last.startedAt : (busySince ?? openedAt.current);
  const now = useNow(busy);
  const elapsed = Math.max(0, now - liveStart);
  const label = agent.status === 'compacting'
    ? t('chat.compacting')
    : agent.status === 'thinking' || agent.action === 'thinking' ? t('chat.thinking') : t('chat.working');

  // What was sent and has left the queue but is not in the record yet.
  const sent = useStore((s) => s.sentLog[agent.id]);
  const pending = useMemo(() => {
    if (!sent?.length) return [];
    const recent: string[] = [];
    for (let i = entries.length - 1; i >= 0 && recent.length < 8; i -= 1) {
      const e = entries[i];
      if (e.type === 'turn' && e.prompt?.kind === 'person') recent.push(e.prompt.text);
    }
    const cutoff = Date.now() - 10 * 60_000;
    return sent.filter((e) => {
      if (e.ts < cutoff) return false;
      if (e.status !== 'sent' && !(e.status === 'delivered' && (e.settledAt ?? 0) > Date.now() - 6000)) return false;
      const head = e.text.trim().slice(0, 160);
      return !!head && !recent.some((r) => r.includes(head));
    });
  }, [sent, entries]);

  /* scrolling: stay at the newest message unless the person has scrolled away */
  const scroller = useRef<HTMLDivElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);
  const stick = useRef(true);
  const anchor = useRef<{ height: number; top: number } | null>(null);
  const [atBottom, setAtBottom] = useState(true);
  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    stick.current = near;
    setAtBottom(near);
  }, []);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    if (anchor.current) {
      // An older page came in above: stay on the message that was being read.
      el.scrollTop = anchor.current.top + (el.scrollHeight - anchor.current.height);
      anchor.current = null;
      return;
    }
    if (stick.current) el.scrollTop = el.scrollHeight;
  });
  // A picture that finishes loading makes the page taller after the render.
  useEffect(() => {
    const el = scroller.current;
    const inner = content.current;
    if (!el || !inner || typeof ResizeObserver !== 'function') return;
    const ro = new ResizeObserver(() => { if (stick.current) el.scrollTop = el.scrollHeight; });
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);
  const loadEarlier = useCallback(() => {
    const el = scroller.current;
    if (el) anchor.current = { height: el.scrollHeight, top: el.scrollTop };
    stick.current = false;
    void feed.loadOlder();
  }, [feed]);
  const jumpLatest = useCallback(() => {
    stick.current = true;
    setAtBottom(true);
    if (!feed.win.live) { void feed.reload(); return; }
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [feed]);

  const state: CSSProperties = { padding: '40px 24px', textAlign: 'center', fontSize: 13, lineHeight: '20px', color: 'var(--cth-ink-700)', fontFamily: 'var(--cth-font-ui)' };
  const terminalButton = onOpenTerminal && (
    <div style={{ marginTop: 12, display: 'flex', justifyContent: 'center' }}>
      <PixelButton size="sm" variant="secondary" onClick={onOpenTerminal}>{t('chat.openTerminal')}</PixelButton>
    </div>
  );

  const unavailable = feed.win.unavailable;
  let body: ReactNode;
  if (unavailable === 'unsupported-provider') {
    body = <div style={state}>{t('chat.unsupported')}{terminalButton}</div>;
  } else if (unavailable === 'unreadable') {
    body = <div style={state}>{t('chat.readFailed')}</div>;
  } else if (!entries.length && !pending.length && !busy) {
    body = <div style={state}>{feed.first ? '' : t('chat.empty', { name: agent.name })}</div>;
  } else {
    body = (
      <>
        {feed.win.fileId && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 6px 2px' }}>
            {feed.win.atStart
              ? <span style={muted}>{t('chat.start')}</span>
              : <PixelButton size="sm" variant="ghost" onClick={loadEarlier} disabled={feed.loading}>{t('chat.loadEarlier')}</PixelButton>}
          </div>
        )}
        {entries.map((e) => e.type === 'divider'
          ? <DividerView key={e.id} divider={e} />
          : (
            <TurnView
              key={e.id}
              turn={e}
              running={e.id === runningId}
              label={label}
              elapsed={e.id === runningId ? elapsed : 0}
              agentName={agent.name}
              accent={agent.accent}
              cwd={agent.cwd}
              nameOf={nameOf}
            />
          ))}
        {pending.map((p) => <PersonBubble key={p.id} text={p.text} cwd={agent.cwd} note={t('chat.sending')} faded />)}
        {busy && !runningId && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px 12px', ...muted, fontSize: 12, lineHeight: '18px' }}>
            <Dots />
            <span style={{ color: 'var(--cth-ink-900)' }}>{label}</span>
            <span style={{ fontFamily: 'var(--cth-font-mono)' }}>{formatElapsed(elapsed)}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', position: 'relative', background: 'var(--cth-cream-100)' }}>
      <div ref={scroller} onScroll={onScroll} data-chat-scroll style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}>
        <div ref={content} role="log" aria-live="polite" aria-relevant="additions">{body}</div>
      </div>
      {(!atBottom || (!!feed.win.fileId && !feed.win.live)) && (
        <div style={{ position: 'absolute', insetInline: 0, bottom: agent.status === 'blocked' ? 64 : 8, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          <span style={{ pointerEvents: 'auto' }}>
            <PixelButton variant="secondary" size="sm" onClick={jumpLatest}>{t('chat.jump')}</PixelButton>
          </span>
        </div>
      )}
      {agent.status === 'blocked' && (
        <div role="status" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: 'var(--cth-lemon-light, var(--cth-cream-200))', boxShadow: 'inset 0 2px 0 var(--cth-ink-900)' }}>
          <div style={{ flex: 1, minWidth: 0, fontFamily: 'var(--cth-font-ui)', fontSize: 12, lineHeight: '18px', color: 'var(--cth-ink-900)' }}>
            <strong>{t('chat.blocked', { name: agent.name })}</strong>
            <div style={{ color: 'var(--cth-ink-700)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{agent.blockReason?.summary || t('chat.blockedHint')}</div>
          </div>
          {onOpenTerminal && <PixelButton size="sm" variant="primary" onClick={onOpenTerminal}>{t('chat.openTerminal')}</PixelButton>}
        </div>
      )}
    </div>
  );
}
