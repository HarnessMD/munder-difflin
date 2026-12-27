/**
 * WHICH ROWS A WINDOW KEEPS when it reattaches to main's live terminals
 * (store.ts `reconcileWithLivePtys`, at start and after a reload).
 *
 * Pure: the store passes the live terminal ids and the ids of agents whose
 * process main saw end in this run.
 */
import type { Agent } from './store';

type Row = Pick<Agent, 'id' | 'ptyId' | 'isGod' | 'isAssistant'>;

/** A worker whose process ended on its own in this run (main saw the exit).
 *  The orchestrator and the prep assistant are not: they auto-respawn at boot. */
export function endedInThisRun(a: Row, live: ReadonlySet<string>, endedIds: ReadonlySet<string>): boolean {
  return !!a.ptyId && !live.has(a.ptyId) && !a.isGod && !a.isAssistant && endedIds.has(a.id);
}

/** Kept: no terminal (synthetic), a live terminal, or a worker that ended in this run. */
export function keptOnReconcile(a: Row, live: ReadonlySet<string>, endedIds: ReadonlySet<string>): boolean {
  return !a.ptyId || live.has(a.ptyId) || endedInThisRun(a, live, endedIds);
}
