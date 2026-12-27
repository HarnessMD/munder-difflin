'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');
const { HiveCommitQueue } = loadTs('src/main/hiveCommitQueue.ts');

test('removeHive waits for a running git to exit before it removes the folder', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-hive-cleanup-'));
  const gitDir = path.join(home, '.git');
  fs.mkdirSync(gitDir);
  let started;
  const running = new Promise((resolve) => { started = resolve; });
  let exited = false;
  // A git that takes 150 ms to stop, and writes into .git until it has.
  const git = (_root, _args, opts) => new Promise((resolve) => {
    let n = 0;
    const writing = setInterval(() => {
      fs.mkdirSync(gitDir, { recursive: true });
      fs.writeFileSync(path.join(gitDir, `object-${n++}`), '');
    }, 1);
    opts.signal.addEventListener('abort', () => setTimeout(() => {
      clearInterval(writing);
      exited = true;
      resolve({ ok: false, out: '', err: 'aborted' });
    }, 150), { once: true });
    started();
  });
  const queue = new HiveCommitQueue({ git, hasRepo: () => true, clearStaleLock() {}, warn() {} });
  void queue.scanAtStart(home);
  await running;

  let stopped = 0;
  await removeHive(home, { stopAllProxyBridges() { stopped += 1; } });
  assert.equal(stopped, 1, 'the proxy processes are stopped');
  assert.equal(exited, true, 'git exited first');
  assert.equal(fs.existsSync(home), false, 'nothing wrote the folder back');
});

test('every test that starts a hive removes it with removeHive', () => {
  const offenders = fs.readdirSync(__dirname)
    .filter((name) => name.endsWith('.test.cjs') && name !== path.basename(__filename))
    .filter((name) => {
      const src = fs.readFileSync(path.join(__dirname, name), 'utf8');
      return /new HiveManager\(/.test(src) && /\.after\(\(\) => fs\.rmSync\(/.test(src);
    });
  assert.deepEqual(offenders, [], 'use removeHive from test/hive-cleanup.cjs: a bare rmSync can meet a running git, and then the test file never exits');
});
