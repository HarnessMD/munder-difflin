/**
 * Which Claude account a running or known agent uses, for the readers that look
 * at the CLI's own files (history, the cost fallback, limits). The account is
 * the agent's row in `agentClaudeAccount`; a clone runs on its source's row, so
 * the spawn records what it really used and a reader asks that first.
 */
import { readConfig } from '../main/config';
import { basename } from 'node:path';
import { accountIdFromRows, claudeAccountDir, isAccountId } from '../shared/claudeAccounts';
import { officePaths } from './paths';

/** agent id to the account folder its CLI was started with, set at spawn. */
const live = new Map<string, string | null>();

/** What a start ran with. Null is kept too: it says "the default account, ask nothing more" for the many agents with no account. */
export function noteBoundAccount(agentId: string, accountDir: string | null): void {
  live.set(agentId, accountDir);
}

/** The account folder an agent uses, or null for the default account. */
export function accountDirForAgent(agentId: string | undefined): string | null {
  if (!agentId) return null;
  // An agent that has started in this run: what it started with (a later change of its row applies at its next start).
  if (live.has(agentId)) return live.get(agentId) ?? null;
  // A reader that runs before the host set the config folder (a test, a floor starting) has no row to read: the default account.
  try {
    const id = accountIdFromRows(readConfig().agentClaudeAccount, agentId);
    return id ? claudeAccountDir(officePaths().userData(), id) : null;
  } catch { return null; }
}

/** The account folder the agent's NEXT start will use (its row), whatever it runs on now: for a check before a restart. */
export function claudeEnvForNextStart(agentId: string | undefined, base: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  if (!agentId) return base;
  try {
    const id = accountIdFromRows(readConfig().agentClaudeAccount, agentId);
    const dir = id ? claudeAccountDir(officePaths().userData(), id) : null;
    return dir ? { ...base, CLAUDE_CONFIG_DIR: dir } : base;
  } catch { return base; }
}

/** The account id an agent runs as (the folder's name), or null for the default account. */
export function accountIdForAgent(agentId: string | undefined): string | null {
  const dir = accountDirForAgent(agentId);
  if (!dir) return null;
  const id = basename(dir);
  return isAccountId(id) ? id : null;
}

/** `base` with the agent's account folder as CLAUDE_CONFIG_DIR, for a reader of the CLI's files. */
export function claudeEnvForAgent(agentId: string | undefined, base: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  const dir = accountDirForAgent(agentId);
  return dir ? { ...base, CLAUDE_CONFIG_DIR: dir } : base;
}
