'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { UsageLimits, LIMITS_COOLDOWN_MS } = loadTs('src/main/usageLimits.ts');

test('UsageLimits asks Antigravity only on fresh reads and enforces the 5-minute cooldown cap', async () => {
  let now = 1_000_000;
  let agyAsks = 0;
  let remaining = 0.72;

  const limits = new UsageLimits({
    commandPath: (cmd) => (cmd === 'agy' ? 'C:\\bin\\agy.cmd' : null),
    env: () => ({}),
    cwd: () => 'C:\\tmp',
    now: () => now,
    askAgy: async () => {
      agyAsks += 1;
      return JSON.stringify({
        status: 'SUCCESS',
        command: {
          data: {
            groups: [
              {
                name: 'Gemini',
                buckets: [
                  { window: '5h', remaining_fraction: remaining, reset_time: '2026-12-14T00:00:00Z' },
                ],
              },
            ],
          },
        },
      });
    },
  });

  // Non-fresh poll never asks agy.
  const initial = await limits.read({ fresh: false });
  assert.equal(agyAsks, 0);
  assert.equal(initial.engines.find((e) => e.engine === 'antigravity').state, 'no-reading');

  // Startup / periodic fresh read asks agy and updates reading.
  const firstFresh = await limits.read({ fresh: true });
  assert.equal(agyAsks, 1);
  const agyFirst = firstFresh.engines.find((e) => e.engine === 'antigravity');
  assert.equal(agyFirst.state, 'ok');
  assert.equal(agyFirst.source, 'agy-usage');
  assert.equal(agyFirst.asOf, now);
  assert.equal(Math.round(agyFirst.windows[0].usedPercent), 28);

  // Within the 5-minute cooldown, even a fresh ask reuses the cached reading.
  now += LIMITS_COOLDOWN_MS - 60_000;
  remaining = 0.4;
  const insideCooldown = await limits.read({ fresh: true });
  assert.equal(agyAsks, 1);
  assert.equal(Math.round(insideCooldown.engines.find((e) => e.engine === 'antigravity').windows[0].usedPercent), 28);

  // Non-fresh minute poll leaves the stale reading untouched until a fresh poll fires.
  now += 10 * 60_000;
  const stalePoll = await limits.read({ fresh: false });
  assert.equal(agyAsks, 1);
  assert.equal(stalePoll.engines.find((e) => e.engine === 'antigravity').asOf, 1_000_000);

  // At 15 minutes a fresh poll runs past the 5-minute cap and picks up new usage.
  now += 2 * 60_000;
  const refreshed = await limits.read({ fresh: true });
  assert.equal(agyAsks, 2);
  const agyAfter = refreshed.engines.find((e) => e.engine === 'antigravity');
  assert.equal(agyAfter.asOf, now);
  assert.equal(Math.round(agyAfter.windows[0].usedPercent), 60);
});

test('LimitsChip minute poll requests a quiet fresh read every 15 minutes and keeps lastFresh', () => {
  assert.equal(LIMITS_COOLDOWN_MS, 5 * 60_000);
  const src = fs.readFileSync(
    path.resolve(__dirname, '..', 'src/renderer/src/components/limits/LimitsChip.tsx'),
    'utf8'
  );
  assert.match(src, /const POLL_MS = 60_000;/);
  assert.match(src, /const FRESH_EVERY_MS = 15 \* 60_000;/);
  assert.match(src, /const lastFresh = useRef\(0\);/);
  assert.match(src, /const ask = isFresh \|\| start;\s*if \(ask\) lastFresh\.current = Date\.now\(\);/);
  assert.match(src, /const due = Date\.now\(\) - lastFresh\.current >= FRESH_EVERY_MS;\s*void read\(false, due\);/);
});
