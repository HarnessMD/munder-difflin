'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const EventEmitter = require('node:events');
const loadTs = require('./load-ts.cjs');

const { showWhenReady, SHOW_AFTER_LOAD_MS, SHOW_AT_LATEST_MS } = loadTs('src/main/windowFirstShow.ts');

const ERR_ABORTED = -3;
const ERR_REFUSED = -102;

/** A window made with `show: false`, on a clock the test moves. `shows` counts every show(). */
function hiddenWindow(t, onFallback = () => {}) {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const page = new EventEmitter();
  const win = Object.assign(new EventEmitter(), {
    webContents: page,
    shows: 0,
    destroyed: false,
    isDestroyed: () => win.destroyed,
    show: () => { win.shows++; win.emit('show'); }
  });
  const records = [];
  showWhenReady(win, (info) => { records.push(info); onFallback(); });
  return {
    win,
    records,
    wait: (ms) => t.mock.timers.tick(ms),
    loaded: () => page.emit('did-finish-load'),
    replaced: () => page.emit('did-navigate'),
    died: () => page.emit('render-process-gone'),
    failed: (code, isMainFrame = true) => page.emit('did-fail-load', {}, code, '', '', isMainFrame)
  };
}

test('ready-to-show shows the window once, and nothing is recorded', (t) => {
  const w = hiddenWindow(t);
  w.win.emit('ready-to-show');
  w.loaded();
  w.wait(SHOW_AT_LATEST_MS * 2);
  assert.equal(w.win.shows, 1);
  assert.deepEqual(w.records, []);
});

test('a loaded page that never gets ready-to-show is shown after a short wait (#1090)', (t) => {
  const w = hiddenWindow(t);
  w.wait(200);
  w.loaded();
  w.wait(SHOW_AFTER_LOAD_MS - 1);
  assert.equal(w.win.shows, 0);
  w.wait(1);
  assert.equal(w.win.shows, 1);
  assert.deepEqual(w.records, [{ why: 'after-load', sinceCreateMs: 200 + SHOW_AFTER_LOAD_MS, sinceLoadMs: SHOW_AFTER_LOAD_MS, loadError: null }]);
  // The show is what lets the late event through: it must not show the window again.
  w.win.emit('ready-to-show');
  w.wait(SHOW_AT_LATEST_MS);
  assert.equal(w.win.shows, 1);
});

test('a page that never loads is shown at the latest', (t) => {
  const w = hiddenWindow(t);
  w.wait(SHOW_AT_LATEST_MS - 1);
  assert.equal(w.win.shows, 0);
  w.wait(1);
  assert.equal(w.win.shows, 1);
  assert.deepEqual(w.records, [{ why: 'at-latest', sinceCreateMs: SHOW_AT_LATEST_MS, sinceLoadMs: null, loadError: null }]);
});

test('a window something else has shown is left alone, even once it is hidden again', (t) => {
  const w = hiddenWindow(t);
  w.loaded();
  w.win.show(); // a deep link, say
  w.win.emit('hide');
  w.win.emit('ready-to-show');
  w.wait(SHOW_AT_LATEST_MS * 2);
  assert.equal(w.win.shows, 1);
  assert.deepEqual(w.records, []);
});

test('a window closed while it waits is not touched', (t) => {
  const w = hiddenWindow(t);
  w.loaded();
  w.win.destroyed = true;
  w.win.emit('closed');
  w.wait(SHOW_AT_LATEST_MS * 2);
  assert.equal(w.win.shows, 0);
});

test('a record that throws does not keep the window hidden', (t) => {
  const w = hiddenWindow(t, () => { throw new Error('disk full'); });
  w.loaded();
  w.wait(SHOW_AFTER_LOAD_MS);
  assert.equal(w.win.shows, 1);
});

for (const [how, words] of [['replaced', 'is replaced'], ['died', 'dies']]) {
  test(`a page that ${words} starts its wait again`, (t) => {
    const w = hiddenWindow(t);
    w.loaded();
    w.wait(SHOW_AFTER_LOAD_MS - 1);
    w[how]();
    w.wait(SHOW_AFTER_LOAD_MS);
    assert.equal(w.win.shows, 0);
    w.loaded();
    w.wait(SHOW_AFTER_LOAD_MS);
    assert.equal(w.win.shows, 1);
    assert.equal(w.records[0].sinceLoadMs, SHOW_AFTER_LOAD_MS);
  });
}

test('a page that keeps being replaced cannot put off the last wait', (t) => {
  const w = hiddenWindow(t);
  const step = SHOW_AFTER_LOAD_MS - 1;
  for (let waited = 0; waited < SHOW_AT_LATEST_MS; waited += step) { w.replaced(); w.loaded(); w.wait(step); }
  assert.equal(w.win.shows, 1);
  assert.equal(w.records[0].why, 'at-latest');
});

test('the record names the main frame\'s load error, until a page loads in its place', (t) => {
  const failedPage = hiddenWindow(t);
  failedPage.failed(ERR_REFUSED);
  failedPage.failed(ERR_ABORTED);
  failedPage.failed(-6, false);
  failedPage.loaded(); // Chromium's own error page
  failedPage.wait(SHOW_AFTER_LOAD_MS);
  assert.equal(failedPage.records[0].loadError, ERR_REFUSED);

  t.mock.timers.reset();
  const retried = hiddenWindow(t);
  retried.failed(ERR_REFUSED);
  retried.replaced();
  retried.loaded();
  retried.wait(SHOW_AFTER_LOAD_MS);
  assert.equal(retried.records[0].loadError, null);
});
