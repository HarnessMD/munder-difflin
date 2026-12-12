/**
 * Remembers hosts that drop a CSI u submit key (Claude's), so later sends there press a plain Return from the first
 * press instead of waiting for the retry. In memory only, per process and per host; a restart or a submitKeyFallback
 * change forgets it.
 */
import type { AgentProvider } from './agentProvider';
import { faultKind, NO_KEY_REPLACEMENTS, type ConsoleHostKind, type ConsoleInputProfile } from './consoleInput';
import { SUBMIT_KEY_NAMES, submitKeyName, type SubmitEncoding, type SubmitResult } from './providerAutomation';

/** A key with its own log name in SUBMIT_KEY_NAMES. A new submit key is learned from only once it has one. */
function namedSubmitKey(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(SUBMIT_KEY_NAMES, key);
}

/** What one send showed about the first key it pressed. */
export type SubmitKeyObservation =
  /** The first key left our text in the box past the first retry, and the retry key sent it. */
  | { kind: 'first-key-dropped'; key: string; retryKey: string }
  /** The first key sent it, on the first press. */
  | { kind: 'first-key-took'; key: string }
  /** A key this memory chose left the text stuck. */
  | { kind: 'learned-key-failed'; key: string };

/** One terminal's process. */
export interface SubmitKeyProcess { ptyId: string; pid: number }

/** What decides whether a key gets through, the same for every terminal on this console. */
export interface SubmitKeyHostPrint {
  provider: AgentProvider;
  /** The CLI's version, dotted. */
  providerVersion: string;
  hostKind: ConsoleHostKind;
  windowsBuild: number | null;
}

export interface LearnedSubmitKey {
  /** The key that was dropped, and the one that sent it. */
  key: string;
  replacement: string;
  learnedAt: number;
  /** A terminal's entry: the process it was learned in. Another pid under the same id is a restart. */
  pid?: number;
}

/**
 * Where learned keys live, by id. In memory for now. A process key lives only as long as its count (learnCount), so a
 * process store must start empty and serve one memory. The host store bounds itself.
 */
export interface SubmitKeyMemoryStore {
  get(id: string): LearnedSubmitKey | undefined;
  set(id: string, entry: LearnedSubmitKey): void;
  delete(id: string): void;
  clear(): void;
  ids(): string[];
}

export class InMemorySubmitKeyStore implements SubmitKeyMemoryStore {
  private entries = new Map<string, LearnedSubmitKey>();
  get(id: string): LearnedSubmitKey | undefined { return this.entries.get(id); }
  set(id: string, entry: LearnedSubmitKey): void { this.entries.set(id, entry); }
  delete(id: string): void { this.entries.delete(id); }
  clear(): void { this.entries.clear(); }
  ids(): string[] { return [...this.entries.keys()]; }
}

/** Times one process may learn a key again after it was forgotten; past it, that process keeps the policy's keys. */
export const SUBMIT_KEY_MEMORY_MAX_LEARNS = 2;
/** Separate sends that must show a host drops a key before its host hint is kept: one slow CLI is not a host. */
export const SUBMIT_KEY_MEMORY_HOST_PROOFS = 2;
/** Host hints kept; the oldest goes first. */
export const SUBMIT_KEY_MEMORY_MAX_HOSTS = 16;
/** Terminals whose counts are kept, each with its learned key; the first counted goes first, its key with it. Nothing
 *  tells the memory a terminal closed. */
export const SUBMIT_KEY_MEMORY_MAX_PROCESSES = 64;

/** Which layer a send's keys came from: null when nothing was learned. */
export type SubmitKeyLayer = 'process' | 'host';

export interface LearnedReplacements {
  /** Keys to replace from the first press, as SubmitKeyPolicy.replaceDropped. Empty: nothing learned. */
  replacements: ReadonlyMap<string, string>;
  layer: SubmitKeyLayer | null;
  /** Reading the memory threw: what kind of fault, never its message. */
  error?: string;
}

/** One change to the memory, for its `submit-key-memory` log line: key names only. */
export interface SubmitKeyMemoryChange {
  change: 'learned' | 'cleared' | 'conflict' | 'stopped' | 'failed';
  layer: SubmitKeyLayer | 'all';
  /** The key, by name. */
  from?: string;
  /** What it is pressed as now, by name. */
  to?: string;
  reason: string;
  error?: string;
}

/** Nothing learned: the policy's keys as they are. */
export const NOTHING_LEARNED: LearnedReplacements = { replacements: NO_KEY_REPLACEMENTS, layer: null };

/** A stored setting as a comparable string: any value, a damaged one included. */
function settingKey(value: unknown): string {
  try { return JSON.stringify(value) ?? 'unset'; } catch { return 'unreadable'; }
}

/**
 * Learned keys belong to the submitKeyFallback setting they were learned under. Returns a listener for each saved
 * value of it (config.ts onConfigWritten): a change, a reset to the default included, calls `forget`; a save that leaves
 * it as it was does not. A `forget` that throws goes to `failed`, by its kind: the keys are a cache, and the save
 * already happened, so they stay as learned until the next change or restart.
 */
export function forgetOnSubmitKeySettingChange(initial: unknown, forget: () => void, failed?: (error: string) => void): (value: unknown) => void {
  let seen = settingKey(initial);
  return (value) => {
    const now = settingKey(value);
    if (now === seen) return;
    seen = now;
    try { forget(); } catch (e) { failed?.(faultKind(e)); }
  };
}

/** The host print for a send, or null when any part of it is unknown: then the host layer is neither read nor written. */
export function submitKeyHostPrint(
  provider: AgentProvider,
  version: readonly number[] | null | undefined,
  profile: ConsoleInputProfile | null | undefined
): SubmitKeyHostPrint | null {
  if (!profile || !Array.isArray(version) || version.length === 0) return null;
  if (!version.every((part) => Number.isInteger(part) && part >= 0)) return null;
  return { provider, providerVersion: version.join('.'), hostKind: profile.hostKind, windowsBuild: profile.windowsBuild };
}

/** A host print as a store id: fixed field order, so equal prints are equal ids. */
export function submitKeyHostId(print: SubmitKeyHostPrint): string {
  return JSON.stringify([print.provider, print.providerVersion, print.hostKind, print.windowsBuild]);
}

/**
 * What a finished send says about its first key, or null when it says nothing:
 *  - with learned keys (`learned`): a stuck send with a press written (every press refused says nothing: the key never
 *    went out), or a send whose gate timed out and whose later press found our text still in the box (againOnText):
 *    that Return may have become a newline in it. A gate that saw the text read, or an unread screen, says nothing;
 *  - with a retry key: dropped when a retry key press found our text still in the box after the first key, and the
 *    retry key is what proved it; taken when the first press of the key proved it. A press only pass, an unconfirmed
 *    or held send: nothing.
 */
export function observeSubmitKey(encoding: SubmitEncoding, result: SubmitResult, learned: boolean): SubmitKeyObservation | null {
  if (learned) {
    if (encoding.replacedKey === undefined) return null;
    const stuck = result.outcome === 'stuck' && result.presses > 0;
    const pressedBlind = result.outcome === 'submitted' && result.presses > 1 && result.firstPressGate === 'timeout'
      && result.againOnText === true;
    return stuck || pressedBlind ? { kind: 'learned-key-failed', key: encoding.replacedKey } : null;
  }
  if (encoding.retryKey === undefined || result.outcome !== 'submitted') return null;
  // provedBy is a key's name: two keys without one both name as 'other', and which of them sent cannot be told.
  if (!namedSubmitKey(encoding.key) || !namedSubmitKey(encoding.retryKey)) return null;
  if (result.retryOnText === true && result.provedBy === submitKeyName(encoding.retryKey)) {
    return { kind: 'first-key-dropped', key: encoding.key, retryKey: encoding.retryKey };
  }
  if (result.presses === 1 && result.provedBy === submitKeyName(encoding.key)) return { kind: 'first-key-took', key: encoding.key };
  return null;
}

interface LearnCount {
  pid: number;
  count: number;
  stopped: boolean;
  /** This process's first key sent on its first press: a host hint is not true of it, so it keeps the policy's keys. */
  took: boolean;
}

export class SubmitKeyMemory {
  /** Per terminal, how often its current process learned a key, and whether it stopped learning. */
  private learns = new Map<string, LearnCount>();
  /** Per host print, sends that showed it drops a key, before there are enough for a hint. */
  private hostProofs = new Map<string, { key: string; replacement: string; count: number }>();

  constructor(
    private processes: SubmitKeyMemoryStore = new InMemorySubmitKeyStore(),
    private hosts: SubmitKeyMemoryStore = new InMemorySubmitKeyStore(),
    private now: () => number = Date.now
  ) {}

  /** The keys a send should replace from its first press, and which layer said so. Never throws. */
  replacementsFor(proc: SubmitKeyProcess | null, host: SubmitKeyHostPrint | null): LearnedReplacements {
    try {
      const count = proc ? this.countOf(proc) : undefined;
      if (count?.stopped) return NOTHING_LEARNED;
      const own = proc ? this.processes.get(proc.ptyId) : undefined;
      if (own && own.pid === proc?.pid) return { replacements: new Map([[own.key, own.replacement]]), layer: 'process' };
      const hint = host && !count?.took ? this.hosts.get(submitKeyHostId(host)) : undefined;
      if (hint) return { replacements: new Map([[hint.key, hint.replacement]]), layer: 'host' };
      return NOTHING_LEARNED;
    } catch (e) {
      return { ...NOTHING_LEARNED, error: faultKind(e) };
    }
  }

  /** Takes one send's observation; returns what changed, for the log. Never throws. */
  record(proc: SubmitKeyProcess | null, host: SubmitKeyHostPrint | null, observation: SubmitKeyObservation): SubmitKeyMemoryChange[] {
    try {
      switch (observation.kind) {
        case 'first-key-dropped': return this.learn(proc, host, observation.key, observation.retryKey);
        case 'first-key-took': return this.keyTook(proc, host, observation.key);
        case 'learned-key-failed': return this.forgetFailed(proc, host, observation.key);
      }
    } catch (e) {
      return [{ change: 'failed', layer: 'all', from: submitKeyName(observation.key), reason: observation.kind, error: faultKind(e) }];
    }
  }

  /** Forgets every learned key, both layers. The memory is emptied even when the store throws. Never throws. */
  clear(): { ok: true } | { ok: false; error: string } {
    this.learns.clear();
    this.hostProofs.clear();
    let error: string | null = null;
    for (const store of [this.processes, this.hosts]) {
      try { store.clear(); } catch (e) { error ??= faultKind(e); }
    }
    return error === null ? { ok: true } : { ok: false, error };
  }

  /** This process's count, if it has one. */
  private countOf(proc: SubmitKeyProcess): LearnCount | undefined {
    const known = this.learns.get(proc.ptyId);
    return known && known.pid === proc.pid ? known : undefined;
  }

  /**
   * This process's count, a fresh one when it has none: at most SUBMIT_KEY_MEMORY_MAX_PROCESSES, the oldest goes, and
   * its learned key with it. A key is only learned once its count exists, so no key outlives its count: one without
   * would learn again from zero, past SUBMIT_KEY_MEMORY_MAX_LEARNS. Room is made before the fresh count, key first:
   * a store that throws leaves the oldest whole, and the next fresh count tries again.
   */
  private learnCount(proc: SubmitKeyProcess): LearnCount {
    const known = this.countOf(proc);
    if (known) return known;
    if (!this.learns.has(proc.ptyId) && this.learns.size >= SUBMIT_KEY_MEMORY_MAX_PROCESSES) {
      const oldest = this.learns.keys().next();
      if (!oldest.done) {
        this.processes.delete(oldest.value);
        this.learns.delete(oldest.value);
      }
    }
    const fresh: LearnCount = { pid: proc.pid, count: 0, stopped: false, took: false };
    this.learns.delete(proc.ptyId);
    this.learns.set(proc.ptyId, fresh);
    return fresh;
  }

  private learn(proc: SubmitKeyProcess | null, host: SubmitKeyHostPrint | null, key: string, replacement: string): SubmitKeyMemoryChange[] {
    const changes: SubmitKeyMemoryChange[] = [];
    const named = { from: submitKeyName(key), to: submitKeyName(replacement) };
    const entry = { key, replacement, learnedAt: this.now() };
    if (proc) {
      const count = this.learnCount(proc);
      if (count.stopped) return changes;
      if (count.count >= SUBMIT_KEY_MEMORY_MAX_LEARNS) {
        count.stopped = true;
        return [{ change: 'stopped', layer: 'process', from: named.from, reason: 'max-learns' }];
      }
      const own = this.processes.get(proc.ptyId);
      if (!(own && own.pid === proc.pid && own.key === key && own.replacement === replacement)) {
        count.count += 1;
        this.processes.set(proc.ptyId, { ...entry, pid: proc.pid });
        changes.push({ change: 'learned', layer: 'process', ...named, reason: 'first-key-dropped' });
      }
    }
    if (host) {
      const id = submitKeyHostId(host);
      const hint = this.hosts.get(id);
      if (!(hint && hint.key === key && hint.replacement === replacement) && this.hostProved(id, key, replacement)) {
        this.hosts.set(id, entry);
        this.evictOldest(this.hosts, id, SUBMIT_KEY_MEMORY_MAX_HOSTS);
        changes.push({ change: 'learned', layer: 'host', ...named, reason: 'first-key-dropped' });
      }
    }
    return changes;
  }

  /** Counts one send that showed this host drops `key`; true once SUBMIT_KEY_MEMORY_HOST_PROOFS sends did. */
  private hostProved(id: string, key: string, replacement: string): boolean {
    const known = this.hostProofs.get(id);
    const count = known && known.key === key && known.replacement === replacement ? known.count + 1 : 1;
    this.hostProofs.delete(id);
    if (count >= SUBMIT_KEY_MEMORY_HOST_PROOFS) return true;
    const oldest = this.hostProofs.keys().next();
    if (this.hostProofs.size >= SUBMIT_KEY_MEMORY_MAX_HOSTS && !oldest.done) this.hostProofs.delete(oldest.value);
    this.hostProofs.set(id, { key, replacement, count });
    return false;
  }

  /**
   * A terminal took the key on its first press. That process keeps the policy's keys whatever the host hint says, and
   * a hint for its host is withdrawn: it is not true of every terminal here.
   */
  private keyTook(proc: SubmitKeyProcess | null, host: SubmitKeyHostPrint | null, key: string): SubmitKeyMemoryChange[] {
    if (proc) this.learnCount(proc).took = true;
    if (!host) return [];
    const id = submitKeyHostId(host);
    this.hostProofs.delete(id);
    const hint = this.hosts.get(id);
    if (!hint || hint.key !== key) return [];
    this.hosts.delete(id);
    return [{ change: 'conflict', layer: 'host', from: submitKeyName(key), reason: 'first-key-took' }];
  }

  private forgetFailed(proc: SubmitKeyProcess | null, host: SubmitKeyHostPrint | null, key: string): SubmitKeyMemoryChange[] {
    const changes: SubmitKeyMemoryChange[] = [];
    const from = submitKeyName(key);
    if (proc) {
      const own = this.processes.get(proc.ptyId);
      if (own && own.pid === proc.pid && own.key === key) {
        this.processes.delete(proc.ptyId);
        changes.push({ change: 'cleared', layer: 'process', from, reason: 'learned-key-failed' });
      }
    }
    if (host) {
      const id = submitKeyHostId(host);
      this.hostProofs.delete(id);
      const hint = this.hosts.get(id);
      if (hint && hint.key === key) {
        this.hosts.delete(id);
        changes.push({ change: 'cleared', layer: 'host', from, reason: 'learned-key-failed' });
      }
    }
    return changes;
  }

  /** Keeps at most `max` entries in a store, the one just set (`keep`) among them; the oldest learned go first. */
  private evictOldest(store: SubmitKeyMemoryStore, keep: string, max: number): void {
    const ids = store.ids();
    if (ids.length <= max) return;
    const byAge = ids
      .filter((id) => id !== keep)
      .map((id) => ({ id, at: store.get(id)?.learnedAt ?? -Infinity }))
      .sort((a, b) => a.at - b.at);
    for (const { id } of byAge.slice(0, ids.length - max)) store.delete(id);
  }
}
