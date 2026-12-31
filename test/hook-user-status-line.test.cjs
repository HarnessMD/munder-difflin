'use strict';

// The hive's status hook also runs the status line the person set for Claude Code (#532).

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { HOOK_SHIM } = loadTs('src/main/hive.ts');

function status(t, command, extraEnv = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-status-line-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const shim = path.join(dir, 'cth-hook.cjs');
  fs.writeFileSync(shim, HOOK_SHIM);
  fs.writeFileSync(path.join(dir, 'settings.json'), JSON.stringify({ statusLine: { type: 'command', command } }));
  return spawnSync(process.execPath, [shim, '--status'], {
    input: JSON.stringify({ context_window: { total_input_tokens: 3000, context_window_size: 200000 } }),
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, ComSpec: process.env.ComSpec, AGENT_ID: 'a1', HIVE_SOCK: '', CLAUDE_CONFIG_DIR: dir, ...extraEnv },
    encoding: 'utf8', timeout: 20_000
  });
}
// Prints the environment it was given, with no second node to start: the hook gives it 3 seconds.
const PRINT_ENV = process.platform === 'win32' ? 'set' : 'env';

test('the person\'s status line runs without the app\'s broker and hook tokens', (t) => {
  const r = status(t, PRINT_ENV, {
    MD_BROKER_URL: 'http://127.0.0.1:1', MD_BROKER_TOKEN: 'test-broker', HIVE_HOOK_TOKEN: 'test-hook', MY_OWN_SETTING: 'kept'
  });
  assert.equal(r.status, 0, r.stderr);
  const [gauge, ...lines] = r.stdout.split(/\r?\n/);
  assert.equal(gauge, 'ctx 3k/200k (2%)');
  const seen = lines.map((l) => l.split('=')[0]);
  assert.ok(seen.includes('MY_OWN_SETTING') && seen.includes('AGENT_ID'), r.stdout);
  assert.deepEqual(seen.filter((n) => /^MD_BROKER_|^HIVE_HOOK_TOKEN$/i.test(n)), []);
});

test('a status line that fails leaves the gauge as it is', (t) => {
  const r = status(t, 'exit 3');
  assert.equal(r.status, 0);
  assert.equal(r.stdout, 'ctx 3k/200k (2%)');
});
