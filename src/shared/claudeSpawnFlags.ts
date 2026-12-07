/**
 * Claude Code Remote Control session naming.
 *
 * Newer Claude builds accept `--remote-control-session-name-prefix`. Older
 * ones (seen with 2.1.83) reject it as an unknown option and the agent exits
 * before the first prompt. Naming still works by typing `/remote-control
 * <name>` at an idle prompt (see remoteControlCommandForProvider).
 *
 * Only add the flag when the installed CLI's help lists it. Unknown help
 * (null/empty) means do not risk the spawn.
 */

const FLAG = '--remote-control-session-name-prefix';

/** True when `claude --help` (or similar) advertises the session-name flag. */
export function claudeHelpListsRemoteControlSessionPrefix(helpText: string | null | undefined): boolean {
  if (typeof helpText !== 'string' || !helpText.trim()) return false;
  return helpText.includes(FLAG);
}

/** Slug the agent display name into one CLI-safe token. */
export function slugRemoteControlSessionLabel(nameOrId: string): string {
  return nameOrId.trim().replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');
}

/**
 * Return argv with the Remote Control session prefix added or stripped.
 * Never invents the flag when help does not list it.
 */
export function withClaudeRemoteControlSessionPrefix(
  args: readonly string[],
  nameOrId: string,
  helpText: string | null | undefined
): string[] {
  const out = [...args];
  const at = out.indexOf(FLAG);
  const supported = claudeHelpListsRemoteControlSessionPrefix(helpText);
  if (!supported) {
    if (at >= 0) out.splice(at, at + 1 < out.length && !out[at + 1].startsWith('-') ? 2 : 1);
    return out;
  }
  if (at >= 0) return out;
  const label = slugRemoteControlSessionLabel(nameOrId);
  if (label) out.push(FLAG, label);
  return out;
}
