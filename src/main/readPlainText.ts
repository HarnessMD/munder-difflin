/**
 * Read a small text file that a project may hold, without letting it stop the
 * app: a pipe or a device parks a plain read forever, and a huge file is read
 * whole into memory. Links are followed, since a settings file is often one.
 */
import { closeSync, constants, fstatSync, openSync, readSync } from 'node:fs';

/** Far above any real settings file. */
export const PLAIN_TEXT_MAX_BYTES = 1024 * 1024;

/** The text, or null when the path is missing, is not a regular file, or holds more than `maxBytes`. */
export function readPlainText(file: string, maxBytes: number = PLAIN_TEXT_MAX_BYTES): string | null {
  let fd: number;
  // O_NONBLOCK: the open of a pipe nobody writes to returns. It is not there on Windows.
  try { fd = openSync(file, constants.O_RDONLY | (constants.O_NONBLOCK | 0)); } catch { return null; }
  try {
    const st = fstatSync(fd);
    if (!st.isFile() || st.size > maxBytes) return null;
    // One byte over the limit is asked for, so a file that grew since is refused too.
    const buf = Buffer.alloc(Math.min(st.size, maxBytes) + 1);
    let got = 0;
    for (;;) {
      const n = readSync(fd, buf, got, buf.length - got, null);
      if (n === 0) break;
      got += n;
      if (got === buf.length) return null;
    }
    return buf.toString('utf8', 0, got);
  } catch { return null; } finally { try { closeSync(fd); } catch { /* noop */ } }
}
