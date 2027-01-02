'use strict';

// The queued /login and continue of a sign in that expired mid session.
const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { addLoginMessage, withoutRelogin, withoutLoginMessages } = loadTs('src/shared/loginQueue.ts');

const work = { id: 'w', text: 'do the thing' };
const relogin = { id: 'r', text: '/login', login: 'relogin' };
const resume = { id: 'c', text: 'continue', login: 'resume' };
const ids = (q) => q.map((m) => m.id);

test('goes ahead of waiting work, once', () => {
  const q = addLoginMessage([work], relogin);
  assert.deepEqual(ids(q), ['r', 'w']);
  assert.deepEqual(ids(addLoginMessage(q, { ...relogin, id: 'r2' })), ['r', 'w']);
});

test('continue takes back a waiting /login, so none reopens the sign in', () => {
  assert.deepEqual(ids(addLoginMessage([relogin, work], resume)), ['c', 'w']);
});

test('never ahead of a head being edited or already in the input box', () => {
  assert.deepEqual(ids(addLoginMessage([{ ...work, editing: true }], resume)), ['w', 'c']);
  assert.deepEqual(ids(addLoginMessage([{ ...work, stuck: {} }], relogin)), ['w', 'r']);
});

test('a /login already in the box is left there', () => {
  assert.deepEqual(ids(withoutRelogin([{ ...relogin, stuck: {} }, work])), ['r', 'w']);
  assert.deepEqual(ids(withoutRelogin([relogin, work])), ['w']);
});

test('neither is kept across a restart', () => {
  assert.deepEqual(ids(withoutLoginMessages([relogin, work, resume])), ['w']);
});
