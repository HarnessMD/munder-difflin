'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { catalogSkillAction } = require('./load-ts.cjs')('src/shared/skillCatalogMatch.ts');

test('catalog button offers installation when the destination is available', () => {
  assert.deepEqual(catalogSkillAction(false), { state: 'install', disabled: false, quiet: false });
});

test('catalog button marks an existing destination installed', () => {
  assert.deepEqual(catalogSkillAction(true), { state: 'installed', disabled: true, quiet: true });
});

test('pending and completed actions keep their button states', () => {
  assert.equal(catalogSkillAction(false, { busy: true }).state, 'installing');
  assert.equal(catalogSkillAction(true, { busy: true }).state, 'installing');
  assert.equal(catalogSkillAction(false, { done: 'Done' }).state, 'done');
  assert.equal(catalogSkillAction(false, { busy: true }).disabled, true);
});
