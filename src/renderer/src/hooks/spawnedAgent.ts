/**
 * THE CARD FOR AN AGENT MAIN STARTED (`hive:agentSpawned` for an id that is
 * not on the floor). Main sends a SpawnedCard (shared/spawnedCard.ts) for a
 * voice hire, a temp, an unarchive, and a start it makes itself (a wake on
 * mail, `agentDemand`); useHive.ts adds the card this returns.
 *
 * Pure: the cast is passed in because castRoster.ts loads pixi.js, which
 * node:test cannot.
 */
import type { Agent } from '@/store/store';
import type { SpawnedCard } from '../../../shared/spawnedCard';
import type { OfficeCharacterName } from '@/scene/office/castRoster';

/** Accent palette for MAIN-spawned (voice-hired) agents — picked deterministically
 *  from the agent id so the same agent always gets the same colour. Mirrors the
 *  AddAgentModal palette. */
export const SPAWN_ACCENTS = ['coral', 'mint', 'sky', 'lemon', 'lilac', 'peach'] as const;

/** The part of a cast member the card needs. */
export interface CastName { name: OfficeCharacterName; displayName: string }

/** What `hive:agentSpawned` carries, as the preload types it. */
export type SpawnedRecord = Pick<SpawnedCard, 'id' | 'ptyId' | 'cwd' | 'command' | 'model' | 'role' | 'worktreePath' | 'character' | 'accent'> & {
  name?: string;
  provider?: string;
};

export function agentFromSpawned(
  rec: SpawnedRecord,
  cast: readonly CastName[],
  defaultCharacter: OfficeCharacterName,
  godId: string,
  now: number = Date.now()
): Agent {
  // An explicit character wins; otherwise infer it from the name, which is
  // what makes "spawn one called Meredith" land on the Meredith avatar with
  // nothing else asked for. The explicit field covers what inference cannot
  // express: an agent named something else that should still look like a
  // particular character. Unknown values fall through to the inference rather
  // than breaking the card.
  const castMember = (q?: string) =>
    q ? cast.find((m) => m.name === q || m.displayName.toLowerCase() === q)?.name : undefined;
  const character =
    castMember(rec.character?.trim().toLowerCase()) ??
    castMember((rec.name || rec.id).toLowerCase()) ??
    defaultCharacter;
  // Accent is otherwise hashed from the worker id, which is stable but not
  // choosable. An unrecognised accent keeps the hash.
  const askedAccent = SPAWN_ACCENTS.find((a) => a === rec.accent?.trim().toLowerCase());
  let h = 0;
  for (const ch of rec.id) h = (h + ch.charCodeAt(0)) % SPAWN_ACCENTS.length;
  const project = (rec.cwd || '').split(/[\\/]/).filter(Boolean).pop() || 'hive';
  return {
    id: rec.id,
    name: rec.name || rec.id,
    character,
    accent: askedAccent ?? SPAWN_ACCENTS[h],
    description: rec.role || 'a fresh harness',
    project,
    tmuxTarget: '',
    cwd: rec.cwd,
    status: 'idle',
    action: 'starting up',
    progress: 0,
    currentStation: 'desk',
    ptyId: rec.ptyId ?? rec.id,
    command: rec.command,
    // The model main actually started the worker on (0.5.3 bug 7). Without it
    // the row reads "CLI default" for a worker running a named model.
    model: rec.model,
    provider: rec.provider as Agent['provider'],
    // Main starts the orchestrator too (a wake on mail), and a SpawnedCard has
    // no isGod: its id is what says so (#994).
    isGod: rec.id === godId,
    recentTextTs: now
  };
}

/** The patch for an orchestrator card that does not say so (one built before
 *  #994 was fixed and restored from roster.json), or null. */
export function godFlagPatch(card: Pick<Agent, 'id' | 'isGod'> | undefined, godId: string): { isGod: true } | null {
  return card && card.id === godId && card.isGod !== true ? { isGod: true } : null;
}
