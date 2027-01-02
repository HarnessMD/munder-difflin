'use strict';
// `hive:textSearch`: the memory tab's TEXT SEARCH box and the voice get_memory
// fallback. The search runs on a real HiveManager with a temp hive; one test
// checks that main registers it.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');
const { searchHiveText, isMissingFileError, TEXT_SEARCH_PER_FILE } = loadTs('src/main/hiveTextSearch.ts');

const repo = path.resolve(__dirname, '..');
const source = (rel) => fs.readFileSync(path.join(repo, rel), 'utf8');

function floor(t, prefix = 'md-text-search-') {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  const hive = new HiveManager(() => home);
  t.after(() => removeHive(home, hive));
  const root = path.join(home, 'hive');
  fs.mkdirSync(path.join(root, 'agents'), { recursive: true });
  const write = (rel, text) => {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  };
  const ledger = (rel, tasks) => write(rel, JSON.stringify({ tasks }, null, 2));
  return { home, hive, root, write, ledger };
}

const card = (id, title, extra = {}) => ({ id, title, status: 'todo', dependsOn: [], priority: 1, createdAt: '2026-12-01T00:00:00Z', ...extra });

test('T1: board, tasks and memory all match, with the sources the callers read', async (t) => {
  const f = floor(t);
  f.write('board.md', '# Board\n\n- Ship the AURORA checklist by Friday.\n');
  f.ledger('tasks.json', [card('MD-1', 'Draft the aurora release notes')]);
  f.write('agents/pam/memory.md', '# Memory\n\n- Aurora uses the staging bucket.\n');

  const res = await searchHiveText(f.hive, 'Aurora');
  assert.equal(res.ok, true);
  assert.deepEqual(res.results, [
    { source: 'board.md', excerpt: '- Ship the AURORA checklist by Friday.' },
    { source: 'tasks.json', excerpt: '"title": "Draft the aurora release notes",' },
    { source: 'pam/memory.md', excerpt: '- Aurora uses the staging bucket.' }
  ]);
});

test('T2: an archived agent\'s memory is searched too', async (t) => {
  const f = floor(t);
  await f.hive.ensureAgent({ id: 'worker-jim', name: 'Jim', provider: 'claude', cwd: f.home });
  f.hive.setArchived('worker-jim', true);
  assert.equal(f.hive.registry().agents['worker-jim'].archived, true, 'the agent really is archived');
  fs.appendFileSync(path.join(f.root, 'agents', 'worker-jim', 'memory.md'), '\n- The printer code is 4471.\n');

  const res = await searchHiveText(f.hive, 'printer code');
  assert.deepEqual(res.results, [{ source: 'worker-jim/memory.md', excerpt: '- The printer code is 4471.' }]);
});

test('T3: case is ignored and the query is plain text, with 40 characters each side', async (t) => {
  const f = floor(t);
  f.write('board.md', [
    'Price is $5.00 (approx) [draft] {v2} a|b c*d ^e? \\path/',
    'Version 5x00 build',
    '中文搜尋測試：記憶分頁',
    `${'a'.repeat(50)}MATCH${'b'.repeat(50)}`
  ].join('\n'));

  assert.equal((await searchHiveText(f.hive, 'PRICE')).results.length, 1, 'case is ignored');
  for (const q of ['$5.00 (approx)', '[draft]', '{v2}', 'a|b', 'c*d', '^e?', '\\path/']) {
    assert.equal((await searchHiveText(f.hive, q)).results.length, 1, `${q} matches literally`);
  }
  const dot = (await searchHiveText(f.hive, '5.00')).results;
  assert.deepEqual(dot.map((r) => r.excerpt.slice(0, 5)), ['Price'], 'a dot is not a wildcard: 5x00 does not match');
  assert.equal((await searchHiveText(f.hive, '記憶分頁')).results[0].excerpt, '中文搜尋測試：記憶分頁');
  assert.equal((await searchHiveText(f.hive, 'match')).results[0].excerpt, `${'a'.repeat(40)}MATCH${'b'.repeat(40)}`);
  assert.equal((await searchHiveText(f.hive, '  price  ')).results.length, 1, 'the query is trimmed');
});

test('T4: tasks.json is searched line by line, as raw JSON', async (t) => {
  const f = floor(t);
  f.ledger('tasks.json', [card('MD-1', 'Build the repo', { description: 'Clone it to C:\\D\\repo first' })]);
  assert.deepEqual((await searchHiveText(f.hive, 'MD-1')).results, [{ source: 'tasks.json', excerpt: '"id": "MD-1",' }]);
  assert.equal((await searchHiveText(f.hive, 'C:\\\\D\\\\repo')).results.length, 1, 'the path as the file holds it');
});

test('T5: the first 3 hits of each file are kept, in file order', async (t) => {
  const f = floor(t);
  f.write('board.md', Array.from({ length: 10 }, (_, i) => `cap line ${i}`).join('\n'));
  f.write('agents/pam/memory.md', 'cap 1\ncap 2\ncap 3\ncap 4\n');
  const res = await searchHiveText(f.hive, 'cap');
  assert.deepEqual(res.results.filter((r) => r.source === 'board.md').map((r) => r.excerpt), ['cap line 0', 'cap line 1', 'cap line 2']);
  assert.deepEqual(res.results.filter((r) => r.source === 'pam/memory.md').map((r) => r.excerpt), ['cap 1', 'cap 2', 'cap 3']);
  assert.equal(TEXT_SEARCH_PER_FILE, 3);
});

test('T6: an empty query or no hive answers ok: false; a long query is searched', async (t) => {
  const f = floor(t);
  for (const q of [undefined, null, 42, {}, '', '   ']) {
    assert.deepEqual(await searchHiveText(f.hive, q), { ok: false, results: [] });
  }
  assert.deepEqual(await searchHiveText(new HiveManager(() => null), 'x'), { ok: false, results: [] });
  const long = 'y'.repeat(5000);
  f.write('board.md', `${long}\n`);
  assert.equal((await searchHiveText(f.hive, long)).results.length, 1, 'no length limit');
});

test('T7: a missing file is skipped; one that is there but unreadable stops the search', async (t) => {
  const f = floor(t);
  assert.deepEqual(await searchHiveText(f.hive, 'anything'), { ok: true, results: [] }, 'an empty hive has nothing to match');
  fs.rmSync(path.join(f.root, 'agents'), { recursive: true });
  assert.deepEqual(await searchHiveText(f.hive, 'anything'), { ok: true, results: [] }, 'no agents folder yet is normal');

  // agents is a file: listing it fails, so the search rejects.
  fs.writeFileSync(path.join(f.root, 'agents'), 'not a folder');
  f.write('board.md', 'anything here');
  await assert.rejects(searchHiveText(f.hive, 'anything'), { code: 'ENOTDIR' });
  fs.rmSync(path.join(f.root, 'agents'));

  // A folder where memory.md should be: reading it fails on Windows, macOS and
  // Linux, and the hit on the board does not turn that into a success.
  fs.mkdirSync(path.join(f.root, 'agents', 'pam', 'memory.md'), { recursive: true });
  await assert.rejects(searchHiveText(f.hive, 'anything'), (error) => error.code !== 'ENOENT' && error.code !== 'ENOTDIR');
});

test('T7b: an error from the hive stops the search', async () => {
  await assert.rejects(searchHiveText({ root() { throw new Error('config broke'); } }, 'x'), /config broke/);
});

test('T8: a damaged tasks.json is still searched as text', async (t) => {
  const f = floor(t);
  f.write('tasks.json', '{ "tasks": [ {"id": "MD-1", "title": "torn');
  assert.deepEqual(await searchHiveText(f.hive, 'torn'), { ok: true, results: [{ source: 'tasks.json', excerpt: '{ "tasks": [ {"id": "MD-1", "title": "torn' }] });
});

test('T9: a hive path with spaces works', async (t) => {
  const f = floor(t, 'md text search with spaces ');
  f.write('agents/pam/memory.md', '- spaced out note');
  assert.equal((await searchHiveText(f.hive, 'spaced out')).results[0].source, 'pam/memory.md');
});

test('T10: main registers hive:textSearch with the search module', () => {
  const main = source('src/main/index.ts');
  assert.match(main, /import \{ searchHiveText \} from '\.\/hiveTextSearch';/);
  assert.match(main, /ipcMain\.handle\(\s*'hive:textSearch',\s*\(\w+, (\w+)(: unknown)?\) => searchHiveText\(hive, \1\)\s*\)/);
  assert.doesNotMatch(main, /^\s*\/\/.*ipcMain\.handle\('hive:textSearch'/m, 'not commented out');
  assert.match(source('src/preload/index.ts'), /ipcRenderer\.invoke\('hive:textSearch', q\)/, 'the channel the preload calls');
});

test('T12: archived tasks are not searched', async (t) => {
  const f = floor(t);
  f.ledger('tasks.json', [card('MD-2', 'Reopened venue booking')]);
  f.ledger('tasks-archive.json', [card('MD-3', 'Old venue contract signed', { status: 'done' })]);
  const res = await searchHiveText(f.hive, 'venue');
  assert.deepEqual(res.results, [{ source: 'tasks.json', excerpt: '"title": "Reopened venue booking",' }]);
  assert.deepEqual(await searchHiveText(f.hive, 'contract'), { ok: true, results: [] });
});

test('T13: files beside the agent folders are skipped; only a missing path counts as missing', async (t) => {
  const f = floor(t);
  f.write('agents/.DS_Store', 'finder junk');
  f.write('agents/notes.txt', 'loose file');
  f.write('agents/pam/memory.md', '- a note');
  assert.deepEqual(await searchHiveText(f.hive, 'note'), { ok: true, results: [{ source: 'pam/memory.md', excerpt: '- a note' }] });

  // Only a missing path is skipped: a permission or I/O error is a failure.
  assert.equal(isMissingFileError(Object.assign(new Error('x'), { code: 'ENOTDIR' })), true);
  assert.equal(isMissingFileError(Object.assign(new Error('x'), { code: 'ENOENT' })), true);
  for (const code of ['EACCES', 'EPERM', 'EIO', 'EISDIR']) {
    assert.equal(isMissingFileError(Object.assign(new Error('x'), { code })), false, code);
  }
  assert.equal(isMissingFileError(null), false);
});
