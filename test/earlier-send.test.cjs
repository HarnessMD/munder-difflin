'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  UNPROVED_EARLIER_TIMEOUT_MS,
  providerExpectsPromptProof,
  decideUnprovedEarlier
} = loadTs('src/shared/earlierSend.ts');

test('hook-backed CLIs keep the unproved hold; hookless ones may time out', () => {
  assert.equal(providerExpectsPromptProof('claude'), true);
  assert.equal(providerExpectsPromptProof('codex'), true);
  assert.equal(providerExpectsPromptProof('antigravity'), true);
  assert.equal(providerExpectsPromptProof('gemini'), true);
  assert.equal(providerExpectsPromptProof('grok'), true);
  assert.equal(providerExpectsPromptProof('opencode'), true);
  // Affected by #981: no reliable prompt-taken proof for this gate.
  assert.equal(providerExpectsPromptProof('qwen'), false);
  assert.equal(providerExpectsPromptProof('crush'), false);
  assert.equal(providerExpectsPromptProof('pi'), false);
  assert.equal(providerExpectsPromptProof('custom'), false);
  assert.equal(providerExpectsPromptProof('cursor'), false);
});

test('crossed-out earlier text never times out', () => {
  assert.equal(decideUnprovedEarlier({
    withdrawn: true,
    typedAt: 0,
    now: UNPROVED_EARLIER_TIMEOUT_MS + 1,
    expectsPromptProof: false,
    promptTakenSeen: false
  }), 'hold');
});

test('hook-backed providers hold forever without proof', () => {
  assert.equal(decideUnprovedEarlier({
    withdrawn: false,
    typedAt: 0,
    now: UNPROVED_EARLIER_TIMEOUT_MS + 1,
    expectsPromptProof: true,
    promptTakenSeen: false
  }), 'hold');
});

test('a process that already reported a prompt-taken event keeps the hold', () => {
  assert.equal(decideUnprovedEarlier({
    withdrawn: false,
    typedAt: 0,
    now: UNPROVED_EARLIER_TIMEOUT_MS + 1,
    expectsPromptProof: false,
    promptTakenSeen: true
  }), 'hold');
});

test('hookless unproved earlier send releases after two minutes', () => {
  assert.equal(decideUnprovedEarlier({
    withdrawn: false,
    typedAt: 1_000,
    now: 1_000 + UNPROVED_EARLIER_TIMEOUT_MS - 1,
    expectsPromptProof: false,
    promptTakenSeen: false
  }), 'hold');
  assert.equal(decideUnprovedEarlier({
    withdrawn: false,
    typedAt: 1_000,
    now: 1_000 + UNPROVED_EARLIER_TIMEOUT_MS,
    expectsPromptProof: false,
    promptTakenSeen: false
  }), 'release-timeout');
});
