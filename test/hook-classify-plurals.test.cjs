'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { classifyHook } = loadTs('src/shared/hookClassify.ts');

test('an untyped notification that asks in the plural still holds the terminal', () => {
  for (const message of ['Pending approvals', '2 approvals needed', 'Waiting on confirmations', 'Permissions required', 'Approval needed', 'Please confirm']) {
    assert.equal(classifyHook('Notification', message), 'needsHuman', message);
  }
});

test('a report that something was approved or confirmed opens no ask', () => {
  for (const message of ['The plan was approved', 'Order confirmed', 'Done']) {
    assert.equal(classifyHook('Notification', message), 'idle', message);
  }
});
