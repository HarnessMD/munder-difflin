'use strict';

/**
 * The pty close path (src/main/pty.ts).
 *
 * node-pty 1.1.0 writes with fs.write(fd) and retries on EAGAIN; its dispose()
 * only clears a waiting retry, so a write already in the thread pool can land on
 * a closed fd number that a newer terminal has already taken. On macOS that
 * parks a libuv write lock and the next main-thread write waits forever — the
 * whole app freezes. dropPendingPtyWrites() drains the queue and defers the
 * close until the in-flight write returns; forceClosePty() is the close.
 *
 * Nothing here spawns a process. Both functions operate on the pty object they
 * are handed, so the contracts are testable with a fake. node-pty is still
 * imported eagerly by the module, and the installed binding is rebuilt for
 * Electron's ABI, so it is stubbed before the module loads.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const ptyPath = require.resolve('node-pty');
require.cache[ptyPath] = {
  id: ptyPath,
  filename: ptyPath,
  loaded: true,
  exports: {
    spawn() {
      throw new Error('this suite must never spawn a pty');
    }
  }
};

const { dropPendingPtyWrites, forceClosePty } = loadTs('src/main/pty.ts');

function writeStream(queue, immediate) {
  const ws = {
    _writeQueue: queue,
    _processWriteQueue() {},
    calls: 0
  };
  if (immediate !== undefined) ws._writeImmediate = immediate;
  return ws;
}

test('a pty without a write stream closes immediately', () => {
  assert.equal(dropPendingPtyWrites({}), null);
});

test('an empty write queue closes immediately', () => {
  const ws = writeStream([]);
  assert.equal(dropPendingPtyWrites({ _writeStream: ws }), null);
});

test('an in-flight write is drained and the close waits for it', () => {
  const ws = writeStream(['typed text']);
  let closed = false;

  const afterWrite = dropPendingPtyWrites({ _writeStream: ws });
  assert.equal(typeof afterWrite, 'function', 'the close must be deferred');
  assert.equal(ws._writeQueue.length, 0, 'unsent input must not land after the fd closes');

  afterWrite(() => { closed = true; });
  assert.equal(closed, false, 'the close must not run before the write returns');

  ws._processWriteQueue();
  assert.equal(closed, true);
});

test('the deferred close runs once even if node-pty signals twice', () => {
  const ws = writeStream(['typed text']);
  let closes = 0;
  const afterWrite = dropPendingPtyWrites({ _writeStream: ws });

  afterWrite(() => { closes += 1; });
  ws._processWriteQueue();
  ws._processWriteQueue();

  assert.equal(closes, 1);
});

test('a retry already waiting on dispose does not defer the close', () => {
  const ws = writeStream(['typed text'], {});
  assert.equal(dropPendingPtyWrites({ _writeStream: ws }), null);
  assert.equal(ws._writeQueue.length, 0);
});

test('Windows never calls destroy: node-pty would re-run the kill', () => {
  let destroyed = 0;
  const ws = writeStream(['typed text']);
  const proc = { _writeStream: ws, destroy: () => { destroyed += 1; } };

  forceClosePty(proc, 'win32');

  assert.equal(destroyed, 0);
  assert.equal(ws._writeQueue.length, 1, 'Windows must not touch the queue either');
});

test('a close with no pending write destroys at once', () => {
  let destroyed = 0;
  forceClosePty({ destroy: () => { destroyed += 1; } }, 'linux');
  assert.equal(destroyed, 1);
});

test('a close with a write in flight waits for it, then destroys', () => {
  let destroyed = 0;
  const ws = writeStream(['typed text']);
  const proc = { _writeStream: ws, destroy: () => { destroyed += 1; } };

  forceClosePty(proc, 'linux');
  assert.equal(destroyed, 0, 'the fd must stay open while the write is in the pool');

  ws._processWriteQueue();
  assert.equal(destroyed, 1);
});