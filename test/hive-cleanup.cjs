'use strict';

const fs = require('node:fs');
const loadTs = require('./load-ts.cjs');

/**
 * Remove a temp folder a HiveManager wrote into. Use it in every test that
 * starts a hive: `t.after(() => removeHive(home, hive))`.
 *
 * Every hive write starts a git commit in the background. A bare `rmSync` can
 * run while that git still writes into `.git` and fail with ENOTEMPTY. When a
 * cleanup hook throws, node:test skips the hooks after it, so a hook that stops
 * the proxy processes never runs and the test file never exits.
 *
 * So, in this order: stop the hive's proxy processes, stop its git and wait for
 * it to exit, then remove the folder.
 */
async function removeHive(home, hive) {
  hive?.stopAllProxyBridges();
  await loadTs('src/main/hiveCommitQueue.ts').settleHiveCommitQueues();
  fs.rmSync(home, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
}

module.exports = { removeHive };
