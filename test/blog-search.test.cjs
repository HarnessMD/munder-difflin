// The blog's search (blog/src/assets/corkboard/search.js): what a query finds, in what order, and what it does with typing mistakes.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

// Run as the page would run it, with a module object to hand its helpers back instead of a window to act on.
const S = (() => {
  const module = { exports: {} };
  vm.runInNewContext(readFileSync(join(__dirname, '..', 'blog/src/assets/corkboard/search.js'), 'utf8'), { module });
  return module.exports;
})();

const post = (u, t, k = [], h = [], d = '') => ({ u, t, d, k, h, c: 'Guides', p: '1 Dec 2026' });
const index = S.prepare([
  post('agent-tools-today-2026-12-01', 'Agent Tools Today: Claude Code', ['claude code']),
  post('worktrees', 'Git worktrees for agents', ['git worktrees'], ['How does Claude Code use them?']),
  post('claude-code-cost', 'How Much Does Claude Code Cost?', ['claude code pricing']),
  post('claude-code', 'What Is Claude Code?', ['claude code']),
  post('opus', 'Claude Opus 5.6: what is new', ['claude opus 5.6']),
  post('chatgpt-work', 'ChatGPT Work, explained', ['chatgpt work']),
  post('gta-6', 'GTA 6 release date', ['gta 6']),
  post('theme', 'Make an office theme', ['office theme'], [], 'A café look, step by step.'),
]);
const found = (q) => { const r = S.search(index, q); return { kind: r.kind, total: r.total, urls: Array.from(r.items, (p) => p.u) }; };

test('every word must be there, and the post about the phrase itself comes first', () => {
  const r = found('Claude Code');
  assert.equal(r.kind, 'all');
  assert.equal(r.urls[0], 'claude-code');
  assert.deepEqual([...r.urls].sort(), ['agent-tools-today-2026-12-01', 'claude-code', 'claude-code-cost', 'worktrees']);
  assert.deepEqual(found('what is claude code pricing').urls, ['claude-code-cost']);
});

test('a version keeps its dot, and accents and capitals do not matter', () => {
  assert.deepEqual(found('OPUS 5.6').urls, ['opus']);
  assert.deepEqual(found('cafe').urls, ['theme']);
});

test('split, glued and plural words find the way the posts write them', () => {
  assert.deepEqual(found('chat gpt').urls, ['chatgpt-work']);
  assert.deepEqual(found('gta6').urls, ['gta-6']);
  assert.deepEqual(found('themes').urls, ['theme']);
});

test('a typing mistake is corrected and named', () => {
  const r = S.search(index, 'cladue opus');
  assert.equal(r.kind, 'fixed');
  assert.deepEqual(Array.from(r.words), ['claude', 'opus']);
  assert.equal(r.items[0].u, 'opus');
});

test('when no post has all the words, the closest are shown and marked so', () => {
  assert.equal(found('worktrees zeppelin').kind, 'some');
  assert.deepEqual(found('worktrees zeppelin').urls, ['worktrees']);
});

test('nothing found, or nothing to look for, gives no posts', () => {
  assert.deepEqual(found('zzzzqq'), { kind: 'none', total: 0, urls: [] });
  assert.deepEqual(found(' . '), { kind: 'none', total: 0, urls: [] });
});
