/**
 * A per-agent Claude account (pure, Electron free).
 *
 * An account is a config directory the app owns: `<userData>/claude-accounts/<id>`.
 * The Claude CLI keeps one login per `CLAUDE_CONFIG_DIR`, so an agent that runs
 * with that variable set to the account's directory is signed in as that account.
 * This separates identity and billing. It is not a security boundary: every agent
 * runs as the same OS user and can read the other directories.
 *
 * Which account an agent uses is `agentClaudeAccount` in the config (agent id to
 * account id). The id is checked here, at spawn, and never used as path text
 * otherwise. An invalid id refuses the spawn; it is never dropped silently.
 */
import { randomBytes } from 'node:crypto';
import { join, resolve, sep } from 'node:path';

/** True where the disk ignores case, so two spellings of a folder are one folder. */
const foldsCase = (platform: NodeJS.Platform): boolean => platform === 'win32' || platform === 'darwin';

export const CLAUDE_ACCOUNTS_DIR = 'claude-accounts';

/** Lowercase, so two ids never collide on a case-insensitive disk; short; no dots or separators. */
const ACCOUNT_ID_RE = /^[a-z0-9][a-z0-9-]{0,31}$/;
/** Device names Windows refuses as a folder name (with or without an extension). */
const WINDOWS_DEVICE_RE = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/;

export function isAccountId(v: unknown): v is string {
  return typeof v === 'string' && ACCOUNT_ID_RE.test(v) && !WINDOWS_DEVICE_RE.test(v);
}

/** The account's directory, or null for a bad id or an empty userData. Always inside `<userData>/claude-accounts`. */
export function claudeAccountDir(userData: string, id: unknown): string | null {
  if (!userData || !isAccountId(id)) return null;
  const root = join(userData, CLAUDE_ACCOUNTS_DIR);
  const dir = join(root, id);
  return resolve(dir).startsWith(resolve(root) + sep) ? dir : null;
}

/**
 * Variables that choose WHO the CLI is, other than its config dir: an API key or
 * token, a cloud provider switch, a gateway. Any of them set makes `claude auth
 * status` report logged in without reading the account's login (checked on 2.1.348
 * with a throwaway config dir). Set to the empty string the CLI treats each as unset.
 */
const IDENTITY_VARS: readonly string[] = [
  'AGENT_PROXY_AUTH_TOKEN',
  'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_AWS_API_KEY',
  'ANTHROPIC_FEDERATION_RULE_ID', 'ANTHROPIC_FOUNDRY_API_KEY', 'ANTHROPIC_FOUNDRY_AUTH_TOKEN',
  'ANTHROPIC_IDENTITY_TOKEN', 'ANTHROPIC_IDENTITY_TOKEN_FILE', 'ANTHROPIC_ORGANIZATION_ID', 'ANTHROPIC_WORKSPACE_ID',
  'ANTHROPIC_PROFILE', 'ANTHROPIC_CONFIG_DIR',
  // Where the subscription login is sent, and with which headers.
  'ANTHROPIC_BASE_URL', 'ANTHROPIC_CUSTOM_HEADERS',
  'AWS_BEARER_TOKEN_BEDROCK',
  'CLAUDE_CODE_OAUTH_TOKEN', 'CLAUDE_CODE_OAUTH_REFRESH_TOKEN',
  'CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR', 'CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR',
  // Defence in depth: none of these alone flips `auth status` (checked on 2.1.348), but each is a way to carry a session or a login in.
  'CLAUDE_CODE_CUSTOM_OAUTH_URL', 'CLAUDE_CODE_SESSION_ACCESS_TOKEN', 'CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR',
  'CLAUDE_CODE_HOST_AUTH_ENV_VAR', 'CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER',
  'CLAUDE_CODE_USE_BEDROCK', 'CLAUDE_CODE_USE_VERTEX', 'CLAUDE_CODE_USE_FOUNDRY', 'CLAUDE_CODE_USE_MANTLE',
  'CLAUDE_CODE_USE_ANTHROPIC_AWS', 'CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD', 'CLAUDE_CODE_USE_GATEWAY'
];

/** ANTHROPIC_ variables that are a choice of model or logging, not an identity. */
const ANTHROPIC_KEEP_RE = /^ANTHROPIC_(MODEL|SMALL_FAST_MODEL(_AWS_REGION)?|LOG|BETAS|CUSTOM_MODEL_OPTION(_[A-Z0-9_]+)?|DEFAULT_[A-Z0-9_]+_MODEL(_NAME|_DESCRIPTION)?)$/;

/**
 * What an account-bound Claude agent's environment gets on top of everything else:
 * its own `CLAUDE_CONFIG_DIR`, and an empty value for every identity variable. The
 * fixed list is always blanked; any other `ANTHROPIC_*` in `ambient` (the app's
 * and the agent's env) is blanked too, as ptyEnv.ts does for the CLAUDE_ prefix.
 * On Windows the environment ignores case, so an inherited spelling is blanked as
 * it is spelled, beside the canonical one. Pure and idempotent.
 */
export function claudeAccountEnv(
  dir: string,
  ambient: Readonly<Record<string, string | undefined>>,
  platform: NodeJS.Platform = process.platform
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of IDENTITY_VARS) out[k] = '';
  for (const k of Object.keys(ambient)) {
    const up = platform === 'win32' ? k.toUpperCase() : k;
    if (IDENTITY_VARS.includes(up) || (/^ANTHROPIC_/.test(up) && !ANTHROPIC_KEEP_RE.test(up))) out[k] = '';
  }
  // Every spelling the environment holds points at the account (Windows ignores case, so a second spelling would be a second, undefined, value).
  for (const k of Object.keys(ambient)) if ((platform === 'win32' ? k.toUpperCase() : k) === 'CLAUDE_CONFIG_DIR') out[k] = dir;
  out.CLAUDE_CONFIG_DIR = dir;
  return out;
}

/** What `claude auth status --json` says that names no person: never the email or the organisation. */
export interface IdentityStatus {
  loggedIn: boolean;
  authMethod: string;
  apiProvider: string;
  /** Where an API key comes from, when one is in use: a variable's name, `apiKeyHelper`, `/login managed key`. Names no person. */
  apiKeySource: string;
  configDirectory: string;
}

export function parseIdentityStatus(stdout: string | null): IdentityStatus | null {
  if (!stdout) return null;
  let j: unknown;
  try { j = JSON.parse(stdout); } catch { return null; }
  if (j === null || typeof j !== 'object' || Array.isArray(j)) return null;
  const o = j as Record<string, unknown>;
  if (typeof o.loggedIn !== 'boolean') return null;
  return {
    loggedIn: o.loggedIn,
    authMethod: typeof o.authMethod === 'string' ? o.authMethod : '',
    apiProvider: typeof o.apiProvider === 'string' ? o.apiProvider : '',
    apiKeySource: typeof o.apiKeySource === 'string' ? o.apiKeySource : '',
    configDirectory: typeof o.configDirectory === 'string' ? o.configDirectory : ''
  };
}

const NOT_A_LOGIN = new Set(['api_key', 'api_key_helper', 'third_party']);
/** The key a Console login stores in the account's own config dir: that is the account's login, not a leak. (Seen in the CLI; not confirmed against a real login.) */
const OWN_KEY_SOURCE = '/login managed key';

/** Same folder, whatever the spelling of its separators or, where the disk ignores case, its letters. */
function sameDir(a: string, b: string, platform: NodeJS.Platform): boolean {
  const norm = (p: string) => (foldsCase(platform) ? resolve(p).toLowerCase() : resolve(p));
  return norm(a) === norm(b);
}

/**
 * Why a logged-in agent is NOT running as the account's own login, or null. Only a
 * positive mismatch refuses: signed out (the account has no login yet), an
 * unreadable answer and a field the CLI did not print do not. `oauth_token` is not
 * refused: it is what a token variable reports, but the string a real claude.ai
 * login reports is not confirmed. The text is fixed wording: never a person, never
 * a value from the CLI.
 */
export function identityMismatch(s: IdentityStatus | null, dir: string, platform: NodeJS.Platform = process.platform): string | null {
  if (!s || !s.loggedIn) return null;
  if (s.configDirectory && !sameDir(s.configDirectory, dir, platform)) return 'the CLI is using a different config directory than the account\'s';
  if (s.apiKeySource !== OWN_KEY_SOURCE && (s.apiKeySource || NOT_A_LOGIN.has(s.authMethod))) return 'the CLI is signed in with an API key or a helper instead of the account\'s login';
  if (s.apiProvider && s.apiProvider !== 'firstParty') return 'the CLI is routed through another provider instead of the account\'s login';
  return null;
}

/** Config keys only the account setters write. A general config patch from the
 *  window never carries them: it would skip the setters' checks, and a whole
 *  config sent back from a stale copy would undo a binding. */
export const ACCOUNT_SETTER_KEYS = ['agentClaudeAccount', 'claudeAccounts'] as const;

/** `patch` without the keys only the account setters write. */
export function withoutAccountKeys<T extends object>(patch: T): T {
  if (!patch || typeof patch !== 'object') return patch;
  const out: Record<string, unknown> = { ...(patch as Record<string, unknown>) };
  for (const k of ACCOUNT_SETTER_KEYS) delete out[k];
  return out as T;
}

/** The account id in an agent's own row (never one inherited through the prototype), or null. */
export function accountIdFromRows(rows: Record<string, string> | undefined, agentId: string): string | null {
  if (!rows || !Object.hasOwn(rows, agentId)) return null;
  const id = rows[agentId];
  return isAccountId(id) ? id : null;
}

/* ─── the account registry and an agent's row (config.claudeAccounts, agentClaudeAccount) ─────
 * The registry names the accounts the person made (id to a label). The id is the
 * folder name and is the only thing used as path text. The label is free text for
 * people: it is cleaned here, never logged, and never sent to an agent. Every
 * function returns a new object and reads keys with Object.hasOwn, so an agent or
 * account called `constructor` or `__proto__` is a name like any other.
 */
export interface ClaudeAccountEntry { label: string }
export type ClaudeAccountRegistry = Record<string, ClaudeAccountEntry>;

export const ACCOUNT_LABEL_MAX = 64;
/** An agent id as the hive makes them (and the history reader accepts them). */
export const AGENT_ID_RE = /^[A-Za-z0-9_.-]{1,128}$/;
/** Control characters, zero width and direction marks: nothing a person types as a name, all of them a way to spoof one. */
const LABEL_INVISIBLE_RE = /[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g;

/** One line of at most 64 characters, or null when nothing is left. */
export function cleanAccountLabel(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const one = raw.replace(LABEL_INVISIBLE_RE, ' ').replace(/\s+/g, ' ').trim();
  const cut = Array.from(one).slice(0, ACCOUNT_LABEL_MAX).join('').trim();
  return cut || null;
}

const sameLabel = (a: string, b: string): boolean => a.toLowerCase() === b.toLowerCase();

/** The registry as stored: only entries with a valid id and a label that is clean. A damaged file never reaches a path. */
export function sanitizeAccountRegistry(raw: unknown): ClaudeAccountRegistry {
  const out: [string, ClaudeAccountEntry][] = [];
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const [id, v] of Object.entries(raw as Record<string, unknown>)) {
      const label = cleanAccountLabel((v as { label?: unknown } | null)?.label);
      if (isAccountId(id) && label) out.push([id, { label }]);
    }
  }
  return Object.fromEntries(out);
}

/** A new id: random, never made from the label. The id is the folder name and so is in every path an agent sees; a label is a person's own words (a client, a colleague) and stays out of it. Unique against `taken` (the registry and the folders on disk, lowercase). */
export function newAccountId(taken: ReadonlySet<string>, random: () => string = () => randomBytes(4).toString('hex')): string {
  for (let n = 0; n < 100; n++) {
    const id = `acct-${random()}`;
    if (isAccountId(id) && !taken.has(id)) return id;
  }
  throw new Error('no free account id');
}

export function withAccountAdded(reg: ClaudeAccountRegistry | undefined, id: string, label: unknown): ClaudeAccountRegistry {
  const clean = cleanAccountLabel(label);
  if (!clean) throw new Error('The account needs a name.');
  if (!isAccountId(id)) throw new Error('invalid account id');
  const cur = sanitizeAccountRegistry(reg);
  if (Object.hasOwn(cur, id)) throw new Error('That account already exists.');
  if (Object.values(cur).some((e) => sameLabel(e.label, clean))) throw new Error('Another account has that name.');
  return Object.fromEntries([...Object.entries(cur), [id, { label: clean }]]);
}

export function withAccountRenamed(reg: ClaudeAccountRegistry | undefined, id: unknown, label: unknown): ClaudeAccountRegistry {
  const clean = cleanAccountLabel(label);
  if (!clean) throw new Error('The account needs a name.');
  const cur = sanitizeAccountRegistry(reg);
  if (!isAccountId(id) || !Object.hasOwn(cur, id)) throw new Error('No such account.');
  if (Object.entries(cur).some(([k, e]) => k !== id && sameLabel(e.label, clean))) throw new Error('Another account has that name.');
  return Object.fromEntries(Object.entries(cur).map(([k, e]) => [k, k === id ? { label: clean } : e]));
}

export function withAccountRemoved(reg: ClaudeAccountRegistry | undefined, id: unknown): ClaudeAccountRegistry {
  const cur = sanitizeAccountRegistry(reg);
  if (!isAccountId(id) || !Object.hasOwn(cur, id)) throw new Error('No such account.');
  return Object.fromEntries(Object.entries(cur).filter(([k]) => k !== id));
}

/** The agents whose row names `id`. */
export function agentsUsingAccount(rows: Record<string, string> | undefined, id: string): string[] {
  return Object.entries(rows ?? {}).filter(([, v]) => v === id).map(([k]) => k);
}

/** `rows` with `agentId` bound to `id`, or with its row removed for null. */
export function withAgentAccount(rows: Record<string, string> | undefined, agentId: unknown, id: string | null): Record<string, string> {
  if (typeof agentId !== 'string' || !AGENT_ID_RE.test(agentId)) throw new Error('invalid agent id');
  if (id !== null && !isAccountId(id)) throw new Error('invalid account id');
  const rest = Object.entries(rows ?? {}).filter(([k]) => k !== agentId);
  return Object.fromEntries(id === null ? rest : [...rest, [agentId, id]]);
}

/** What the Accounts list shows for an account: signed in with its own login, signed out, signed in some other way (an exported key, another config directory), or not known. Never a name or an address. */
export type AccountSignIn = 'signed-in' | 'signed-out' | 'other' | 'unknown';
export interface AccountStatus { state: AccountSignIn; plan: string | null }

/** `claude auth status` asked with the account's own environment, read into what the list shows. */
export function accountSignIn(s: IdentityStatus | null, dir: string, plan: string | null, platform: NodeJS.Platform = process.platform): AccountStatus {
  if (!s) return { state: 'unknown', plan: null };
  if (!s.loggedIn) return { state: 'signed-out', plan: null };
  if (identityMismatch(s, dir, platform)) return { state: 'other', plan: null };
  return { state: 'signed-in', plan };
}

/** Why an existing agent cannot be given an account, or null. The orchestrator and the assistant run as the default account; only a Claude agent has one. */
export function accountRefusalFor(agent: { isGod?: boolean; isAssistant?: boolean } | null, isClaude: boolean, unbind = false, temp = false): string | null {
  // Taking an account off is always allowed, even for an agent the hive does not list (a start that did not finish
  // leaves its row behind, and an account cannot be removed while a row names it).
  if (unbind) return null;
  if (!agent) return 'No such agent.';
  if (temp) return 'A temporary agent runs on the account of the agent it was made for.';
  if (agent.isGod || agent.isAssistant) return 'The orchestrator and the assistant run as the default account.';
  if (!isClaude) return 'An account can be chosen for a Claude agent only.';
  return null;
}
