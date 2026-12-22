'use strict';

/**
 * Update notice state model.
 *
 * Releases are source only, so the app never downloads or installs: it names a
 * newer release and opens its page. Two rules are covered here:
 *   1. a re-check must never wipe out the notice of a newer release (the 6h tick
 *      and the manual check both emit `checking` then `not-available`);
 *   2. every state maps to a button that says what it does.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { parseVersion, isNewer, reduceStatus, secondaryUpdateAction, describeUpdate } =
  loadTs('src/shared/updateState.ts');

test('parseVersion accepts v-prefixed and bare semver, rejects junk', () => {
  assert.deepEqual(parseVersion('0.3.6'), [0, 3, 6]);
  assert.deepEqual(parseVersion('v0.3.6'), [0, 3, 6]);
  assert.deepEqual(parseVersion('1.10.2-beta.1'), [1, 10, 2]);
  assert.equal(parseVersion('nightly'), null);
  assert.equal(parseVersion(''), null);
});

test('isNewer compares numerically, not lexically', () => {
  assert.equal(isNewer('0.3.6', '0.3.5'), true);
  assert.equal(isNewer('v0.3.6', '0.3.5'), true);
  // The one a string compare gets wrong: '0.3.10' < '0.3.9' lexically.
  assert.equal(isNewer('0.3.10', '0.3.9'), true);
  assert.equal(isNewer('0.3.5', '0.3.6'), false);
  assert.equal(isNewer('0.3.6', '0.3.6'), false);
  assert.equal(isNewer('garbage', '0.3.6'), false);
});

const available = (version) => ({
  state: 'available', version, url: `https://github.com/HarnessMD/munder-difflin/releases/tag/v${version}`
});

test('a re-check never clobbers the notice of a newer release', () => {
  const found = available('0.3.7');
  // The 6h tick: checking, then not-available. Both must lose to the notice.
  assert.deepEqual(reduceStatus(found, { state: 'checking' }), found);
  assert.deepEqual(reduceStatus(found, { state: 'not-available' }), found);
  // A transient network error mid-session must not drop the button.
  assert.deepEqual(reduceStatus(found, { state: 'error', message: 'ETIMEDOUT' }), found);
  // "Check again" stays on offer beside it, and only there.
  assert.equal(secondaryUpdateAction(found), 'check');
  assert.equal(secondaryUpdateAction({ state: 'not-available' }), null);
});

test('a check moves forward to the release it found', () => {
  let s = reduceStatus(null, { state: 'checking' });
  assert.equal(s.state, 'checking');
  s = reduceStatus(s, available('0.3.7'));
  assert.equal(s.state, 'available');
  // The same release named again, now with its notes, replaces the first.
  s = reduceStatus(s, { ...available('0.3.7'), notes: 'New.' });
  assert.equal(s.notes, 'New.');
});

test('a genuinely newer release supersedes the one already named', () => {
  assert.deepEqual(reduceStatus(available('0.3.7'), available('0.3.8')), available('0.3.8'));
});

test('every actionable state offers the action its label promises', () => {
  const check = (status, expected) => {
    const v = describeUpdate(status, '0.3.6');
    assert.equal(v.action, expected.action, `action for ${status ? status.state : 'null'}`);
    if ('label' in expected) assert.equal(v.label, expected.label);
    if ('busy' in expected) assert.equal(v.busy, expected.busy);
  };

  // Idle / up-to-date: version only, but still clickable to check on demand —
  // the whole point of the founder's "tell me and let me trigger it" ask.
  check(null, { action: 'check', label: null, busy: false });
  check({ state: 'idle' }, { action: 'check', label: null });
  check({ state: 'not-available' }, { action: 'check', label: 'latest' });

  check({ state: 'checking' }, { action: 'none', busy: true });
  check(available('0.3.7'), { action: 'open-release', label: 'v0.3.7 available', busy: false });
  // A release that is not newer than the running build asks for nothing.
  check(available('0.3.6'), { action: 'check', label: null });
  check({ state: 'error', message: 'boom' }, { action: 'check' });
});

test('the underlying failure reaches the tooltip instead of being swallowed', () => {
  // This is the regression guard for the v0.3.4-0.3.6 bug: the real error was
  // caught and dropped, leaving "open the releases page" with no explanation.
  const err = describeUpdate({ state: 'error', message: 'Cannot set properties of undefined' }, '0.3.6');
  assert.match(err.title, /Cannot set properties of undefined/);
});

// ---------------------------------------------------------------------------
// Settings → General "Updates" block (v0.3.9)
//
// The toolbar chip stays silent when nothing is happening, which is right for a
// chip and useless for someone who opened Settings *to ask*. These lock in the
// two things that make the block worth having: every state says something, and
// the states you can act on hand you a button that names the action.
// ---------------------------------------------------------------------------

const { describeUpdateSettings } = loadTs('src/shared/updateState.ts');

test('every update state produces a headline and a sentence', () => {
  const states = [
    null,
    { state: 'idle' },
    { state: 'checking' },
    { state: 'not-available' },
    available('0.4.0'),
    { state: 'just-updated', version: '0.3.9' },
    { state: 'error', message: 'ENOTFOUND github.com' }
  ];
  for (const s of states) {
    const v = describeUpdateSettings(s, '0.3.9');
    assert.ok(v.headline.length > 0, `no headline for ${s?.state ?? 'null'}`);
    assert.ok(v.detail.length > 0, `no detail for ${s?.state ?? 'null'}`);
  }
});

test('idle and up-to-date both offer a check, and say which version you are on', () => {
  const idle = describeUpdateSettings({ state: 'idle' }, '0.3.9');
  assert.equal(idle.action, 'check');
  assert.match(idle.button, /check for updates/i);
  assert.match(idle.headline, /0\.3\.9/);

  const latest = describeUpdateSettings({ state: 'not-available' }, '0.3.9');
  assert.equal(latest.action, 'check');
  assert.match(latest.headline, /0\.3\.9 is the latest/i);
  assert.match(latest.detail, /up to date/i);
});

test('a newer release offers its page, and says it is built from source', () => {
  const found = describeUpdateSettings(available('0.4.0'), '0.3.9');
  assert.equal(found.action, 'open-release');
  assert.match(found.button, /open release page/i);
  assert.equal(found.tone, 'ready');
  assert.match(found.headline, /0\.4\.0/);
  assert.match(found.detail, /source/);
});

test('a check in flight has no button to press', () => {
  const v = describeUpdateSettings({ state: 'checking' }, '0.3.9');
  assert.equal(v.button, null);
  assert.equal(v.action, 'none');
  assert.equal(v.busy, true);
});

test('failures reach Settings verbatim, same as the tooltip', () => {
  const err = describeUpdateSettings({ state: 'error', message: 'ENOTFOUND github.com' }, '0.3.9');
  assert.match(err.detail, /ENOTFOUND github\.com/);
  assert.equal(err.action, 'check');
});

test('just-updated is quiet on the badge and loses to a newer available release', () => {
  const v = describeUpdate({ state: 'just-updated', version: '0.4.5' }, '0.4.5');
  assert.equal(v.label, 'latest');
  const next = reduceStatus(
    { state: 'just-updated', version: '0.4.5' },
    available('0.4.6')
  );
  assert.equal(next.state, 'available');
});
