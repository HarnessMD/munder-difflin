// HookServer.handle → onEvent wiring for Notification hooks.
//
// Every argument after `event` is loosely typed (`unknown` / optional string),
// so a slot slip such as passing notification_type where `tool` belongs still
// typechecks. These tests drive a real payload through HookServer.handle and
// assert what the observer actually receives, then feed it to a real
// WorkerWakeWatchdog the same way src/main/index.ts does.

const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { HookServer } = loadTs('src/core/hookServer.ts');
const { WorkerWakeWatchdog } = loadTs('src/main/workerWake.ts');
const { isIdleWaitNotification } = loadTs('src/shared/hookClassify.ts');

/** The smallest HookServer that can run handle(): no socket, no renderer,
 *  no toasts. `onEvent` is the 7th constructor argument. */
function serverWith(onEvent) {
  const hive = { appendLog() {} };
  return new HookServer(
    hive,
    () => null,
    () => ({ notifications: false }),
    undefined,
    undefined,
    undefined,
    onEvent
  );
}

/** Wire a watchdog exactly like src/main/index.ts does. */
function watchdogServer() {
  const w = new WorkerWakeWatchdog();
  const server = serverWith((agentId, event, message, tool, _source, notificationType) =>
    w.noteHook(agentId, event, message, undefined, tool, notificationType)
  );
  return { w, server };
}

function fact() {
  return {
    agentId: 'alice',
    ptyId: 'pty-alice',
    lastOutputAt: 100_000,
    inboxIds: ['mail-1'],
    autoDeliveryPaused: false,
    paused: false,
    halted: false
  };
}

test('HookServer.handle hands onEvent each field in its own slot', () => {
  const calls = [];
  const server = serverWith((...args) => calls.push(args));
  server.handle({
    hook_event_name: 'Notification',
    agent_id: 'alice',
    message: 'msg-value',
    tool_name: 'tool-value',
    source: 'source-value',
    notification_type: 'type-value'
  });
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0], ['alice', 'Notification', 'msg-value', 'tool-value', 'source-value', 'type-value']);
});

test('a permission_prompt through HookServer.handle arms the HITL hold despite idle wording', () => {
  const { w, server } = watchdogServer();
  w.noteSpawn('pty-alice', 0);
  server.handle({
    hook_event_name: 'Notification',
    agent_id: 'alice',
    message: 'Claude is waiting for your input',
    notification_type: 'permission_prompt'
  });
  const now = Date.now() + 1_000;
  assert.equal(w.explain(fact(), now), 'hitl');
  assert.deepEqual(w.decide([fact()], now), []);
});

test('a permission_prompt through HookServer.handle opens the proof ask despite idle wording', () => {
  const server = serverWith();
  server.handle({
    hook_event_name: 'Notification',
    agent_id: 'alice',
    message: 'Claude is waiting for your input',
    notification_type: 'permission_prompt'
  });
  assert.equal(server.proof.askOpen('alice'), true);
});

/** Run one Notification through handle() with toasts on; return the toasts. */
function toastsFor(fields) {
  const toasts = [];
  const server = new HookServer({ appendLog() {} }, () => null, () => ({ notifications: true }));
  server.setNotifier((title, body) => toasts.push({ title, body }));
  server.handle({ hook_event_name: 'Notification', agent_id: 'alice', ...fields });
  return toasts;
}

test('toast: Claude idle_prompt notifies, whatever the wording', () => {
  assert.deepEqual(
    toastsFor({ message: 'Claude is waiting for your input', notification_type: 'idle_prompt' }),
    [{ title: 'alice', body: 'Claude is waiting for your input' }]
  );
  assert.equal(toastsFor({ message: 'Claude has finished', notification_type: 'idle_prompt' }).length, 1);
});

test('toast: the legacy idle type still notifies, whatever the wording', () => {
  // main toasted on notification_type 'idle'; the Grok shim passes its type through unchanged.
  assert.equal(toastsFor({ message: 'Grok finished', notification_type: 'idle' }).length, 1);
});

test('toast: a blocking type never notifies, even with idle wording', () => {
  for (const notification_type of ['permission_prompt', 'elicitation_dialog']) {
    assert.deepEqual(
      toastsFor({ message: 'Claude is waiting for your input', notification_type }),
      [],
      notification_type
    );
  }
});

test('toast: without a known type, only non-HITL idle wording notifies', () => {
  assert.equal(toastsFor({ message: 'Claude is waiting for your input' }).length, 1);
  assert.equal(toastsFor({ message: 'Claude is waiting for your input', notification_type: 'future_type' }).length, 1);
  assert.deepEqual(toastsFor({ message: 'Permission required — waiting for your input' }), []);
  assert.deepEqual(toastsFor({ message: 'Authentication succeeded', notification_type: 'auth_success' }), []);
  assert.deepEqual(toastsFor({ message: '' }), []);
});

test('isIdleWaitNotification: the idle prompt belongs to Notification only', () => {
  for (const event of ['Stop', 'SubagentStop', 'PreToolUse', undefined]) {
    assert.equal(isIdleWaitNotification(event, 'waiting for your input', 'idle_prompt'), false, String(event));
  }
  assert.equal(isIdleWaitNotification('Notification', 'waiting for your input', 'idle_prompt'), true);
});

test('an idle_prompt through HookServer.handle does not arm the HITL hold despite HITL wording', () => {
  const { w, server } = watchdogServer();
  w.noteSpawn('pty-alice', 0);
  server.handle({
    hook_event_name: 'Notification',
    agent_id: 'alice',
    message: 'Permission required — waiting for your input',
    notification_type: 'idle_prompt'
  });
  const now = Date.now() + 1_000;
  assert.notEqual(w.explain(fact(), now), 'hitl');
});
