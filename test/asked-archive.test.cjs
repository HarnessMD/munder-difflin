'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const loadTs = require('./load-ts.cjs');

const loadArchive = () => loadTs('src/shared/askedArchive.ts');

test('archive requests use the shared hive queue and byte bound', () => {
  const { ARCHIVE_REQUESTS_DIR, ARCHIVE_REQUEST_MAX_BYTES } = loadArchive();
  assert.equal(ARCHIVE_REQUESTS_DIR, 'archive-requests');
  assert.equal(ARCHIVE_REQUEST_MAX_BYTES, 64 * 1024);
});

test('a request names a worker by field or filename and bounds its reason', () => {
  const { parseArchiveRequest } = loadArchive();
  assert.deepEqual(parseArchiveRequest({ reason: '  lost\n session  ' }, 'worker-run-1.json'), {
    ok: true,
    agent: 'worker-run-1',
    reason: 'lost session'
  });
  assert.deepEqual(parseArchiveRequest({ agent: 'worker-run-2', reason: 'x'.repeat(400) }, 'ignored.json'), {
    ok: true,
    agent: 'worker-run-2',
    reason: 'x'.repeat(300)
  });
  assert.equal(parseArchiveRequest([], 'worker-run-1.json').ok, false);
  assert.equal(parseArchiveRequest({}, '../outside.json').ok, false);
});

test('only a known, non-live temporary worker can be archived', () => {
  const { archiveRequestRefusal } = loadArchive();
  assert.equal(archiveRequestRefusal({ isGod: false, known: true, isTemp: true, live: false }), null);
  assert.equal(
    archiveRequestRefusal({ isGod: false, known: true, isTemp: true, live: true }),
    'This temp still has a live terminal.'
  );
  assert.equal(
    archiveRequestRefusal({ isGod: false, known: true, isTemp: false, live: false }),
    'Only temporary workers can be archived by this request.'
  );
  assert.equal(
    archiveRequestRefusal({ isGod: true, known: true, isTemp: false, live: false }),
    'The orchestrator cannot archive itself.'
  );
  assert.equal(
    archiveRequestRefusal({ isGod: false, known: false, isTemp: true, live: false }),
    'No agent on the floor has this id.'
  );
});

test('main consumes archive requests on the always-on beat', () => {
  const source = fs.readFileSync('src/main/index.ts', 'utf8');
  const beat = source.split('\n').find((line) => line.includes('codexSizeTimer = setInterval('));
  assert.ok(beat, 'the main process always-on beat is present');
  assert.match(beat, /runArchiveRequests\(\)/);
});
