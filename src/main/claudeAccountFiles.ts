/**
 * The folders of the Claude accounts (`<userData>/claude-accounts/<id>`): make one,
 * list them, remove one. Every path comes from claudeAccountDir, never from text
 * a person typed, and a removal re-checks that the real path is still inside the
 * accounts folder (a link planted there must not send a delete elsewhere).
 */
import { chmodSync, existsSync, lstatSync, mkdirSync, readdirSync, realpathSync, rmSync } from 'node:fs';
import { dirname, join, sep } from 'node:path';
import { CLAUDE_ACCOUNTS_DIR, claudeAccountDir } from '../shared/claudeAccounts';

/** The folder, made with the same owner-only mode the spawn gives it. Null for a bad id or a folder that cannot be made. */
export function ensureAccountFolder(userData: string, id: unknown): string | null {
  const dir = claudeAccountDir(userData, id);
  if (!dir) return null;
  try {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    if (process.platform !== 'win32') for (const p of [dirname(dir), dir]) chmodSync(p, 0o700);
    return dir;
  } catch { return null; }
}

/** The names of the folders now, lowercase, so a new account does not take the name of a leftover one (on a disk that ignores case, "Work" and "work" are one folder). */
export function accountIdsOnDisk(userData: string): Set<string> {
  try { return new Set(readdirSync(join(userData, CLAUDE_ACCOUNTS_DIR)).map((n) => n.toLowerCase())); } catch { return new Set(); }
}

/** Remove an account's folder: its login and the sessions the CLI kept there. */
export function removeAccountFolder(userData: string, id: unknown): { ok: boolean; error?: string } {
  const dir = claudeAccountDir(userData, id);
  if (!dir) return { ok: false, error: 'No such account.' };
  if (!existsSync(dir)) return { ok: true };
  try {
    if (lstatSync(dir).isSymbolicLink()) { rmSync(dir, { force: true }); return { ok: true }; }
    const root = realpathSync(join(userData, CLAUDE_ACCOUNTS_DIR));
    if (!realpathSync(dir).startsWith(root + sep)) return { ok: false, error: 'The account folder is outside the accounts folder; nothing was removed.' };
    rmSync(dir, { recursive: true, force: true });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: `The account folder could not be removed: ${(e as Error).message}` };
  }
}
