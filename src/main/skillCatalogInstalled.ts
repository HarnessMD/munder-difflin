import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { catalogSkillFolder } from '../shared/skillCatalogMatch';

/** Check the actual install destination, including the filesystem's case rules.
 *  Project, bundled and display-name-deduplicated skills cannot affect this result. */
export function installedCatalogUrls(
  entries: readonly { name: string; url: string }[],
  root = join(homedir(), '.claude', 'skills')
): string[] {
  return entries.filter((entry) => {
    const folder = catalogSkillFolder(entry);
    return folder !== null && existsSync(join(root, folder));
  }).map((entry) => entry.url);
}
