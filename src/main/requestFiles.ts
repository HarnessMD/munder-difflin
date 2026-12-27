/**
 * Links in a request queue. A queue under the hive is written by agents, and
 * main moves and deletes what it finds there, so a link standing in for the
 * folder or for a file would point that work at files outside the queue.
 */
import { lstatSync } from 'node:fs';

/** True for a real folder. False for a link (a Windows junction too), anything else, or nothing there. */
export function isPlainFolder(path: string): boolean {
  try { return lstatSync(path).isDirectory(); } catch { return false; }
}

/** True for a regular file. False for a link, a pipe, a folder, or nothing there. */
export function isPlainFile(path: string): boolean {
  try { return lstatSync(path).isFile(); } catch { return false; }
}

/** True when nothing is at the path, or a real folder is. */
export function isPlainFolderOrAbsent(path: string): boolean {
  try { return lstatSync(path).isDirectory(); } catch (e) { return (e as NodeJS.ErrnoException).code === 'ENOENT'; }
}
