/**
 * The pure helpers behind the Chat tab (src/renderer/src/components/chatModel.ts):
 * which messages skip Markdown, what their preview shows, the row ids the
 * height cache is keyed by, and the poll comparison that avoids re-rendering.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  LONG_MESSAGE_CHARS, PREVIEW_CHARS, isLongMessage, previewOf, sizeLabel, chatRowIds, sameChat
} = loadTs('src/renderer/src/components/chatModel.ts');

const msg = (role, text, ts) => ({ role, text, ts });

test('a pasted blob is long, an ordinary reply is not', () => {
  assert.equal(isLongMessage('x'.repeat(LONG_MESSAGE_CHARS)), false);
  assert.equal(isLongMessage('x'.repeat(LONG_MESSAGE_CHARS + 1)), true);
  assert.equal(isLongMessage(JSON.stringify({ data: Array.from({ length: 5000 }, (_, i) => ({ i })) })), true);
});

test('the preview is short, ends with an ellipsis, and prefers a line break', () => {
  const lines = Array.from({ length: 400 }, (_, i) => `line ${i} ${'.'.repeat(20)}`).join('\n');
  const p = previewOf(lines);
  assert.ok(p.length <= PREVIEW_CHARS + 1, `preview is ${p.length} chars`);
  assert.ok(p.endsWith('…'));
  const body = p.slice(0, -1);
  assert.ok(lines.startsWith(body), 'the preview is the start of the message');
  assert.equal(lines[body.length], '\n', 'cut at the end of a line, not mid-line');
  // One unbroken line (a minified JSON paste) is cut at the limit.
  assert.equal(previewOf('y'.repeat(50000)).length, PREVIEW_CHARS + 1);
  assert.equal(previewOf('short'), 'short');
});

test('sizes read the way the button shows them', () => {
  assert.equal(sizeLabel('x'.repeat(492 * 1024)), '492 KB');
  assert.equal(sizeLabel('x'.repeat(10)), '1 KB');
  assert.equal(sizeLabel('x'.repeat(3 * 1024 * 1024)), '3.0 MB');
});

test('row ids survive the window sliding and stay unique', () => {
  const a = msg('user', 'hi', 1);
  const b = msg('assistant', 'hello', 2);
  const c = msg('user', 'again', 3);
  const [, idB, idC] = chatRowIds([a, b, c]);
  // The oldest turn drops off the front: the others keep their ids.
  assert.deepEqual(chatRowIds([b, c]), [idB, idC]);
  // Two turns with the same time, role and length still get different ids.
  const twins = chatRowIds([msg('user', 'aa', 5), msg('user', 'bb', 5)]);
  assert.equal(new Set(twins).size, 2);
});

test('a poll that found nothing new is recognised, anything else is not', () => {
  const shown = [msg('user', 'q', 1), msg('assistant', 'a', 2)];
  const same = shown.map((m) => ({ ...m }));   // what IPC hands back: equal, not identical
  assert.equal(sameChat(shown, same), true);
  assert.equal(sameChat(shown, [...same, msg('user', 'next', 3)]), false);
  assert.equal(sameChat(shown, [same[1], msg('user', 'next', 3)]), false);
  assert.equal(sameChat(undefined, []), false, 'the first answer always renders');
  assert.equal(sameChat(null, null), true);
  assert.equal(sameChat([], null), false);
  assert.equal(sameChat([], []), true);
});
