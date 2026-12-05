const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { HookProofRecord } = loadTs('src/main/hookProof.ts');

test('a mixed permission and idle notification opens the ask without a type', () => {
  const proof = new HookProofRecord(() => 1_000);
  proof.note('alice', 'Notification', undefined, { message: 'Permission required — waiting for your input' });
  assert.equal(proof.askOpen('alice'), true);
});

test('a permission_prompt opens the ask despite idle wording', () => {
  const proof = new HookProofRecord(() => 1_000);
  proof.note('alice', 'Notification', undefined, {
    message: 'Claude is waiting for your input',
    notificationType: 'permission_prompt'
  });
  assert.equal(proof.askOpen('alice'), true);
});

test('a quiet notification without a type does not open the ask', () => {
  const proof = new HookProofRecord(() => 1_000);
  proof.note('alice', 'Notification', undefined, { message: 'Claude is waiting for your input' });
  assert.equal(proof.askOpen('alice'), false);
});

test('an idle_prompt does not open the ask despite permission wording', () => {
  const proof = new HookProofRecord(() => 1_000);
  proof.note('alice', 'Notification', undefined, {
    message: 'Permission required — waiting for your input',
    notificationType: 'idle_prompt'
  });
  assert.equal(proof.askOpen('alice'), false);
});

test('approval wording opens the ask without a type', () => {
  const proof = new HookProofRecord(() => 1_000);
  proof.note('alice', 'Notification', undefined, { message: 'Tool use needs approval' });
  assert.equal(proof.askOpen('alice'), true);
});

test('a quiet notification leaves an ask open until PostToolUse closes it', () => {
  let now = 1_000;
  const proof = new HookProofRecord(() => now);
  proof.note('alice', 'Notification', undefined, { message: 'Permission required' });
  assert.equal(proof.askOpen('alice'), true);
  now += 1_000;
  proof.note('alice', 'Notification', undefined, { message: 'Claude is waiting for your input' });
  assert.equal(proof.askOpen('alice'), true);
  now += 1_000;
  proof.note('alice', 'PostToolUse');
  assert.equal(proof.askOpen('alice'), false);
});

test('non-string message and notificationType values never throw', () => {
  for (const message of [123, {}, null]) {
    for (const notificationType of [123, {}, null]) {
      const proof = new HookProofRecord(() => 1_000);
      assert.doesNotThrow(() => proof.note('alice', 'Notification', undefined, { message, notificationType }));
      assert.equal(proof.askOpen('alice'), false);
    }
  }
});

test('a past-tense report with idle wording does not open the ask', () => {
  // Nothing closes an ask on an idle agent, so a false open would hold every send while the screen is unreadable.
  const proof = new HookProofRecord(() => 1_000);
  proof.note('alice', 'Notification', undefined, { message: 'Changes approved — waiting for your input' });
  assert.equal(proof.askOpen('alice'), false);
});
