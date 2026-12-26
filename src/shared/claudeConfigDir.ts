/**
 * Where Claude Code keeps its own files for one agent: `CLAUDE_CONFIG_DIR` when
 * it is set and not empty, else `~/.claude`. The CLI reads that variable, so
 * everything the app reads or writes on the CLI's behalf (permission pre-accept,
 * transcripts) has to resolve the directory the same way.
 *
 * The value is used exactly as the CLI uses it: not trimmed, and `~` is not
 * expanded (the CLI creates a directory literally named `~`). A relative value is
 * unsupported: the CLI resolves it against the agent's cwd, but here it would
 * resolve against the app's. Check `claudeConfigDirUsable` before writing.
 *
 * `env` is the environment the agent will actually run with: pass the agent's own
 * where there is one. The default is the app's.
 */
import { homedir } from 'node:os';
import { isAbsolute, join } from 'node:path';

export function claudeConfigDir(env: NodeJS.ProcessEnv = process.env, home: string = homedir()): string {
  const cfg = env.CLAUDE_CONFIG_DIR;
  return cfg ? cfg : join(home, '.claude');
}

/** False for a relative CLAUDE_CONFIG_DIR (an unexpanded `~/x` included): a write
 *  there would land in the app's own cwd, where the CLI never looks. */
export function claudeConfigDirUsable(env: NodeJS.ProcessEnv = process.env): boolean {
  return !env.CLAUDE_CONFIG_DIR || isAbsolute(env.CLAUDE_CONFIG_DIR);
}

/**
 * Claude's global state file (`projects[cwd].hasTrustDialogAccepted` and the like).
 * With CLAUDE_CONFIG_DIR set the CLI keeps it inside that directory; without it,
 * it sits next to the directory, in HOME.
 */
export function claudeJsonPath(env: NodeJS.ProcessEnv = process.env, home: string = homedir()): string {
  return env.CLAUDE_CONFIG_DIR ? join(claudeConfigDir(env, home), '.claude.json') : join(home, '.claude.json');
}
