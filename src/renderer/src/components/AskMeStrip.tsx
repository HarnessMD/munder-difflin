import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PixelButton } from './PixelButton';
import { useStore, type Agent } from '@/store/store';
import { type HiveTask, openQuestion, waitsOnHuman } from './TasksKanban';
import { compareByNewestAsk } from './askMeOrder';
import { saveAnswer, saveDismissal, sendAnswerNotice } from './askMeActions';
import { AskOptions, AskText, askButtonLabel, useAskAnswer } from './AskChoices';
import { isComposingKey } from '@shared/imeGuard';

const POLL_MS = 5000;

function parse(raw: unknown): HiveTask[] {
  const list = (raw && typeof raw === 'object' && Array.isArray((raw as { tasks?: unknown }).tasks))
    ? (raw as { tasks: HiveTask[] }).tasks
    : [];
  return list.filter((t) => !!t && typeof t === 'object');
}

/**
 * The open human questions for this desk, sitting on the composer instead of
 * only inside the Command Center Ask Me tab. The god sees every unanswered
 * card. Anyone else sees the cards assigned to them.
 *
 * Writes go through the same one-entry path as Ask Me (saveAnswer /
 * saveDismissal). A full humanQA patch from this strip's snapshot would
 * overwrite an entry the god added since the last poll.
 */
export function AskMeStrip({ agent }: { agent: Agent }) {
  const { t } = useTranslation();
  const openTaskDetail = useStore((s) => s.openTaskDetail);
  const [tasks, setTasks] = useState<HiveTask[]>([]);
  const [sending, setSending] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try { setTasks(parse(await window.cth.hiveTasks())); } catch { /* keep last good */ }
  }, []);

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => { void refresh(); }, POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  const waiting = tasks
    .filter(waitsOnHuman)
    .filter((task) => agent.isGod || task.assignee === agent.id)
    .sort((a, b) => compareByNewestAsk(openQuestion(a), openQuestion(b)));

  if (waiting.length === 0) return null;

  return (
    <div style={{
      flexShrink: 0,
      borderTop: '1px solid var(--cth-ink-700)',
      background: 'var(--cth-paper-200)',
      padding: '8px 10px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      maxHeight: 220
    }}>
      <div style={{
        fontFamily: 'var(--cth-font-ui)',
        fontSize: 11,
        fontWeight: 700,
        color: 'var(--cth-ink-900)'
      }}>{t('askMe.inboxTitle', { count: waiting.length })}</div>
      <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8, minHeight: 0 }}>
        {waiting.map((task) => (
          <AskStripCard
            key={task.id}
            task={task}
            busy={sending === task.id}
            locked={sending !== null}
            onOpen={() => openTaskDetail(task.id)}
            onBusy={(id) => setSending(id)}
            onDone={refresh}
          />
        ))}
      </div>
    </div>
  );
}

function AskStripCard({ task, busy, locked, onOpen, onBusy, onDone }: {
  task: HiveTask;
  busy: boolean;
  locked: boolean;
  onOpen: () => void;
  onBusy: (id: string | null) => void;
  onDone: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const open = openQuestion(task);
  const answer = useAskAnswer(task.id, open);
  const [note, setNote] = useState<string | null>(null);
  if (!open) return null;
  const label = askButtonLabel(t, answer, answer.note);

  const send = async () => {
    const text = answer.text.trim();
    if (!text || locked) return;
    onBusy(task.id);
    setNote(null);
    try {
      const chosen = answer.picked.length ? answer.picked : undefined;
      const result = await saveAnswer(task, open, text, chosen);
      if (result.ok) {
        answer.clear();
        await sendAnswerNotice(task, open, text, chosen);
        await onDone();
      } else {
        setNote(t(result.error === 'gone' ? 'askMe.gone' : 'askMe.failed'));
        if (result.error === 'gone') await onDone();
      }
    } catch {
      setNote(t('askMe.failed'));
    } finally {
      onBusy(null);
    }
  };

  const dismiss = async () => {
    if (locked) return;
    onBusy(task.id);
    setNote(null);
    try {
      const result = await saveDismissal(task, open);
      if (result.ok) {
        answer.clear();
        await onDone();
      } else {
        setNote(t(result.error === 'gone' ? 'askMe.gone' : 'askMe.failed'));
        if (result.error === 'gone') await onDone();
      }
    } catch {
      setNote(t('askMe.failed'));
    } finally {
      onBusy(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <button
        type="button"
        onClick={onOpen}
        style={{
          alignSelf: 'flex-start',
          border: 'none',
          background: 'transparent',
          padding: 0,
          cursor: 'pointer',
          fontFamily: 'var(--cth-font-mono)',
          fontSize: 11,
          color: 'var(--cth-ink-900)',
          textAlign: 'start'
        }}
      >{task.title || task.id}</button>
      <div style={{
        fontFamily: 'var(--cth-font-mono)',
        fontSize: 12,
        lineHeight: 1.35,
        color: 'var(--cth-ink-700)'
      }}><AskText q={open.q} size={12} /></div>
      {answer.shown && answer.hasOptions && (
        <AskOptions
          entry={answer.shown}
          picked={answer.picked}
          disabled={busy}
          onToggle={answer.toggle}
        />
      )}
      <textarea
        value={answer.note}
        aria-label={t(answer.hasOptions ? 'askMe.notePlaceholder' : 'askMe.answerPlaceholder')}
        placeholder={t(answer.hasOptions ? 'askMe.notePlaceholder' : 'askMe.answerPlaceholder')}
        onChange={(e) => { setNote(null); answer.setNote(e.target.value); }}
        onKeyDown={(e) => {
          if (isComposingKey(e)) return;
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            void send();
          }
        }}
        rows={2}
        style={{
          resize: 'vertical',
          width: '100%',
          boxSizing: 'border-box',
          fontFamily: 'var(--cth-font-mono)',
          fontSize: 12,
          color: 'var(--cth-ink-900)',
          background: 'var(--cth-paper-100)',
          border: '1px solid var(--cth-ink-300)',
          padding: '4px 6px'
        }}
      />
      {note && (
        <div style={{
          fontFamily: 'var(--cth-font-ui)',
          fontSize: 11,
          color: 'var(--cth-ink-700)'
        }}>{note}</div>
      )}
      <div style={{ display: 'flex', gap: 6 }}>
        <PixelButton size="sm" disabled={busy || !answer.text.trim()} onClick={() => { void send(); }}>
          {busy ? t('askMe.sending') : (label ?? t('askMe.respond'))}
        </PixelButton>
        <PixelButton size="sm" variant="ghost" disabled={busy} title={t('askMe.dismissTitle')} onClick={() => { void dismiss(); }}>
          {t('askMe.dismissAria')}
        </PixelButton>
      </div>
    </div>
  );
}
