'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  classifyEngineAvailability,
  engineBlocksOnboarding,
  engineAvailabilityBadge,
  engineAvailabilityMessage
} = loadTs('src/shared/engineAvailability.ts');
const { toolCatalog } = loadTs('src/shared/toolCatalog.ts');
const { AGENT_PROVIDER_PRESETS, canReceiveInbox } = loadTs('src/shared/agentProvider.ts');

// Build what `tools:status` returns for a machine where `found` lists the only
// binaries present. Mirrors the main-process handler's shape without electron.
function statusesFor(found) {
  return toolCatalog().map((spec) => ({
    ...spec,
    installCommand: spec.install.posix,
    found: !!spec.bin && found.includes(spec.bin),
    path: spec.bin && found.includes(spec.bin) ? `/usr/local/bin/${spec.bin}` : null
  }));
}

test('an installed engine is installed, whatever its installer story', () => {
  const s = statusesFor(['claude', 'grok']);
  assert.equal(classifyEngineAvailability(s, 'claude').state, 'installed');
  assert.equal(classifyEngineAvailability(s, 'grok').state, 'installed');
  assert.equal(classifyEngineAvailability(s, 'grok').path, '/usr/local/bin/grok');
});

test('an engine whose default command carries a subcommand is probed by its program', () => {
  // Rovo CLI starts as `rovo run`; the PATH probe must look for `rovo`, not a
  // program literally named "rovo run".
  const row = toolCatalog().find((spec) => spec.id === 'engine:rovo');
  assert.equal(row.bin, 'rovo');
  assert.equal(classifyEngineAvailability(statusesFor(['rovo']), 'rovo').state, 'installed');
  const missing = classifyEngineAvailability(statusesFor([]), 'rovo');
  assert.equal(missing.state, 'installs-on-first-run');
  assert.equal(engineBlocksOnboarding(missing), false);
});

test('a missing engine with an installer installs on first run and does not block', () => {
  const s = statusesFor([]);
  for (const id of ['claude', 'codex', 'opencode', 'crush', 'pi', 'copilot']) {
    const a = classifyEngineAvailability(s, id);
    assert.equal(a.state, 'installs-on-first-run', id);
    assert.ok(a.installCommand.length > 0, id);
    assert.equal(engineBlocksOnboarding(a), false, id);
  }
});

test('every engine the wizard offers has an installer, so a missing one never blocks', () => {
  const s = statusesFor([]);
  const offered = AGENT_PROVIDER_PRESETS.filter((p) => canReceiveInbox(p.id)).map((p) => p.id);
  for (const id of ['grok', 'antigravity', 'qwen']) {
    assert.ok(offered.includes(id), `${id} is on the picker`);
    const a = classifyEngineAvailability(s, id);
    assert.equal(a.state, 'installs-on-first-run', id);
    assert.equal(engineBlocksOnboarding(a), false, id);
  }
});

test('an engine with no installer is a dead end, and the wizard says so', () => {
  const s = statusesFor([]).map((row) => (row.id === 'engine:grok' ? { ...row, installCommand: undefined } : row));
  const a = classifyEngineAvailability(s, 'grok');
  assert.equal(a.state, 'not-installable');
  assert.equal(engineBlocksOnboarding(a), true);
  assert.equal(engineAvailabilityBadge(a), 'NOT INSTALLED');
  const msg = engineAvailabilityMessage(a, 'Grok');
  assert.match(msg, /not installed/);
  assert.match(msg, /check again/);
  assert.match(msg, /Claude Code/);
  assert.doesNotMatch(msg, /[\u2013\u2014-]/, 'no dashes in user facing prose');
});

test('no probe result means unknown, and unknown never blocks', () => {
  const a = classifyEngineAvailability(undefined, 'grok');
  assert.equal(a.state, 'unknown');
  assert.equal(engineBlocksOnboarding(a), false);
  assert.equal(engineAvailabilityBadge(a), null);
  assert.equal(engineAvailabilityMessage(a, 'Grok'), null);
  // a probe that ran but lacks the row behaves the same
  assert.equal(classifyEngineAvailability([], 'grok').state, 'unknown');
});

test('only the dead end has a message', () => {
  const s = statusesFor(['claude']);
  assert.equal(engineAvailabilityMessage(classifyEngineAvailability(s, 'claude'), 'Claude Code'), null);
  assert.equal(engineAvailabilityMessage(classifyEngineAvailability(s, 'codex'), 'Codex'), null);
});
