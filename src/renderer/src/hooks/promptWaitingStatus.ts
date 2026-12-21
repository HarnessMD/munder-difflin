/**
 * The floor status of a temp whose terminal shows a first run dialog that waits for a person (main onPromptWaiting,
 * #920). The notice marks it as needing them, and the answer puts back what it showed before; a status its hooks set
 * meanwhile is theirs and is never overwritten (PR 1068 review, finding 1). Pure, so it is tested without a window.
 */

export const PROMPT_WAITING_ACTION = 'waiting for you: answer the question in its terminal';

export interface FloorStatus { status: string; action: string; carrying?: unknown }

/** What the notice changes: the patch to apply and the status to put back, or null to leave it alone. */
export function statusOnPromptWaiting<T extends FloorStatus>(a: T): { patch: Partial<T>; before: Partial<T> } | null {
  // Already shown as needing someone (a hook's question, or this notice): theirs to keep.
  if (a.status === 'waiting' || a.status === 'blocked') return null;
  return {
    patch: { status: 'blocked', action: PROMPT_WAITING_ACTION, carrying: undefined } as Partial<T>,
    before: { status: a.status, action: a.action, carrying: a.carrying } as Partial<T>
  };
}

/** What the answer changes: the status from before, only while the notice's own status still shows. */
export function statusOnPromptAnswered<T extends FloorStatus>(a: T, before: Partial<T> | undefined): Partial<T> | null {
  if (!before || a.status !== 'blocked' || a.action !== PROMPT_WAITING_ACTION) return null;
  return before;
}
