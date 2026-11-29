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
