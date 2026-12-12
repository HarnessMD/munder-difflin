'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  CODEX_EMPTY_PROMPT_ROW,
  codexScreenVerdict,
  codexComposerHoldsOurs
} = loadTs('src/shared/codexScreen.ts');

function screenWithComposer(composerLines, footer = ['? for shortcuts']) {
  return [
    '│ >_ OpenAI Codex (v0.172.0)',
    '│ model: gpt-5',
    '╰────────',
    '',
    ...composerLines,
    '',
    ...footer
  ];
}

test('empty Codex prompt allows typing', () => {
  const lines = screenWithComposer([CODEX_EMPTY_PROMPT_ROW]);
  assert.equal(codexScreenVerdict(lines, 'type').ok, true);
  assert.equal(codexComposerHoldsOurs(lines, 'hello'), false);
});

test('non-empty Codex prompt blocks a fresh type', () => {
  const lines = screenWithComposer(['› please review the PR', 'and summarize risks']);
  assert.deepEqual(codexScreenVerdict(lines, 'type', 'other text'), {
    ok: false,
    reason: 'the codex prompt is not empty'
  });
});

test('our text already in the composer presses instead of retyping (#978)', () => {
  const body = 'please review the PR carefully and summarize the merge risks for main';
  const lines = screenWithComposer([`› ${body}`]);
  assert.equal(codexComposerHoldsOurs(lines, body), true);
  assert.equal(codexScreenVerdict(lines, 'press', body).ok, true);
  // A different message must not steal the Enter.
  assert.equal(codexScreenVerdict(lines, 'press', 'totally different prompt').ok, false);
});

test('wrapped composer still counts as ours for press', () => {
  const body = 'A'.repeat(80) + ' finalize the rollout checklist';
  const lines = screenWithComposer(['› ' + body.slice(0, 40), body.slice(40)]);
  assert.equal(codexComposerHoldsOurs(lines, body), true);
  assert.equal(codexScreenVerdict(lines, 'press', body).ok, true);
});
