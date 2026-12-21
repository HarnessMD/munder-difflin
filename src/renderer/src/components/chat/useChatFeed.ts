/**
 * The Chat tab's feed: the History tab's reader (historyModel.ts, by agent id
 * only) asked for the fuller `chat` detail, followed while mounted.
 *
 * It polls faster while the agent is working, because that is when a person is
 * watching for the next step, and slower at rest.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { EMPTY_WINDOW, applyNewer, applyOlder, applyTail, type HistoryWindow } from '../historyModel';

const POLL_BUSY_MS = 1000;
const POLL_IDLE_MS = 2500;
const PAGE = 200;

export interface ChatFeed {
  win: HistoryWindow;
  loading: boolean;
  /** True until the first page has come back. */
  first: boolean;
  loadOlder: () => Promise<void>;
  reload: () => Promise<void>;
}

/** @param engine the agent's engine: a change of it is a different record, read afresh. */
export function useChatFeed(agentId: string, busy: boolean, engine?: string): ChatFeed {
  const [win, setWin] = useState<HistoryWindow>(EMPTY_WINDOW);
  const [loading, setLoading] = useState(false);
  const [first, setFirst] = useState(true);
  const winRef = useRef(win);
  winRef.current = win;
  const inFlight = useRef(false);
  // A page that comes back for an agent no longer shown is dropped.
  const shown = useRef(agentId);
  shown.current = agentId;

  const reload = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    try {
      const page = await window.cth.historyPage({ agentId, detail: 'chat', limit: PAGE });
      if (shown.current === agentId) setWin(applyTail(page));
    } catch {
      if (shown.current === agentId && !winRef.current.fileId) setWin({ ...EMPTY_WINDOW, unavailable: 'unreadable' });
    } finally {
      inFlight.current = false;
      setLoading(false);
      setFirst(false);
    }
  }, [agentId]);

  const loadOlder = useCallback(async () => {
    const w = winRef.current;
    if (inFlight.current || w.atStart || !w.fileId) return;
    inFlight.current = true;
    setLoading(true);
    let again = false;
    try {
      const page = await window.cth.historyPage({ agentId, detail: 'chat', before: w.start, limit: PAGE });
      const next = applyOlder(winRef.current, page);
      if (next === 'reload') again = true;
      else if (shown.current === agentId) setWin(next);
    } catch { /* keep what is shown */ } finally {
      inFlight.current = false;
      setLoading(false);
    }
    if (again) await reload();
  }, [agentId, reload]);

  // A fresh start whenever the agent changes.
  useEffect(() => {
    setWin(EMPTY_WINDOW);
    setFirst(true);
    void reload();
  }, [agentId, engine, reload]);

  // Follow. No file yet (a session that has not written one): try the tail again.
  useEffect(() => {
    const tick = (): void => {
      const w = winRef.current;
      if (inFlight.current) return;
      // An engine the reader does not know stays unknown: asking again changes nothing.
      if (!w.fileId) { if (w.unavailable !== 'unsupported-provider') void reload(); return; }
      if (!w.live) return;
      inFlight.current = true;
      window.cth.historyPage({ agentId, detail: 'chat', after: w.end }).then((page) => {
        inFlight.current = false;
        if (shown.current !== agentId) return;
        const next = applyNewer(winRef.current, page);
        if (next === 'reload') { void reload(); return; }
        if (next !== winRef.current) setWin(next);
      }, () => { inFlight.current = false; });
    };
    const t = setInterval(tick, busy ? POLL_BUSY_MS : POLL_IDLE_MS);
    return () => clearInterval(t);
  }, [agentId, busy, reload]);

  return { win, loading, first, loadOlder, reload };
}
