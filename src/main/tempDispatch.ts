/**
 * A temp's start and its dispatch (processSpawnRequest in index.ts, which is
 * not importable on its own: this file holds its logic, so tests drive it).
 *
 * For a provider whose job rides in the initial prompt (agentProvider
 * `taskInInitialPrompt`, Antigravity) the dispatch is built before the start
 * and put into the first prompt (startTemp). It counts as CARRIED only when all
 * of this holds:
 *  - the first prompt of the final argv (spawnAgentCore writes it back), the
 *    entry right after the prompt flag, ends with the dispatch, compared
 *    trimmed, as withInitialTask puts it in;
 *  - the guess the dispatch was built on before the start (does a clone run in a
 *    worktree of its own) matches what the start really made (`worktreePath`).
 * A carried dispatch is put on record already read (hive.sendFiled): it is never
 * pending in the inbox, so no wake or drain can type it a second time. When that
 * filing fails it is logged and sent as the typed dispatch instead. Anything
 * not carried is rebuilt from the real result and sent as the typed dispatch,
 * as for every other provider. A send that throws leaves nothing carried: the
 * caller logs it.
 */
export type TempDispatchOutcome = 'carried' | 'typed' | 'failed';

/** Put ahead of a typed dispatch that differs from the one the first prompt
 *  carried, so the temp works from this one. */
export const REPLACES_FIRST_PROMPT = '[REPLACES THE TASK IN YOUR FIRST PROMPT] Work from this dispatch, not from the one in your first prompt.\n\n';

type Log = (msg: string, e?: unknown) => void;
const defaultLog: Log = (msg, e) => console.error(msg, e ?? '');

export interface TempStartResult { ok: boolean; error?: string; worktreePath?: string }

export interface TempStartInput {
  /** taskRidesInitialPrompt for the temp's provider. */
  rides: boolean;
  /** A clone's source folder, and the plain folder made for a clone outside a repo. */
  cloneCwd?: string;
  cloneFolder?: string;
  /** Builds the dispatch; `ownWorktree`: the clone runs in a worktree of its own. */
  build: (ownWorktree: boolean) => string;
  /** Starts the temp, with the dispatch for its first prompt when it rides there. */
  start: (initialTask: string | undefined) => Promise<TempStartResult>;
  log?: Log;
}

export interface StartedTemp {
  res: TempStartResult;
  /** The dispatch the first prompt was asked to carry, if any. */
  initialTask?: string;
  /** What that dispatch assumed: a clone in its source's repo runs in a worktree of its own. */
  guessedOwnWorktree: boolean;
  /** What the start really made, on the same terms. */
  actualOwnWorktree: boolean;
}

/** Builds the first prompt's dispatch on the guess, starts the temp and reports
 *  the guess beside the real result. A dispatch that fails to build costs only
 *  the first prompt's copy: the temp then gets the typed one. */
export async function startTemp(i: TempStartInput): Promise<StartedTemp> {
  const log = i.log ?? defaultLog;
  // A clone in its source's repo must run in a worktree of its own (the spawn
  // refuses otherwise, ownWorktreeOnly); a clone with a plain folder never does.
  const guessedOwnWorktree = !!i.cloneCwd && !i.cloneFolder;
  let initialTask: string | undefined;
  if (i.rides) {
    try { initialTask = i.build(guessedOwnWorktree); } catch (e) { log('[worker] initial task skipped:', e); }
  }
  const res = await i.start(initialTask);
  return { res, initialTask, guessedOwnWorktree, actualOwnWorktree: !!i.cloneCwd && !!res.worktreePath };
}

export interface TempDispatchInput {
  initialTask?: string;
  guessedOwnWorktree: boolean;
  actualOwnWorktree: boolean;
  /** The final argv of the start. */
  args: readonly string[];
  /** The provider's initial prompt flag (`-i` for agy); none: the prompt is the last argument. */
  promptFlag?: string;
  /** Builds the dispatch for the real result. */
  build: (ownWorktree: boolean) => string;
  /** Sends it pending, to be typed by a wake (hive.send). */
  send: (body: string) => { id: string };
  /** Puts it on record already read, never pending (hive.sendFiled). Throws when it could not. */
  file: (body: string) => { id: string };
  log?: Log;
}

/** The first prompt in a start's argv: the entry right after the LAST prompt
 *  flag (ensureAgent appends its own after any the request had), or the last
 *  entry for a provider that takes it positionally. */
export function firstPromptOf(args: readonly string[], promptFlag?: string): string | undefined {
  if (!promptFlag) return args.length ? args[args.length - 1] : undefined;
  const at = args.lastIndexOf(promptFlag);
  return at >= 0 && at + 1 < args.length ? args[at + 1] : undefined;
}

/** Whether the first prompt holds this dispatch as its task (withInitialTask puts it last). */
function promptHolds(args: readonly string[], promptFlag: string | undefined, task: string): boolean {
  const prompt = firstPromptOf(args, promptFlag);
  return !!task && typeof prompt === 'string' && prompt.trim().endsWith(task);
}

/** Whether the start carried the pre-built dispatch (see the file comment). */
export function dispatchCarried(i: Pick<TempDispatchInput, 'initialTask' | 'guessedOwnWorktree' | 'actualOwnWorktree' | 'args' | 'promptFlag'>): boolean {
  const task = (i.initialTask ?? '').trim();
  if (!task) return false;
  if (i.guessedOwnWorktree !== i.actualOwnWorktree) return false;
  return promptHolds(i.args, i.promptFlag, task);
}

export function deliverTempDispatch(i: TempDispatchInput): TempDispatchOutcome {
  const log = i.log ?? defaultLog;
  const carried = dispatchCarried(i);
  let body: string;
  try {
    body = carried ? i.initialTask!.trim() : i.build(i.actualOwnWorktree);
  } catch (e) {
    log('[worker] dispatch build failed:', e);
    return 'failed';
  }
  if (carried) {
    try {
      i.file(body);
      return 'carried';
    } catch (e) {
      // Not on record: sent pending below, so a wake types it once more. The
      // same job as the prompt's, and the prompt says a copy may come.
      log('[worker] dispatch could not be filed as read:', e);
    }
  } else if (promptHolds(i.args, i.promptFlag, (i.initialTask ?? '').trim())) {
    // The first prompt held a job built on another guess: say this one wins.
    body = REPLACES_FIRST_PROMPT + body;
  }
  try {
    i.send(body);
  } catch (e) {
    log('[worker] dispatch send failed:', e);
    return 'failed';
  }
  return 'typed';
}
