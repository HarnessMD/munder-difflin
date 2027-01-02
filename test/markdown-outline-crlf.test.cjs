'use strict';

/**
 * The IDE outline reads the file exactly as it sits on disk. A markdown file
 * saved with Windows line endings (CRLF) left a trailing `\r` on every line,
 * which no heading pattern accepted, so the outline came back empty.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { markdownOutline } = loadTs('src/shared/markdownOutline.ts');

test('CRLF line endings produce the same outline as LF', () => {
  const lf = '---\ntitle: Weekly review\n---\n# Title\n\n## Setup ##\n\nUsage\n-----\n';
  const crlf = lf.replace(/\n/g, '\r\n');
  const outline = markdownOutline(crlf);
  assert.deepEqual(outline, markdownOutline(lf));
  assert.deepEqual(outline.map((e) => e.text), ['Title', 'Setup', 'Usage']);
});
