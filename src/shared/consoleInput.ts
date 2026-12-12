/**
 * Which submit keys a console host delivers to the agent CLI.
 *
 * The inbox conhost before Windows build 20348 predates microsoft/terminal#4856 and drops CSI sequences it does not
 * know, including Claude's submit key `ESC[13u`. Hosts are described by the rules below; a host no rule matches
 * delivers every key. Pure: main passes in the platform, os.release() and the settings.
 *
 * A host known to drop the key presses a plain Return from the first press. Every other Windows host presses the key
 * first as always and a plain Return on every later press: Windows 11 consoles that no rule covers were seen dropping
 * it too (HarnessMD/munder-difflin#980), so no build number can tell them apart.
 */
import { CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY, submitKeyName } from './providerAutomation';

export type ConsoleHostKind = 'inbox-conhost' | 'bundled-openconsole' | 'unix-pty';
export type KeyDelivery = 'delivered' | 'dropped' | 'unknown';

export type ConsoleProfileBasis =
  /** A row of the rules matched. */
  | 'rule'
  /** None matched: delivered, as always. */
  | 'no-rule'
  /** os.release() gave a string with no build in it: unknown, typed as always. */
  | 'build-unreadable'
  /** Reading os.release() threw: unknown, typed as always. */
  | 'detect-failed';

export interface ConsoleInputProfile {
  hostKind: ConsoleHostKind;
  /** The Windows build, or null off Windows or when it could not be read. */
  windowsBuild: number | null;
  /** What this host does with a CSI u key (`ESC[13u`). */
  csiUDelivery: KeyDelivery;
  /** Why the profile is what it is, for the log line (never the raw environment). */
  basis: ConsoleProfileBasis;
}

export interface ConsoleInputRule {
  hostKind: ConsoleHostKind;
  /** Matches builds below this one (exclusive). */
  belowWindowsBuild: number;
  csiUDelivery: KeyDelivery;
  /** Where the rule comes from, kept with it so it can be checked again. */
  reference: string;
}

/** The first Windows build whose inbox conhost passes unknown CSI input through. */
export const CSI_PASSTHROUGH_WINDOWS_BUILD = 20348;

export const CONSOLE_INPUT_RULES: readonly ConsoleInputRule[] = Object.freeze([
  { hostKind: 'inbox-conhost', belowWindowsBuild: CSI_PASSTHROUGH_WINDOWS_BUILD, csiUDelivery: 'dropped', reference: 'microsoft/terminal#4856' }
]);

export interface ConsoleHostFacts {
  /** process.platform. */
  platform: string;
  /** os.release(), or null when reading it threw. */
  osRelease: string | null;
  /** The pty spawns with node-pty's bundled conpty.dll (pty.ts PTY_USE_CONPTY_DLL). */
  usesBundledConpty: boolean;
}

const WINDOWS_RELEASE = /^\d+\.\d+\.(\d+)/;

/** The Windows build in an os.release() string ('10.0.19045' is 19045), or null for anything else. Never throws. */
export function windowsBuildOf(osRelease: string | null | undefined): number | null {
  if (typeof osRelease !== 'string') return null;
  const buildMatch = WINDOWS_RELEASE.exec(osRelease.trim());
  if (!buildMatch) return null;
  const build = Number(buildMatch[1]);
  return Number.isSafeInteger(build) && build > 0 ? build : null;
}

function hostKindOf(facts: ConsoleHostFacts): ConsoleHostKind {
  if (facts.platform !== 'win32') return 'unix-pty';
  return facts.usesBundledConpty ? 'bundled-openconsole' : 'inbox-conhost';
}

/** What this host does with the submit keys, by the first rule that matches it. */
export function consoleInputProfileFor(facts: ConsoleHostFacts, rules: readonly ConsoleInputRule[] = CONSOLE_INPUT_RULES): ConsoleInputProfile {
  const hostKind = hostKindOf(facts);
  if (hostKind === 'unix-pty') return { hostKind, windowsBuild: null, csiUDelivery: 'delivered', basis: 'no-rule' };
  const windowsBuild = windowsBuildOf(facts.osRelease);
  const ruled = rules.some((rule) => rule.hostKind === hostKind);
  if (windowsBuild === null) {
    // Without a build, a host some rule covers is unknown; any other host delivers every key.
    if (!ruled) return { hostKind, windowsBuild, csiUDelivery: 'delivered', basis: 'no-rule' };
    return { hostKind, windowsBuild, csiUDelivery: 'unknown', basis: facts.osRelease === null ? 'detect-failed' : 'build-unreadable' };
  }
  const matched = rules.find((rule) => rule.hostKind === hostKind && windowsBuild < rule.belowWindowsBuild);
  return matched
    ? { hostKind, windowsBuild, csiUDelivery: matched.csiUDelivery, basis: 'rule' }
    : { hostKind, windowsBuild, csiUDelivery: 'delivered', basis: 'no-rule' };
}

/**
 * The submit key fallback setting:
 *  - 'auto' (default): replace a key this host is known to drop; on any other Windows host, press it first and a plain
 *    Return on every later press;
 *  - 'on': replace on every host;
 *  - 'off': never replace, never retry with another key.
 * The env var wins over config.json.
 */
export type SubmitKeyFallbackMode = 'auto' | 'on' | 'off';
export const SUBMIT_KEY_FALLBACK_MODES: readonly SubmitKeyFallbackMode[] = ['auto', 'on', 'off'];
export const DEFAULT_SUBMIT_KEY_FALLBACK_MODE: SubmitKeyFallbackMode = 'auto';
export const SUBMIT_KEY_FALLBACK_ENV = 'MD_SUBMIT_KEY_FALLBACK';

/** The mode from a stored value, or null when it is not one. */
export function parseSubmitKeyFallbackMode(value: unknown): SubmitKeyFallbackMode | null {
  return typeof value === 'string' && (SUBMIT_KEY_FALLBACK_MODES as readonly string[]).includes(value) ? (value as SubmitKeyFallbackMode) : null;
}

/** The mode from an env var: trimmed and lower-cased first. */
function parseSubmitKeyFallbackEnv(envValue: string): SubmitKeyFallbackMode | null {
  return parseSubmitKeyFallbackMode(envValue.trim().toLowerCase());
}

export type SubmitKeyFallbackSource = 'env' | 'config' | 'default';

export interface SubmitKeyPolicy {
  /** Keys this host drops, each with the key to press in its place. Empty: every key as always. */
  replaceDropped: ReadonlyMap<string, string>;
  /** Keys this host may drop: the first press as always, every later press with the mapped key. Empty: none. */
  retryWith: ReadonlyMap<string, string>;
  /** Sends here may learn that the host drops a retried key, and replace it from the first press after that
   *  (submitKeyMemory.ts). Only where `retryWith` applies; the log line's `retries` already says where that is. */
  learn: boolean;
  mode: SubmitKeyFallbackMode;
  modeSource: SubmitKeyFallbackSource;
  /** A set value that is not a mode: ignored, and logged by its type only. */
  invalidSetting?: { source: 'env' | 'config'; valueType: string };
  /** config.json could not be read, so the setting counts as unset: the fault's kind. */
  configError?: string;
  profile: ConsoleInputProfile;
}

/** What kind of fault, never its message: a message can quote a file or a path. */
export function faultKind(error: unknown): string {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : error instanceof Error ? error.name : 'error';
}

/** No key is replaced. */
export const NO_KEY_REPLACEMENTS: ReadonlyMap<string, string> = new Map<string, string>();

/** The keys each delivery replaces, and with what. */
const DROPPED_KEY_REPLACEMENTS: ReadonlyMap<string, string> = new Map([[CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY]]);

/** The keys retried with a plain Return: for now, the keys some host is known to drop. */
const RETRY_KEY_REPLACEMENTS: ReadonlyMap<string, string> = DROPPED_KEY_REPLACEMENTS;

function valueTypeOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

/**
 * Which keys to replace or retry with another key on this host, and why, from its profile and the setting. `configError`
 * is for the log line only. Never throws.
 */
export function submitKeyPolicyFor(profile: ConsoleInputProfile, envValue: string | undefined, configValue: unknown, configError?: string): SubmitKeyPolicy {
  let invalidSetting: SubmitKeyPolicy['invalidSetting'];
  let mode: SubmitKeyFallbackMode = DEFAULT_SUBMIT_KEY_FALLBACK_MODE;
  let modeSource: SubmitKeyFallbackSource = 'default';
  const fromEnv = typeof envValue === 'string' && envValue.trim() !== '' ? parseSubmitKeyFallbackEnv(envValue) : null;
  const fromConfig = parseSubmitKeyFallbackMode(configValue);
  if (fromEnv) { mode = fromEnv; modeSource = 'env'; }
  else if (fromConfig) { mode = fromConfig; modeSource = 'config'; }
  // Report the first unusable value by its type, never its text.
  if (typeof envValue === 'string' && envValue.trim() !== '' && !fromEnv) invalidSetting = { source: 'env', valueType: valueTypeOf(envValue) };
  else if (configValue !== undefined && !fromConfig) invalidSetting = { source: 'config', valueType: valueTypeOf(configValue) };
  const replace = mode === 'on' || (mode === 'auto' && profile.csiUDelivery === 'dropped');
  const retry = !replace && mode === 'auto' && profile.hostKind !== 'unix-pty';
  return {
    replaceDropped: replace ? DROPPED_KEY_REPLACEMENTS : NO_KEY_REPLACEMENTS,
    retryWith: retry ? RETRY_KEY_REPLACEMENTS : NO_KEY_REPLACEMENTS,
    learn: retry,
    mode,
    modeSource,
    ...(invalidSetting ? { invalidSetting } : {}),
    ...(configError ? { configError } : {}),
    profile
  };
}

/** The policy as one log line: key names only, never raw bytes or a setting's text. */
export function submitKeyPolicyLogEntry(policy: SubmitKeyPolicy): Record<string, unknown> {
  return {
    kind: 'submit-key-policy',
    mode: policy.mode,
    modeSource: policy.modeSource,
    hostKind: policy.profile.hostKind,
    windowsBuild: policy.profile.windowsBuild,
    csiUDelivery: policy.profile.csiUDelivery,
    basis: policy.profile.basis,
    replaces: [...policy.replaceDropped].map(([dropped, pressed]) => `${submitKeyName(dropped)}→${submitKeyName(pressed)}`),
    // Only where a key is retried with another, so a line without retries reads as it did before them.
    ...(policy.retryWith.size > 0 ? { retries: [...policy.retryWith].map(([first, retry]) => `${submitKeyName(first)}→${submitKeyName(retry)}`) } : {}),
    ...(policy.invalidSetting ? { invalidSetting: policy.invalidSetting } : {}),
    ...(policy.configError ? { configError: policy.configError } : {})
  };
}
