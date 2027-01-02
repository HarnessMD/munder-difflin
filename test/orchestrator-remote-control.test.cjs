'use strict';

// Issue #1101: allow turning off the startup /remote-control command sent to
// a Claude orchestrator (e.g. on machines where org policy disables Remote
// Control), while keeping it ON by default and leaving the remaining startup
// prompts (seedPrompt, INITIAL_GOD_PROMPT) untouched.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const {
  remoteControlCommandForProvider,
  startupRemoteControlCommand,
} = loadTs('src/shared/providerAutomation.ts');

test('startupRemoteControlCommand defaults to ON for Claude and returns null when disabled', () => {
  assert.equal(typeof startupRemoteControlCommand, 'function');
  // Default (undefined) and explicit true preserve existing behavior.
  assert.equal(
    startupRemoteControlCommand('claude', 'Michael', undefined),
    remoteControlCommandForProvider('claude', 'Michael')
  );
  assert.equal(
    startupRemoteControlCommand('claude', 'Michael', true),
    '/remote-control Michael'
  );
  assert.equal(
    startupRemoteControlCommand('claude', undefined, true),
    '/remote-control'
  );
  // Explicit false skips /remote-control completely.
  assert.equal(startupRemoteControlCommand('claude', 'Michael', false), null);
  assert.equal(startupRemoteControlCommand('claude', undefined, false), null);
});

test('startupRemoteControlCommand stays provider-neutral (null for non-Claude providers)', () => {
  for (const provider of ['codex', 'grok', 'kimi', 'gemini', 'cursor', 'copilot']) {
    assert.equal(startupRemoteControlCommand(provider, 'Michael', true), null);
    assert.equal(startupRemoteControlCommand(provider, 'Michael', undefined), null);
    assert.equal(startupRemoteControlCommand(provider, 'Michael', false), null);
  }
});

test('useHive gates startup /remote-control on config.orchestratorRemoteControl while keeping other startup prompts', () => {
  const hive = read('src/renderer/src/hooks/useHive.ts');
  assert.match(
    hive,
    /startupRemoteControlCommand\(\s*godProvider,\s*godName,\s*config\.orchestratorRemoteControl\s*\)/,
    'useHive.ts must gate startup /remote-control via startupRemoteControlCommand(..., config.orchestratorRemoteControl)'
  );
  // Other startup prompts must still sit outside the remoteCommand guard.
  const idxRemote = hive.indexOf('startupRemoteControlCommand(');
  const idxSeed = hive.indexOf('res.seedPrompt', idxRemote);
  const idxInit = hive.indexOf('INITIAL_GOD_PROMPT', idxRemote);
  assert.ok(idxRemote > 0 && idxSeed > idxRemote && idxInit > idxSeed);
});

test('HarnessConfig declares orchestratorRemoteControl with default true across main, preload, and renderer', () => {
  const mainCfg = read('src/main/config.ts');
  const preloadCfg = read('src/preload/index.ts');
  const rendererCfg = read('src/renderer/src/store/config.ts');

  assert.match(mainCfg, /orchestratorRemoteControl\?:\s*boolean;/);
  assert.match(mainCfg, /orchestratorRemoteControl:\s*true,/);
  assert.match(preloadCfg, /orchestratorRemoteControl\?:\s*boolean;/);
  assert.match(rendererCfg, /orchestratorRemoteControl\?:\s*boolean;/);
});

test('SettingsModal exposes a staged toggle for orchestratorRemoteControl defaulting to ON', () => {
  const modal = read('src/renderer/src/components/SettingsModal.tsx');
  assert.match(modal, /orchestratorRemoteControl\s*!==\s*false/);
  assert.match(modal, /stage\(\{\s*orchestratorRemoteControl:/);
  assert.match(modal, /data-orchestrator-remote-control/);
});
