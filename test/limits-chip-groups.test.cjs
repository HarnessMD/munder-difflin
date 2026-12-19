'use strict';

// Each model group has its own limits: the chip draws one meter per group, and
// the panel's status label names the group that reached or neared its limit.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { chipMeters, closestEngine, fullestWindow, groupShortName, statusGroups, statusOf } =
  loadTs('src/renderer/src/components/limits/limitsView.ts');

const NOW = 1_000_000;
const GEMINI = 'Gemini Models';
const OTHER = 'Claude and GPT models';

const win = (kind, usedPercent, group, resetsAt = NOW + 60_000) => ({ kind, usedPercent, resetsAt, ...(group ? { group } : {}) });
const engine = (windows, extra = {}) => ({
  engine: 'antigravity', state: 'ok', windows, asOf: NOW, plan: null, apiKey: false,
  fromAgent: null, source: 'agy-usage', failed: false, ...extra
});
const shown = (e) => chipMeters(e, NOW).map((m) => [m.group, m.w.usedPercent]);

const TWO = engine([win('5h', 10, GEMINI), win('weekly', 24, GEMINI), win('5h', 3, OTHER), win('weekly', 100, OTHER)]);

test('several groups: one meter per group, each its own fullest window', () => {
  assert.deepEqual(shown(TWO), [[GEMINI, 24], [OTHER, 100]]);
});

test('the status label names only the group that reached the limit', () => {
  assert.equal(statusOf(TWO, NOW), 'reached');
  assert.deepEqual(statusGroups(TWO, NOW), ['Claude/GPT']);
});

test('a near label names the near groups, and a quiet engine names none', () => {
  const near = engine([win('5h', 85, GEMINI), win('weekly', 20, OTHER)]);
  assert.deepEqual(statusGroups(near, NOW), ['Gemini']);
  assert.deepEqual(statusGroups(engine([win('5h', 1, GEMINI), win('5h', 2, OTHER)]), NOW), []);
});

test('one group, named or not: a single meter with no name, and no group in the label', () => {
  for (const group of [GEMINI, undefined]) {
    const one = engine([win('5h', 100, group), win('weekly', 24, group)]);
    assert.deepEqual(shown(one), [[null, 100]]);
    assert.equal(chipMeters(one, NOW)[0].w, fullestWindow(one, NOW));
    assert.deepEqual(statusGroups(one, NOW), []);
  }
});

test('a failed engine keeps its old meters per group and is never the closest', () => {
  const failed = { ...TWO, failed: true };
  assert.deepEqual(shown(failed), [[GEMINI, 24], [OTHER, 100]]);
  assert.equal(closestEngine([failed], NOW), null);
  assert.deepEqual(shown(engine([], { state: 'no-reading', failed: true })), []);
});

test('ties: within a group the sooner reset wins, across groups both stay', () => {
  const tied = engine([win('weekly', 50, GEMINI, NOW + 900_000), win('5h', 50, GEMINI, NOW + 60_000), win('5h', 50, OTHER, NOW + 30_000)]);
  const meters = chipMeters(tied, NOW);
  assert.deepEqual(meters.map((m) => [m.group, m.w.kind]), [[GEMINI, '5h'], [OTHER, '5h']]);
  assert.equal(closestEngine([tied], NOW).w, meters[1].w);
});

test('a group whose windows have all reset has no meter, and the other keeps its name', () => {
  const e = engine([win('5h', 90, GEMINI, NOW - 1), win('5h', 40, OTHER)]);
  assert.deepEqual(shown(e), [[OTHER, 40]]);
});

test('short names', () => {
  assert.equal(groupShortName(GEMINI), 'Gemini');
  assert.equal(groupShortName(OTHER), 'Claude/GPT');
  assert.equal(groupShortName('Images'), 'Images');
});
