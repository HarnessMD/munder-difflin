/**
 * Whether each Claude account is signed in, for the Accounts list and the Add Agent
 * picker. One `claude auth status` per account, with the account's own environment
 * (identity variables blanked, run inside the account's folder, never a project),
 * kept for a minute and asked once at a time. Only a state and a plan name leave
 * here: the status text also holds an address and an organisation, which are not read.
 */
import { accountSignIn, parseIdentityStatus, type AccountStatus } from '../shared/claudeAccounts';
import { parseClaudeAccount } from '../shared/usageLimits';

export const ACCOUNT_STATUS_TTL_MS = 60_000;
/** An answer that is not known is asked again sooner: a login was probably just done. */
const UNKNOWN_TTL_MS = 5_000;

export interface AccountStatusDeps {
  /** The text `claude auth status --json` printed for this account, or null (not installed, no answer). */
  ask(id: string): Promise<string | null>;
  /** The account's folder, or null for an id that is not one. */
  dir(id: string): string | null;
  now?(): number;
}

export function createAccountStatus(deps: AccountStatusDeps) {
  const kept = new Map<string, { at: number; value: AccountStatus }>();
  const asking = new Map<string, Promise<AccountStatus>>();
  /** Bumped by forget: an answer that was in flight when an account was removed must not come back as that name's state. */
  const generation = new Map<string, number>();
  const now = (): number => deps.now?.() ?? Date.now();

  async function ask(id: string, dir: string): Promise<AccountStatus> {
    const gen = generation.get(id) ?? 0;
    let value: AccountStatus;
    try {
      const text = await deps.ask(id);
      value = accountSignIn(parseIdentityStatus(text), dir, text ? parseClaudeAccount(text)?.plan ?? null : null);
    } catch {
      value = { state: 'unknown', plan: null };
    }
    if ((generation.get(id) ?? 0) === gen) kept.set(id, { at: now(), value });
    return value;
  }

  return {
    /** The account's state; `fresh` asks again even if a minute has not passed (after a sign in). */
    read(id: string, fresh = false): Promise<AccountStatus> {
      const dir = deps.dir(id);
      if (!dir) return Promise.resolve({ state: 'unknown', plan: null });
      const hit = kept.get(id);
      if (!fresh && hit && now() - hit.at < (hit.value.state === 'unknown' ? UNKNOWN_TTL_MS : ACCOUNT_STATUS_TTL_MS)) return Promise.resolve(hit.value);
      const open = asking.get(id);
      if (open) return open;
      const p: Promise<AccountStatus> = ask(id, dir).finally(() => { if (asking.get(id) === p) asking.delete(id); });
      asking.set(id, p);
      return p;
    },
    forget(id: string): void { generation.set(id, (generation.get(id) ?? 0) + 1); kept.delete(id); asking.delete(id); }
  };
}
