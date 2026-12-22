'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { readPlainText } = loadTs('src/main/readPlainText.ts');

function tmp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-plain-text-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('a regular file up to the limit is read whole, one over it is not', (t) => {
  const f = path.join(tmp(t), 'settings.json');
  fs.writeFileSync(f, 'é'.repeat(8));
  assert.equal(readPlainText(f, 16), 'é'.repeat(8));
  assert.equal(readPlainText(f, 15), null);
  fs.writeFileSync(f, '');
  assert.equal(readPlainText(f), '');
});

test('nothing there and a folder are null', (t) => {
  const dir = tmp(t);
  assert.equal(readPlainText(path.join(dir, 'missing.json')), null);
  assert.equal(readPlainText(dir), null);
});

test('a link to a regular file is read', { skip: process.platform === 'win32' && 'file links need a right on Windows' }, (t) => {
  const dir = tmp(t);
  fs.writeFileSync(path.join(dir, 'real.json'), '{}');
  fs.symlinkSync('real.json', path.join(dir, 'settings.json'));
  assert.equal(readPlainText(path.join(dir, 'settings.json')), '{}');
});

// In a child with a time limit: a read that parks would hang this file too.
test('a pipe nobody writes to is null and does not wait', { skip: process.platform === 'win32' && 'no mkfifo' }, (t) => {
  const pipe = path.join(tmp(t), 'settings.json');
  execFileSync('mkfifo', [pipe]);
  const r = spawnSync(process.execPath, ['-e',
    `process.stdout.write(String(require(${JSON.stringify(path.join(__dirname, 'load-ts.cjs'))})('src/main/readPlainText.ts').readPlainText(process.argv[1])))`, pipe
  ], { encoding: 'utf8', timeout: 15_000 });
  assert.equal(r.signal, null, 'the read waited on the pipe');
  assert.equal(r.stdout.trim(), 'null', r.stderr);
});

test('the recurring Qwen settings read uses it', () => {
  const index = fs.readFileSync(path.join(__dirname, '../src/main/index.ts'), 'utf8');
  const at = index.indexOf('function readQwenSettings(');
  assert.ok(at > 0);
  const body = index.slice(at, index.indexOf('\n}\n', at));
  assert.match(body, /readPlainText\(file\)/);
  assert.doesNotMatch(body, /readFileSync/);
});
