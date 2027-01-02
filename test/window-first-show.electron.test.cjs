'use strict';
/**
 * showWhenReady (src/main/windowFirstShow.ts) in the real Electron, for what the
 * fake window of window-first-show.test.cjs cannot tell: which events Electron
 * sends, and when. The lost `ready-to-show` of #1090 comes and goes with timing,
 * so the fixture withholds the event instead of waiting for the bug.
 *
 * Windows only, where the bug was seen; elsewhere it exits 0. CI runs on macOS,
 * so run this one by hand: `node test/window-first-show.electron.test.cjs`.
 */
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

if (process.platform !== 'win32') {
  console.log('  ok  (non-win32: skipped)');
  process.exit(0);
}

const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE; // must launch as Electron, not as Node
const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'window-first-show-'));
let run;
try {
  run = spawnSync(require('electron'), [path.join(__dirname, 'fixtures', 'window-first-show-main.cjs'), `--user-data-dir=${userData}`], {
    env, encoding: 'utf8', timeout: 60_000
  });
} finally {
  fs.rmSync(userData, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

const line = /^RESULT (.*)$/m.exec(run.stdout ?? '');
assert.ok(line, `the fixture gave no result (exit ${run.status}, ${run.error ?? 'no error'}):\n${run.stdout}\n${run.stderr}`);
const seen = JSON.parse(line[1]);

// The event comes: it shows the window, and the fallback stays out of it.
assert.deepStrictEqual(seen.ready, { visible: true, shows: 1, why: null, clicks: 1, whileHidden: [] });
// The event is lost: the loaded page is shown anyway, and can be used.
assert.deepStrictEqual(seen.lost, { visible: true, shows: 1, why: 'after-load', clicks: 1, whileHidden: [] });
// A navigation that is stopped leaves the page where it was, so it must not cancel the short wait...
assert.deepStrictEqual(seen.stoppedNavigation, { visible: true, shows: 1, why: 'after-load', clicks: 1, whileHidden: ['navigation stopped'] });
// ...and neither must a frame inside the page that loads late.
assert.deepStrictEqual(seen.lateFrame, { visible: true, shows: 1, why: 'after-load', clicks: 1, whileHidden: ['frame loaded'] });
// Shown by something else and hidden again: it stays hidden.
assert.deepStrictEqual(seen.shownThenHidden, { visible: false, shows: 1, why: null, clicks: null, whileHidden: [] });
console.log('  ok  a hidden window is always shown once, by the event or by the fallback');
