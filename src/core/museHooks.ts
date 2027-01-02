import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve, win32 } from 'node:path';

/** The Muse events the app listens to. PermissionRequest is sent on as a Notification (MUSE_HOOK_SHIM). */
export const MUSE_HOOK_EVENTS = [
  'SessionStart', 'UserPromptSubmit', 'PreToolUse', 'PostToolUse', 'PostToolUseFailure',
  'PermissionRequest', 'Notification', 'PreCompact', 'PostCompact', 'Stop', 'StopFailure'
] as const;

const HOOKS_SETTING = 'managed_hooks_path';
const CONFIG_FLAGS = ['-c', '--config'];

/** Whether the arguments set the hooks file: `-c x=`, `-cx=`, `--config x=` or `--config=x=`. */
function setsHooks(args: readonly string[]): boolean {
  return args.some((arg, i) => {
    const value = CONFIG_FLAGS.includes(args[i - 1]) ? arg : /^(?:-c|--config=)(.+)/.exec(arg)?.[1];
    return value?.split('=')[0].trim() === HOOKS_SETTING;
  });
}

/** Muse reads HOME first, even on Windows. */
export function homeOf(env: Record<string, string | undefined>): string {
  return env.HOME || env.USERPROFILE || homedir();
}

/** How the agent's CLI is started. */
export interface CliStart {
  /** The program alone; its arguments are in `args`. */
  command: string;
  args: readonly string[];
  cwd: string;
  /** The environment the CLI will run with. */
  env: Record<string, string | undefined>;
  /** Windows: the command is a script, so its arguments pass through cmd.exe. */
  throughCmd: () => boolean;
}

/** A program's name without its folder or its Windows extension. */
export function programName(command: string): string {
  return win32.basename(command.trim()).replace(/\.(exe|com|cmd|bat)$/i, '').toLowerCase();
}

/** Why this agent cannot take the app's hooks file, or null. Muse reads one managed file, so a person's own is kept. */
export function museHooksConflict(cli: CliStart): string | null {
  if (programName(cli.command) !== 'muse') return `${cli.command} starts Muse through another command`;
  if (setsHooks(cli.args)) return `its command already sets ${HOOKS_SETTING}`;
  if (cli.args.includes('--')) return 'its command already ends with a prompt';
  const file = resolve(cli.cwd, cli.env.XDG_CONFIG_HOME || join(homeOf(cli.env), '.config'), 'muse', 'settings.json');
  let text: string;
  try {
    text = readFileSync(file, 'utf8');
  } catch (e) {
    const { code } = e as NodeJS.ErrnoException;
    return code === 'ENOENT' ? null : `${file} could not be read (${code ?? String(e)})`;
  }
  let settings: unknown;
  try {
    settings = JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch {
    return `${file} is not valid JSON`;
  }
  const managed = settings && typeof settings === 'object' ? (settings as Record<string, unknown>)[HOOKS_SETTING] : undefined;
  return managed ? `${file} already sets ${HOOKS_SETTING}` : null;
}

/** The `-c` value naming the hooks file: a JSON string with only plain characters, so no shell on the way changes it. */
export function museHooksSetting(file: string, throughCmd: boolean, platform: NodeJS.Platform = process.platform): string {
  const path = platform === 'win32' ? file.replace(/\\/g, '/') : file;
  const plain = path.replace(/[^A-Za-z0-9/:._-]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
  // muse.cmd hands its arguments to PowerShell, which takes one more level of escaping off the quotes.
  const quote = throughCmd ? '\\\\"' : '"';
  return `${HOOKS_SETTING}=${quote}${plain}${quote}`;
}

/** A path as a hook command. Muse runs it with cmd.exe on Windows, where a quoted path does not run. */
export function museHookCommand(path: string, platform: NodeJS.Platform = process.platform): string {
  if (platform !== 'win32') return `'${path.replace(/'/g, `'\\''`)}'`;
  return path.replace(/[\s&()^,;=!'`]/g, '^$&');
}
