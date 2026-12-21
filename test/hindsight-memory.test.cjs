'use strict';

/**
 * Optional Hindsight memory backend (docs/hindsight-memory.md): the scenario
 * from discussion #1056. "we deploy on Fridays" goes in memory.md, Hindsight
 * picks it up, memory.md is then edited by hand to say Tuesdays, and the
 * answer to "when do we deploy?" must be Tuesday, with Friday gone.
 *
 * Needs a Hindsight API key, so it is skipped without HINDSIGHT_API_KEY and
 * `npm run test:focused` stays offline by default. It uses a throwaway bank
 * and deletes it at the end. The "agent's answer" is Hindsight's reflect
 * endpoint, i.e. the same call `hindsight-memory.cjs ask` makes; no agent CLI
 * is started.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const hm = require('../tools/hindsight-memory.cjs');

const key = process.env.HINDSIGHT_API_KEY;
const QUESTION = 'When do we deploy?';

test('an edit to memory.md replaces the old fact: Friday becomes Tuesday', { skip: !key && 'HINDSIGHT_API_KEY not set', timeout: 10 * 60_000 }, async (t) => {
  const cfg = hm.config({ ...process.env, HINDSIGHT_BANK: `md-test-${process.pid}-${Date.now()}` });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-hindsight-'));
  const file = path.join(dir, 'memory.md');
  t.after(async () => {
    fs.rmSync(dir, { recursive: true, force: true });
    await fetch(`${cfg.apiUrl}/v1/default/banks/${encodeURIComponent(cfg.bank)}`, {
      method: 'DELETE', headers: { Authorization: `Bearer ${cfg.apiKey}` }
    });
  });

  // 1. Friday goes in memory.md and Hindsight picks it up.
  fs.writeFileSync(file, '# Memory\n\n- We deploy on Fridays.\n');
  assert.equal(await hm.syncMemory(cfg, file, 'dwight'), 'synced');
  const before = await hm.ask(cfg, QUESTION);
  assert.match(before, /friday/i, `expected Friday before the edit, got: ${before}`);

  // 2. Same file, nothing to do.
  assert.equal(await hm.syncMemory(cfg, file, 'dwight'), 'unchanged');

  // 3. Hand edit: Friday -> Tuesday.
  fs.writeFileSync(file, '# Memory\n\n- We deploy on Tuesdays.\n');
  assert.equal(await hm.syncMemory(cfg, file, 'dwight'), 'synced');

  // 4. The next question is answered from the corrected fact, and the stale
  //    fact is not stored anywhere in recall either.
  const after = await hm.ask(cfg, QUESTION);
  assert.match(after, /tuesday/i, `expected Tuesday after the edit, got: ${after}`);
  assert.doesNotMatch(after, /friday/i, `stale Friday survived the edit: ${after}`);
  const facts = await hm.recall(cfg, 'deploy day');
  assert.ok(facts.some((f) => /tuesday/i.test(f)), `no Tuesday fact in recall: ${facts.join(' | ')}`);
  assert.ok(!facts.some((f) => /friday/i.test(f)), `stale Friday fact in recall: ${facts.join(' | ')}`);
});
