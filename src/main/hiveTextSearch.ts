/**
 * Full-text search for the memory tab's TEXT SEARCH box and the voice
 * get_memory fallback (`hive:textSearch`). Reads board.md, tasks.json and
 * every agent's memory.md (archived agents included) line by line, and keeps
 * the first 3 lines of each file that hold the query as plain text, case
 * ignored, with about 40 characters each side.
 *
 * A missing path is skipped. Any other error, such as a file that is there
 * but cannot be read, stops the search, so the invoke rejects.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

export interface HiveTextHit { source: string; excerpt: string }
export interface HiveTextSearchResult { ok: boolean; results: HiveTextHit[] }

export interface HiveTextSource {
  root(): string | null;
}

/** Hits kept per file. */
export const TEXT_SEARCH_PER_FILE = 3;
/** Characters kept on each side of a match. */
const CONTEXT = 40;

/** A path that is not there. ENOTDIR is what macOS and Linux answer when a
 *  part of the path is a file (`agents/.DS_Store/memory.md`); Windows answers
 *  ENOENT for the same path. Any other error (a permission or I/O error) is a
 *  failure, not a missing file. */
export function isMissingFileError(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  return code === 'ENOENT' || code === 'ENOTDIR';
}

export async function searchHiveText(hive: HiveTextSource, query: unknown): Promise<HiveTextSearchResult> {
  if (typeof query !== 'string' || !query.trim()) return { ok: false, results: [] };
  const root = hive.root();
  if (!root) return { ok: false, results: [] };

  const needle = query.trim().toLowerCase();
  const results: HiveTextHit[] = [];
  const targets = [
    { path: join(root, 'board.md'), source: 'board.md' },
    { path: join(root, 'tasks.json'), source: 'tasks.json' }
  ];
  const agentsDir = join(root, 'agents');
  let agents: string[] = [];
  try {
    agents = await readdir(agentsDir);
  } catch (error) {
    // No agents folder yet is fine. ENOTDIR here means agents is a file.
    if ((error as { code?: unknown } | null)?.code !== 'ENOENT') throw error;
  }
  for (const id of agents) {
    targets.push({ path: join(agentsDir, id, 'memory.md'), source: `${id}/memory.md` });
  }

  for (const { path, source } of targets) {
    let text: string;
    try {
      text = await readFile(path, 'utf8');
    } catch (error) {
      if (isMissingFileError(error)) continue;
      throw error;
    }
    let hits = 0;
    for (const line of text.split('\n')) {
      if (hits >= TEXT_SEARCH_PER_FILE) break;
      const idx = line.toLowerCase().indexOf(needle);
      if (idx === -1) continue;
      results.push({ source, excerpt: line.slice(Math.max(0, idx - CONTEXT), idx + needle.length + CONTEXT).trim() });
      hits++;
    }
  }
  return { ok: true, results };
}
