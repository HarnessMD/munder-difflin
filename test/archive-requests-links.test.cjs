'use strict';

// runArchiveRequests (src/main/index.ts) files a request by writing a receipt and deleting the original.
// A link in place of the queue, of .done or .failed, of one request or of the receipt must not send that elsewhere.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
const loadTs = require('./load-ts.cjs');

const source = ts.createSourceFile('index.ts', fs.readFileSync(path.join(__dirname, '../src/main/index.ts'), 'utf8'), ts.ScriptTarget.Latest, true);
const text = ['archiveRequestsDir', 'runArchiveRequests'].map((name) => {
  const node = source.statements.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === name);
  assert.ok(node, `production function ${name} must exist`);
  return node.getText(source);
}).join('\n');
const output = ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

function floor(t) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'md-archive-links-'));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const root = path.join(base, 'hive');
  fs.mkdirSync(root);
  const agents = { 'worker-a': { id: 'worker-a', role: 'temp' } };
  const deps = {
    ...fs, join: path.join,
    ...loadTs('src/shared/askedArchive.ts'), ...loadTs('src/main/requestFiles.ts'), ...loadTs('src/shared/tempAgent.ts'),
    ptyToAgent: new Map(), allLiveWebContents: () => [],
    hive: {
      enabled: () => true, root: () => root, registry: () => ({ godId: 'god', agents }), appendLog: () => {},
      setArchived: (id, on) => { agents[id].archived = on; }
    }
  };
  const run = new Function(...Object.keys(deps), `${output}\nreturn runArchiveRequests;`)(...Object.values(deps));
  return { base, queue: path.join(root, 'archive-requests'), agents, run };
}

/** A request old enough to be read. */
function write(file, body = { agent: 'worker-a' }) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(body));
  const old = new Date(Date.now() - 60_000);
  fs.utimesSync(file, old, old);
}
const linkDir = (to, at) => fs.symlinkSync(to, at, process.platform === 'win32' ? 'junction' : 'dir');

test('a plain request in a plain queue is filed under .done', (t) => {
  const h = floor(t);
  write(path.join(h.queue, 'worker-a.json'));
  h.run();
  assert.equal(h.agents['worker-a'].archived, true);
  assert.equal(fs.existsSync(path.join(h.queue, 'worker-a.json')), false);
  assert.equal(fs.readdirSync(path.join(h.queue, '.done')).length, 1);
});

test('a linked queue folder is left alone, and so are the files behind it', (t) => {
  const h = floor(t);
  const outside = path.join(h.base, 'outside');
  write(path.join(outside, 'package.json'), { name: 'mine' });
  linkDir(outside, h.queue);
  h.run();
  assert.deepEqual(fs.readdirSync(outside), ['package.json']);
});

for (const sub of ['.done', '.failed']) {
  test(`a linked ${sub} stops the queue: nothing is written through it`, (t) => {
    const h = floor(t);
    const outside = path.join(h.base, 'outside');
    fs.mkdirSync(outside);
    write(path.join(h.queue, 'worker-a.json'), sub === '.done' ? undefined : []);
    linkDir(outside, path.join(h.queue, sub));
    h.run();
    assert.deepEqual(fs.readdirSync(outside), []);
    assert.equal(fs.existsSync(path.join(h.queue, 'worker-a.json')), true);
  });
}

test('an entry that is not a plain file is skipped', { skip: process.platform === 'win32' && 'file links need a right on Windows' }, (t) => {
  const h = floor(t);
  const outside = path.join(h.base, 'real.json');
  write(outside);
  fs.mkdirSync(path.join(h.queue, 'folder.json'), { recursive: true });
  fs.symlinkSync(outside, path.join(h.queue, 'worker-a.json'));
  h.run();
  assert.equal(h.agents['worker-a'].archived, undefined);
  assert.deepEqual(fs.readdirSync(h.queue).sort(), ['folder.json', 'worker-a.json']);
});

for (const sub of ['.done', '.failed']) {
  for (const kind of ['link', 'file']) {
    const skip = kind === 'link' && process.platform === 'win32' && 'file links need a right on Windows';
    test(`a ${kind} already at the receipt's name in ${sub} is not written to, and the request waits`, { skip }, (t) => {
      const h = floor(t);
      const request = path.join(h.queue, 'worker-a.json');
      write(request, sub === '.done' ? undefined : []);
      const asked = fs.readFileSync(request, 'utf8');
      let now = Date.now();
      t.mock.method(Date, 'now', () => now);
      const receipt = path.join(h.queue, sub, `${now}-worker-a.json`);
      const held = kind === 'link' ? path.join(h.base, 'outside.txt') : receipt;
      fs.mkdirSync(path.dirname(receipt));
      fs.writeFileSync(held, 'mine');
      if (kind === 'link') fs.symlinkSync(held, receipt);

      h.run();
      assert.equal(fs.readFileSync(held, 'utf8'), 'mine');
      assert.equal(fs.readFileSync(request, 'utf8'), asked);

      now += 1;
      h.run();
      assert.equal(fs.existsSync(request), false, 'filed on the next beat, under a new name');
      assert.equal(fs.readdirSync(path.join(h.queue, sub)).length, 2);
      assert.equal(fs.readFileSync(held, 'utf8'), 'mine');
    });
  }
}
