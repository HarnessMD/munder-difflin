'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { cardIsGod, repairGodCardFlag } = loadTs('src/shared/godBoot.ts');

test('the registry god id is always the orchestrator card', () => {
  assert.equal(cardIsGod('god'), true);
  assert.equal(cardIsGod('dwight'), false);
  assert.equal(cardIsGod('god', 'michael'), false);
  assert.equal(cardIsGod('michael', 'michael'), true);
});

test('repair restores isGod on a wrong god card only', () => {
  assert.deepEqual(repairGodCardFlag({ id: 'god', isGod: false }), { isGod: true });
  assert.equal(repairGodCardFlag({ id: 'god', isGod: true }), null);
  assert.equal(repairGodCardFlag({ id: 'dwight', isGod: false }), null);
  assert.equal(repairGodCardFlag(undefined), null);
});
