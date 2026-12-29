'use strict';

/**
 * The list of files kept out of an agent's mempalace/git index is written from
 * two places: `src/main/hive.ts` when an agent spawns, `src/main/memory.ts` on
 * every mine cycle, and only the latter reaches agents that are not running.
 * They used to hold a copy each, which drifts silently: a line added to one
 * alone has no visible symptom until a repo bloats again (PR #128: 7.5GB of
 * .git from versioned Codex transcripts). There is one list now
 * (`src/shared/hiveRepo.ts`). Pin that both use it and neither has its own.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { AGENT_IGNORE_LINES } = loadTs('src/shared/hiveRepo.ts');

test('hive.ts and memory.ts write the one shared ignore list', () => {
  for (const rel of ['src/main/hive.ts', 'src/main/memory.ts']) {
    const src = fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
    assert.match(src, /import \{[^}]*\bAGENT_IGNORE_LINES\b[^}]*\} from '\.\.\/shared\/hiveRepo'/, rel);
    assert.match(src, /mergeIgnoreLines\(existing, AGENT_IGNORE_LINES\)/, rel);
    assert.doesNotMatch(src, /MINE_IGNORE_LINES/, `${rel} must not keep a list of its own`);
  }
  for (const line of ['.codex/', 'inbox/', 'outbox/', '.broker', 'hive-brief.md', '.muse-hive/']) {
    assert.ok(AGENT_IGNORE_LINES.includes(line), `${line} must stay out of the index`);
  }
});
