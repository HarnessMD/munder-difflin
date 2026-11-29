'use strict';

// Who an ASK ME answer is delivered to (answerRecipient). A card without a
// `from` falls back to its assignee; when that is a temp, the answer used to go
// to an agent busy with another job and was lost when the temp was archived
// (#919). It goes to the orchestrator now.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { answerRecipient } = loadTs('src/shared/askMeBadge.ts');

const roster = {
  godId: 'god',
  agents: {
    god: { name: 'Michael' },
    'worker-ab12': { name: 'Oscar' },
    'pam-1f3c': { name: 'Pam' }
  }
};

const card = (assignee, from) => ({ assignee, humanQA: [{ q: 'Which one?', ...(from ? { from } : {}) }] });

test('no `from` and a temp as assignee: the answer goes to god', () => {
  assert.equal(answerRecipient(card('worker-ab12'), roster), 'god');
});

test('no `from` and a temp named as assignee: the answer goes to god', () => {
  assert.equal(answerRecipient(card('Oscar'), roster), 'god');
});

test('an earlier, answered entry\'s `from` does not count as the open one\'s', () => {
  const task = { assignee: 'worker-ab12', humanQA: [{ q: 'Before?', a: 'yes', from: 'worker-ab12' }, { q: 'Now?' }] };
  assert.equal(answerRecipient(task, roster), 'god');
});

test('a `from` that names a live temp still goes to that temp', () => {
  assert.equal(answerRecipient(card('pam-1f3c', 'worker-ab12'), roster), 'worker-ab12');
  assert.equal(answerRecipient(card('worker-ab12', 'worker-ab12'), roster), 'worker-ab12');
  assert.equal(answerRecipient(card('pam-1f3c', 'Oscar'), roster), 'worker-ab12');
});

test('no `from` and a lasting agent as assignee still goes to that agent', () => {
  assert.equal(answerRecipient(card('pam-1f3c'), roster), 'pam-1f3c');
  assert.equal(answerRecipient(card('Pam'), roster), 'pam-1f3c');
});

test('a roster that could not be read sends the answer to god', () => {
  assert.equal(answerRecipient(card('pam-1f3c'), null), 'god');
  assert.equal(answerRecipient(card('pam-1f3c', 'worker-ab12'), null), 'god');
});
