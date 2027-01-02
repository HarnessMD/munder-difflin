
/** Why mail cannot wake an agent. */
export type DemandBlock =
  | 'unknown' | 'archived' | 'stopped' | 'restore-hold' | 'on-hold' | 'temp' | 'roster-unreadable' | 'never-started' | 'off-floor';

/** The registry keeps historical identities. Only the current floor may wake
 * automatically; an old folder or unread inbox is not a hire or a reopen.
 * Returns why this agent may not wake, or null when it may. */
export function localDemandBlock(
  id: string,
  agent: { archived?: boolean; stopped?: boolean; restoreHold?: string; onHold?: boolean; role?: string; isGod?: boolean; isAssistant?: boolean } | undefined,
  roster: { agents: unknown[]; restorable: unknown[] } | null,
  godId: string | null
): DemandBlock | null {
  if (!agent) return 'unknown';
  if (agent.archived) return 'archived';
  // Before `stopped`: the stop that sets a hold also sets that flag, and the hold says more.
  if (agent.restoreHold) return 'restore-hold';
  if (agent.stopped) return 'stopped';
  if (agent.onHold) return 'on-hold';
  if (agent.role === 'temp') return 'temp';
  if (id === godId || agent.isGod || agent.isAssistant) return null;
  if (!roster) return 'roster-unreadable';
  let neverStarted = false;
  for (const row of [...roster.agents, ...roster.restorable]) {
    if (!row || typeof row !== 'object') continue;
    const card = row as { id?: unknown; archived?: boolean; neverStarted?: boolean; retiredOn?: string };
    if (card.id !== id || card.archived || card.retiredOn) continue;
    if (!card.neverStarted) return null;
    neverStarted = true;
  }
  return neverStarted ? 'never-started' : 'off-floor';
}

export function localDemandAllowed(...args: Parameters<typeof localDemandBlock>): boolean {
  return localDemandBlock(...args) === null;
}
