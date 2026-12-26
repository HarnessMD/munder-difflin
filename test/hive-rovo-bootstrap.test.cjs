'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');

test('Rovo fresh spawn keeps the hive bootstrap off argv and types it into the TUI', async (t) => {
  // A space in the home, as in a real user folder.
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md hive rovo-'));
  t.after(() => removeHive(home));

  const hive = new HiveManager(() => home);
  const injection = await hive.ensureAgent({
    id: 'rovo-bootstrap-test',
    name: 'Ryan',
    provider: 'rovo',
    cwd: home
  });

  // `rovo run <message>` is Rovo's one-shot legacy mode: a positional would make
  // the worker answer once and exit. The bare TUI gets the protocol typed in.
  assert.deepEqual(injection.args, [], 'nothing is appended after `rovo run`');
  assert.match(injection.seedPrompt, /^You are "Ryan" \(rovo-bootstrap-test\),/);
  assert.match(injection.seedPrompt, /HIVE PROTOCOL/);
  assert.ok(injection.seedPrompt.includes(path.join(home, 'hive', 'agents', 'rovo-bootstrap-test', 'outbox')));
});
