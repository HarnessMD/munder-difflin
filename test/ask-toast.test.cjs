'use strict';

// Issue #264: a toast fired on every agent's Stop and none when a question was
// waiting in Ask Me. These pin both halves: an open ask toasts once, and a
// Stop hook toasts nothing.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { askToasts } = loadTs('src/shared/askToast.ts');

const card = (humanQA, extra = {}) => ({ id: 'V53-7', title: 'Pick a host', status: 'blocked', humanQA, ...extra });
const ask = { q: '**Which host should we deploy to?** We have two options.\n- `fly`\n- `render`', askedAt: '2026-12-14T10:00:00Z' };

test('the first look after a start toasts nothing, it only remembers', () => {
  const r = askToasts([card([ask])], null);
  assert.deepEqual(r.toasts, []);
  assert.equal(r.seen.size, 1);
});

test('a new open ask toasts once, with the card and the first sentence', () => {
  const seen = askToasts([card([])], null).seen;
  const r = askToasts([card([ask])], seen);
  assert.deepEqual(r.toasts, [{ title: 'Ask Me: V53-7 Pick a host', body: 'Which host should we deploy to?' }]);
  assert.deepEqual(askToasts([card([ask])], r.seen).toasts, []);
});

test('answered, dismissed and done-card asks never toast', () => {
  const seen = askToasts([], null).seen;
  const cards = [
    card([{ ...ask, a: 'fly' }]),
    card([{ ...ask, dismissedAt: '2026-12-14T11:00:00Z' }]),
    card([ask], { status: 'done' })
  ];
  assert.deepEqual(askToasts(cards, seen).toasts, []);
});

test('the same card asked again later toasts again', () => {
  const first = askToasts([card([ask])], null).seen;
  const again = { q: 'Still need the host?', askedAt: '2026-12-14T12:00:00Z' };
  const r = askToasts([card([{ ...ask, a: 'later' }, again])], first);
  assert.equal(r.toasts.length, 1);
  assert.equal(r.toasts[0].body, 'Still need the host?');
});

test('a Stop hook posts no toast, an idle Notification still does', () => {
  const { HookServer } = loadTs('src/core/hookServer.ts');
  const hive = { appendLog() {}, enabled: () => true };
  const server = new HookServer(hive, () => null, () => ({ notifications: true }));
  const toasts = [];
  server.setNotifier((title, body) => toasts.push({ title, body }));
  server.handle({ hook_event_name: 'Stop', agent_id: 'dwight' });
  assert.deepEqual(toasts, []);
  server.handle({ hook_event_name: 'Notification', agent_id: 'dwight', notification_type: 'idle', message: 'Claude is waiting for your input' });
  assert.equal(toasts.length, 1);
});
