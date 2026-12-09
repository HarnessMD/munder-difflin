import { useEffect, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { useStore, type Agent } from '@/store/store';
import { inferAgentProvider } from '@/store/config';
import { PixelButton } from './PixelButton';
import { buildPdrmmoPrompt, draftFromHistory, PDRRMO_BOTS, PDRRMO_LANGUAGES, type PdrmmoBot } from './pdrrmoBots';
import './pdrrmoDesk.css';

type RunState = 'idle' | 'queued' | 'generating' | 'complete' | 'error' | 'cancelled';
type SupportedHistoryProvider = 'claude' | 'codex' | 'antigravity';

interface ActiveRun {
  cancelled: boolean;
  target: Agent;
  queueId: string;
  reference: string;
  submitted: boolean;
}

const ACTIVE_STATUSES = new Set(['working', 'thinking', 'compacting', 'looping']);
const MAX_WAIT_MS = 8 * 60 * 1000;
const POLL_MS = 1500;

function providerFor(agent: Agent): SupportedHistoryProvider | null {
  const provider = inferAgentProvider(agent.command, agent.provider);
  return provider === 'claude' || provider === 'codex' || provider === 'antigravity' ? provider : null;
}

function isReady(agent: Agent | undefined, queueLength: number): boolean {
  return !!agent && !!agent.ptyId && !agent.archived && !agent.isGod && !agent.isAssistant
    && agent.status === 'idle' && queueLength === 0 && !!providerFor(agent);
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function safeFilename(value: string): string {
  const slug = value.normalize('NFKD').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
  return `${slug || 'pdrrmo-draft'}.txt`;
}

export function PdrrmoDesk() {
  const agents = useStore((state) => state.agents);
  const messageQueues = useStore((state) => state.messageQueues);
  const [botIndex, setBotIndex] = useState(0);
  const [agentId, setAgentId] = useState('');
  const [language, setLanguage] = useState<string>(PDRRMO_LANGUAGES[0]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState('');
  const [runState, setRunState] = useState<RunState>('idle');
  const [message, setMessage] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copy');
  const [downloadLabel, setDownloadLabel] = useState('Download .txt');
  const activeRun = useRef<ActiveRun | null>(null);
  const alive = useRef(true);
  const bot = PDRRMO_BOTS[botIndex];

  const eligibleAgents = useMemo(
    () => agents.filter((agent) => !!agent.ptyId && !agent.archived && !agent.isGod && !agent.isAssistant && !!providerFor(agent)),
    [agents]
  );
  const selectedAgent = eligibleAgents.find((agent) => agent.id === agentId);
  const ready = isReady(selectedAgent, messageQueues[agentId]?.length ?? 0);
  const busy = runState === 'queued' || runState === 'generating';
  const hasInput = bot.fields.some((field) => !!values[field.key]?.trim());

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (activeRun.current) activeRun.current.cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!eligibleAgents.some((agent) => agent.id === agentId)) {
      setAgentId(eligibleAgents[0]?.id ?? '');
    }
  }, [agentId, eligibleAgents]);

  const selectBot = (index: number) => {
    if (busy) return;
    setBotIndex(index);
    setValues({});
    setDraft('');
    setRunState('idle');
    setMessage('');
  };

  const changeField = (fieldKey: string, event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((current) => ({ ...current, [fieldKey]: event.target.value }));
  };

  const onBotKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % PDRRMO_BOTS.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + PDRRMO_BOTS.length - 1) % PDRRMO_BOTS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = PDRRMO_BOTS.length - 1;
    else return;
    event.preventDefault();
    selectBot(next);
    document.getElementById(`pdrrmo-bot-tab-${next}`)?.focus();
  };

  const generate = async () => {
    if (!selectedAgent || !ready || !hasInput || busy || activeRun.current) return;
    setRunState('queued');
    setDraft('');
    setMessage('Sending the draft request through the selected agent’s queue…');
    const run: ActiveRun = {
      cancelled: false,
      target: selectedAgent,
      queueId: '',
      reference: `PDRRMO-DRAFT-${window.crypto.randomUUID()}`,
      submitted: false
    };
    activeRun.current = run;
    try {
      const before = await window.cth.historyPage({ agentId: selectedAgent.id, limit: 1 });
      if (!before.ok) {
        throw new Error(before.reason === 'no-transcript'
          ? 'This agent has no readable conversation transcript yet. Start its CLI session, then try again.'
          : `This agent’s transcript is unavailable (${before.reason}).`);
      }
      if (run.cancelled) return;
      const currentAgent = useStore.getState().agents.find((agent) => agent.id === selectedAgent.id);
      if (!isReady(currentAgent, useStore.getState().messageQueues[selectedAgent.id]?.length ?? 0)) {
        throw new Error('The selected agent became busy before the request was sent. Choose an idle agent and try again.');
      }
      const prompt = buildPdrmmoPrompt(bot, values, language, run.reference);
      useStore.getState().enqueueMessage(selectedAgent.id, prompt, { person: true, front: true });
      const queued = useStore.getState().messageQueues[selectedAgent.id]?.find((item) => item.text === prompt);
      if (!queued) throw new Error('The request could not be added to the agent queue.');
      run.queueId = queued.id;

      let cursor = before.end;
      let fileId = before.fileId;
      let transcript: Array<{ kind: string; text: string; truncated?: boolean }> = [];
      let lastReply = '';
      let quietPolls = 0;
      const startedAt = Date.now();
      while (alive.current && !run.cancelled) {
        if (Date.now() - startedAt > MAX_WAIT_MS) throw new Error('The agent did not finish within eight minutes.');
        const page = await window.cth.historyPage({ agentId: selectedAgent.id, after: cursor, limit: 400 });
        if (run.cancelled) break;
        if (!page.ok) throw new Error(`The agent transcript became unavailable (${page.reason}).`);
        if (page.fileId !== fileId) throw new Error('The agent started a new session while this draft was running. No draft was captured.');
        cursor = page.end;
        transcript = transcript.concat(page.items.map(({ kind, text, truncated }) => ({ kind, text, truncated })));

        const capture = draftFromHistory(transcript, run.reference);
        const reply = capture?.text ?? null;
        const current = useStore.getState().agents.find((agent) => agent.id === selectedAgent.id);
        const agentWorking = !!current && ACTIVE_STATUSES.has(current.status);
        const requestStillQueued = useStore.getState().messageQueues[selectedAgent.id]?.some((item) => item.id === queued.id) ?? false;
        if (reply) {
          run.submitted = true;
          if (reply !== lastReply) {
            lastReply = reply;
            quietPolls = 0;
            if (alive.current) {
              setDraft(reply);
              setRunState('generating');
              setMessage('Draft is arriving from the agent transcript…');
            }
          } else if (!agentWorking) {
            quietPolls += 1;
          } else {
            quietPolls = 0;
          }
          if (quietPolls >= 3) {
            if (alive.current) {
              setDraft(reply);
              setRunState(capture?.truncated ? 'error' : 'complete');
              setMessage(capture?.truncated
                ? 'The transcript capture limit was reached. This draft is partial; check the agent history before using it.'
                : 'Draft received. Review all facts and citations before official use.');
            }
            return;
          }
        } else if (requestStillQueued) {
          if (alive.current) {
            setRunState('queued');
            setMessage('Waiting for the selected agent’s queue to deliver this request…');
          }
        } else if (run.submitted) {
          if (alive.current) setRunState('generating');
        } else {
          run.submitted = transcript.some((item) => item.kind === 'user' && item.text.includes(run.reference));
          if (run.submitted && alive.current) {
            setRunState('generating');
            setMessage('The agent is preparing your draft…');
          }
        }
        await wait(POLL_MS);
      }
    } catch (error) {
      if (run.queueId && !run.submitted) {
        const stillQueued = useStore.getState().messageQueues[run.target.id]?.some((item) => item.id === run.queueId);
        if (stillQueued) useStore.getState().withdrawQueuedMessage(run.target.id, run.queueId);
      }
      if (alive.current && !run.cancelled && activeRun.current === run) {
        setRunState('error');
        const detail = error instanceof Error ? error.message : String(error);
        setMessage(run.submitted ? `${detail} The agent may still be working; check its conversation history.` : detail);
      }
    } finally {
      if (activeRun.current === run) activeRun.current = null;
    }
  };

  const cancel = async () => {
    const run = activeRun.current;
    if (run) {
      run.cancelled = true;
      const stillQueued = !!run.queueId && useStore.getState().messageQueues[run.target.id]?.some((item) => item.id === run.queueId);
      if (!run.queueId) {
        setMessage('Request cancelled before it was sent.');
      } else if (stillQueued) {
        useStore.getState().withdrawQueuedMessage(run.target.id, run.queueId);
        setMessage('Queued request withdrawn.');
      } else {
        try {
          const stopped = await window.cth.controlHalt(run.target.id);
          if (!stopped) throw new Error('the agent did not confirm the stop request');
          setMessage('Stop requested. The agent will stop at its next safe point.');
        } catch (error) {
          setMessage(`Could not confirm the stop request: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      activeRun.current = null;
      setRunState('cancelled');
      return;
    }
    setRunState('idle');
    setMessage('');
    setDraft('');
  };

  const clearDraft = async () => {
    if (busy) await cancel();
    setDraft('');
    setCopyLabel('Copy');
    setDownloadLabel('Download .txt');
    if (!busy) {
      setRunState('idle');
      setMessage('');
    }
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyLabel('Copied');
    } catch (error) {
      setCopyLabel('Copy failed');
      setMessage(`Clipboard access failed: ${error instanceof Error ? error.message : String(error)}`);
    }
    window.setTimeout(() => setCopyLabel('Copy'), 1800);
  };

  const downloadDraft = () => {
    try {
      const url = URL.createObjectURL(new Blob([draft], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = safeFilename(bot.name);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDownloadLabel('Downloaded');
    } catch (error) {
      setDownloadLabel('Download failed');
      setMessage(`Could not download the draft: ${error instanceof Error ? error.message : String(error)}`);
    }
    window.setTimeout(() => setDownloadLabel('Download .txt'), 1800);
  };

  return (
    <div className="pdrrmo-desk">
      <header className="pdrrmo-header">
        <div className="pdrrmo-campfire" aria-hidden="true"><span /></div>
        <div className="pdrrmo-title">
          <div className="pdrrmo-kicker">PROVINCIAL DRRM OFFICE · FIELD DESK</div>
          <h1>PDRRMO Planning &amp; Evaluation AI Desk</h1>
          <p>Eight focused drafting assistants. Ground every output in the information you provide.</p>
        </div>
        <div className="pdrrmo-header-mark" aria-hidden="true">NIGHT SHIFT<br />01 / 08</div>
      </header>

      <div className="pdrrmo-bot-strip" role="tablist" aria-label="PDRRMO planning bots">
        {PDRRMO_BOTS.map((item, index) => (
          <button
            type="button"
            id={`pdrrmo-bot-tab-${index}`}
            key={item.id}
            role="tab"
            aria-selected={index === botIndex}
            aria-controls="pdrrmo-bot-workspace"
            tabIndex={index === botIndex ? 0 : -1}
            disabled={busy}
            onClick={() => selectBot(index)}
            onKeyDown={(event) => onBotKeyDown(event, index)}
          >
            <span className="pdrrmo-tab-number">{String(index + 1).padStart(2, '0')}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      <main className="pdrrmo-main" id="pdrrmo-bot-workspace" role="tabpanel" aria-labelledby={`pdrrmo-bot-tab-${botIndex}`}>
        <section className="pdrrmo-card pdrrmo-form-card" aria-labelledby="pdrrmo-current-title">
          <div className="pdrrmo-card-heading">
            <div className="pdrrmo-eyebrow">BOT {String(botIndex + 1).padStart(2, '0')} · FIELD BRIEF</div>
            <h2 id="pdrrmo-current-title">{bot.name}</h2>
            <p>{bot.description}</p>
          </div>

          <div className="pdrrmo-fields">
            {bot.fields.map((field) => {
              const id = `pdrrmo-${bot.id}-${field.key}`;
              return (
                <div className={`pdrrmo-field ${field.kind === 'textarea' ? 'pdrrmo-field-wide' : ''}`} key={field.key}>
                  <label htmlFor={id}>{field.label}</label>
                  {field.kind === 'textarea' ? (
                    <textarea
                      id={id}
                      className="pdrrmo-input"
                      rows={3}
                      value={values[field.key] ?? ''}
                      placeholder={field.placeholder}
                      disabled={busy}
                      onChange={(event) => changeField(field.key, event)}
                    />
                  ) : field.kind === 'select' ? (
                    <select
                      id={id}
                      className="pdrrmo-input"
                      value={values[field.key] ?? field.options[0]}
                      disabled={busy}
                      onChange={(event) => changeField(field.key, event)}
                    >
                      {field.options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input
                      id={id}
                      className="pdrrmo-input"
                      type="text"
                      value={values[field.key] ?? ''}
                      placeholder={field.placeholder}
                      disabled={busy}
                      onChange={(event) => changeField(field.key, event)}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="pdrrmo-controls">
            <label htmlFor="pdrrmo-language">Output language</label>
            <select id="pdrrmo-language" className="pdrrmo-input pdrrmo-language" value={language} disabled={busy} onChange={(event) => setLanguage(event.target.value)}>
              {PDRRMO_LANGUAGES.map((option) => <option key={option}>{option}</option>)}
            </select>
            <label htmlFor="pdrrmo-agent">Draft with</label>
            <select id="pdrrmo-agent" className="pdrrmo-input pdrrmo-agent" value={agentId} disabled={busy || eligibleAgents.length === 0} onChange={(event) => setAgentId(event.target.value)}>
              {eligibleAgents.length === 0 && <option value="">No supported live agents</option>}
              {eligibleAgents.map((agent) => {
                const canRun = isReady(agent, messageQueues[agent.id]?.length ?? 0);
                const provider = providerFor(agent);
                return (
                  <option key={agent.id} value={agent.id}>
                    {agent.name} · {provider} · {canRun ? 'ready' : agent.status}
                  </option>
                );
              })}
            </select>
          </div>

          {!ready && selectedAgent && (
            <p className="pdrrmo-availability" role="status">
              Choose an idle agent with an empty queue. The desk won’t interrupt work already in progress.
            </p>
          )}
          {!selectedAgent && (
            <p className="pdrrmo-availability" role="status">
              Add or start a Claude, Codex, or Antigravity agent to draft with the existing local agent system.
            </p>
          )}

          <div className="pdrrmo-actions">
            <PixelButton variant="primary" disabled={!ready || !hasInput || busy} onClick={() => { void generate(); }}>
              {busy ? 'Drafting…' : 'Generate draft'}
            </PixelButton>
            {busy && <PixelButton variant="secondary" onClick={() => { void cancel(); }}>Cancel</PixelButton>}
            <PixelButton variant="secondary" onClick={() => { void clearDraft(); }}>Clear result</PixelButton>
          </div>

          <p className="pdrrmo-safety">
            AI output is a draft only. Verify figures, names, dates, and legal bases—including RA 10121, RA 11038, NDRRMC issuances, and COA/DBM rules—before submission or signature. Requests are sent to the selected agent’s configured AI provider; avoid including sensitive data unless its handling is approved.
          </p>
        </section>

        <section className="pdrrmo-card pdrrmo-result-card" aria-labelledby="pdrrmo-result-title">
          <div className="pdrrmo-result-heading">
            <div>
              <div className="pdrrmo-eyebrow">CAMPFIRE OUTPUT</div>
              <h2 id="pdrrmo-result-title">Draft workspace</h2>
            </div>
            <span className="pdrrmo-output-status" data-state={runState} aria-label={`Draft status: ${runState}`}>
              <span aria-hidden="true" />{runState === 'complete' ? 'READY' : runState === 'generating' ? 'WRITING' : runState === 'queued' ? 'QUEUED' : runState.toUpperCase()}
            </span>
          </div>

          <div className="pdrrmo-output-actions">
            <PixelButton variant="secondary" disabled={!draft} onClick={() => { void copyDraft(); }}>{copyLabel}</PixelButton>
            <PixelButton variant="secondary" disabled={!draft} onClick={downloadDraft}>{downloadLabel}</PixelButton>
          </div>

          <div className="pdrrmo-output" role="region" aria-label="Generated draft" aria-live="off" aria-busy={runState === 'generating'}>
            {draft
              ? <pre>{draft}</pre>
              : <p className="pdrrmo-empty">{runState === 'queued' || runState === 'generating' ? 'Waiting for the agent’s draft…' : 'Your draft will appear here.'}</p>}
          </div>
          <p className={`pdrrmo-run-message ${runState === 'error' ? 'pdrrmo-error' : ''}`} role="status">{message}</p>
        </section>
      </main>
    </div>
  );
}
