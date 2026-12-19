/**
 * A temp's dispatch, after its start (processSpawnRequest in index.ts).
 *
 * For a provider whose job rides in the initial prompt (agentProvider
 * `taskInInitialPrompt`, Antigravity) the dispatch was built before the start
 * and put into the first prompt. It counts as CARRIED only when all of this holds:
 *  - the final argv (spawnAgentCore writes it back) holds the dispatch, compared
 *    trimmed, as withInitialTask puts it in;
 *  - the guess the dispatch was built on before the start (does a clone run in a
 *    worktree of its own) matches what the start really made (`worktreePath`).
 * A carried dispatch is sent for the record and filed as read at once, so no wake
 * types it a second time. Anything else is rebuilt from the real result and sent
 * as the typed dispatch, as for every other provider. A send that throws leaves
 * nothing carried and nothing filed: the caller logs it.
 */
export type TempDispatchOutcome = 'carried' | 'typed' | 'failed';

/** Put ahead of a typed dispatch that differs from the one the first prompt
 *  carried, so the temp works from this one. */
export const REPLACES_FIRST_PROMPT = '[REPLACES THE TASK IN YOUR FIRST PROMPT] Work from this dispatch, not from the one in your first prompt.\n\n';

export interface TempDispatchInput {
  /** The dispatch built before the start, when the provider takes it in its first prompt. */
  initialTask?: string;
  /** What that dispatch assumed: a clone runs in a worktree of its own. */
  guessedOwnWorktree: boolean;
  /** What the start really made, on the same terms as the guess. */
  actualOwnWorktree: boolean;
  /** The final argv of the start. */
  args: readonly string[];
  /** Builds the dispatch for the real result. */
  build: (ownWorktree: boolean) => string;
  send: (body: string) => { id: string };
  /** Files the sent message as read. */
  settle: (id: string) => void;
  log?: (msg: string, e?: unknown) => void;
}

/** Whether the start carried the pre-built dispatch (see the file comment). */
export function dispatchCarried(i: Pick<TempDispatchInput, 'initialTask' | 'guessedOwnWorktree' | 'actualOwnWorktree' | 'args'>): boolean {
  const task = (i.initialTask ?? '').trim();
  if (!task) return false;
  if (i.guessedOwnWorktree !== i.actualOwnWorktree) return false;
  return i.args.some((a) => a.includes(task));
}

export function deliverTempDispatch(i: TempDispatchInput): TempDispatchOutcome {
  const log = i.log ?? ((msg: string, e?: unknown) => console.error(msg, e ?? ''));
  const carried = dispatchCarried(i);
  let body: string;
  try {
    body = carried ? i.initialTask!.trim() : i.build(i.actualOwnWorktree);
  } catch (e) {
    log('[worker] dispatch build failed:', e);
    return 'failed';
  }
  // The first prompt held a job built on another guess: say this one wins.
  const riding = (i.initialTask ?? '').trim();
  if (!carried && riding && i.args.some((a) => a.includes(riding))) body = REPLACES_FIRST_PROMPT + body;
  let id: string;
  try {
    id = i.send(body).id;
  } catch (e) {
    log('[worker] dispatch send failed:', e);
    return 'failed';
  }
  if (!carried) return 'typed';
  try {
    i.settle(id);
  } catch (e) {
    // Still pending: a wake may type it once more, the same job as the prompt's.
    log('[worker] dispatch could not be filed as read:', e);
    return 'typed';
  }
  return 'carried';
}
