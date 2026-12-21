/**
 * The gate in front of the ONE place this app asks the system to open a file
 * with its default application (the chat's one-click file chips).
 *
 * Everywhere else a path from agent output is only ever revealed in the file
 * browser (see `fs:revealPath`), because "open with the default app" runs a
 * program when the file is a program. This gate is what makes the chat's
 * exception safe to have. A path passes only when ALL of these hold:
 *
 *  - it is absolute and on this computer: never a network share, which would
 *    also send the person's sign-in to whoever runs the server;
 *  - it is checked by its REAL path, links followed, so a `report.pdf` that is
 *    a link to a program is judged as the program;
 *  - it is a regular file;
 *  - its type is on the passive list (shared/chatFiles.ts OPENABLE_EXTS): the
 *    usual app for it displays it and does nothing else. Programs, scripts,
 *    installers, shortcuts, web pages and macro documents are not on it;
 *  - on Windows its name cannot hide another: no trailing dot or space (which
 *    Windows drops, so `x.pdf.` is not the type it looks like) and no `:`
 *    (an alternate data stream).
 *
 * The verdict carries the real path, and that is the path that gets opened.
 */
import { promises as fsp } from 'node:fs';
import path from 'node:path';
import { canOpenExternally } from '../shared/chatFiles';

export type OpenRefusal = 'bad-request' | 'not-found' | 'not-a-file' | 'not-local' | 'type-not-allowed';
export type OpenVerdict = { ok: true; path: string } | { ok: false; error: OpenRefusal };

/** `\\server\share`, `//server/share`, the mixed `/\server/share` that the system folds into one, and the `\\?\` / `\\.\` device forms. */
const REMOTE = /^[\\/]{2}/;

export async function openableDocument(p: unknown): Promise<OpenVerdict> {
  if (typeof p !== 'string' || !p.length || p.length > 4096 || p.includes('\0') || !path.isAbsolute(p)) {
    return { ok: false, error: 'bad-request' };
  }
  if (REMOTE.test(p)) return { ok: false, error: 'not-local' };
  let real: string;
  // As the system will read it, checked before the disk is touched at all.
  const full = path.resolve(p);
  if (REMOTE.test(full)) return { ok: false, error: 'not-local' };
  try { real = await fsp.realpath(full); } catch { return { ok: false, error: 'not-found' }; }
  if (REMOTE.test(real)) return { ok: false, error: 'not-local' };
  try {
    if (!(await fsp.stat(real)).isFile()) return { ok: false, error: 'not-a-file' };
  } catch { return { ok: false, error: 'not-found' }; }
  const base = path.basename(real);
  if (/[. ]$/.test(base) || base.includes(':')) return { ok: false, error: 'type-not-allowed' };
  if (!canOpenExternally(real)) return { ok: false, error: 'type-not-allowed' };
  return { ok: true, path: real };
}
