import { mkdirSync, writeFileSync } from 'node:fs';
import { join, posix, win32 } from 'node:path';

/** Stable context, independent of a conversation's transcript and session id. */
export function agentIdentity(meta: { id: string; name: string }, dir: string, root: string): string {
  return [
    '<hive_identity>',
    `You are ${JSON.stringify(meta.name)} (${meta.id}), an agent in this collaborating hive. A clear starts a new conversation, not a new identity.`,
    `Your private workspace is ${dir}. The shared hive is ${root}. The orchestrator is god.`,
    `At the start of a session and after a clear, read ${join(root, 'PROTOCOL.md')}, ${join(dir, 'identity.md')}, ${join(dir, 'handoff.md')}, and only the Rules section of ${join(dir, 'memory.md')}. Search other memory as needed; do not read the whole file.`,
    `Follow the hive protocol for messages and work. Incoming messages arrive in the wake; open an inbox file only when a path is given. Write outgoing messages only in ${join(dir, 'outbox')}.`,
    'Recover the current work from the handoff and the latest request; do not invent an assignment. A repeated identity reminder is not a new task.',
    '</hive_identity>'
  ].join('\n');
}

export const HIVE_IDENTITY_FILE = 'hive-identity.md';

export const HIVE_BRIEF_FILE = 'hive-brief.md';
const MAX_ARGV_PATH_CHARS = 1_024;
const CONTROL_CHARS_RE = /[\u0000-\u001f\u007f]/;

/** Whether a path reaches a CLI unchanged: cmd.exe expands `%NAME%` and `!NAME!`, even in quotes. */
export function pathFitsArgv(path: string, platform: NodeJS.Platform = process.platform): boolean {
  if (!path || path.length > MAX_ARGV_PATH_CHARS || CONTROL_CHARS_RE.test(path)) return false;
  if (platform === 'win32') return win32.isAbsolute(path) && !/[%!]/.test(path);
  return posix.isAbsolute(path);
}

const BRIEF_POINTER = 'Before anything else, read this file in full and follow it: ';

/** The arguments without the brief pointer the app put at their end. */
export function withoutBriefPointer(args: readonly string[], promptFlag: string | undefined): string[] {
  const has = !!promptFlag && args[args.length - 2] === promptFlag && args[args.length - 1].startsWith(BRIEF_POINTER);
  return has ? args.slice(0, -2) : [...args];
}

/** Write the brief and return the one-line prompt that points at it. Throws when it cannot. */
export function writeHiveBrief(dir: string, brief: string, platform: NodeJS.Platform = process.platform): string {
  if (!brief.trim()) throw new Error('the hive brief is empty');
  const briefPath = join(dir, HIVE_BRIEF_FILE);
  if (!pathFitsArgv(briefPath, platform)) throw new Error(`the path cannot be passed on a command line: ${briefPath}`);
  writeFileSync(briefPath, brief, 'utf8');
  return `${BRIEF_POINTER}${briefPath}`;
}

/** Cursor has no reply-bearing hive hook. A private plugin's always rule is
 * loaded for each conversation, including /clear, without touching the project. */
export function writeCursorIdentity(dir: string, brief: string): string {
  const plugin = join(dir, '.cursor-hive');
  mkdirSync(join(plugin, '.cursor-plugin'), { recursive: true });
  mkdirSync(join(plugin, 'rules'), { recursive: true });
  writeFileSync(join(plugin, '.cursor-plugin', 'plugin.json'), JSON.stringify({ name: 'munder-hive-identity', version: '1.0.0', rules: './rules/' }), 'utf8');
  writeFileSync(join(plugin, 'rules', 'identity.mdc'), `---\ndescription: Hive agent identity\nalwaysApply: true\n---\n${brief}\n`, 'utf8');
  return plugin;
}
