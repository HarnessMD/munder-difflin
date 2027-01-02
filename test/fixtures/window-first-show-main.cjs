'use strict';
/** Electron main for test/window-first-show.electron.test.cjs: one window per case, all at once. */
const { app, BrowserWindow } = require('electron');
const loadTs = require('../load-ts.cjs');

const { showWhenReady, SHOW_AFTER_LOAD_MS } = loadTs('src/main/windowFirstShow.ts');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const page = (script = '') => 'data:text/html,' + encodeURIComponent(
  `<body style="margin:0"><button style="width:300px;height:200px" onclick="window.clicks=(window.clicks||0)+1">x</button><script>${script}</script>`);
const soonAfterLoad = (what) => page(`addEventListener('load', () => setTimeout(() => { ${what} }, 300))`);

async function runCase({ url, loseEvent = true, act }) {
  const win = new BrowserWindow({ width: 600, height: 400, show: false, webPreferences: { backgroundThrottling: false } });
  const wc = win.webContents;
  if (loseEvent) {
    const emit = win.emit;
    win.emit = function (name, ...args) { return name === 'ready-to-show' ? false : emit.call(this, name, ...args); };
  }
  let shows = 0;
  win.on('show', () => { shows++; });
  // What the page did while the window was still waiting, so that a case cannot pass without its event.
  const whileHidden = [];
  const note = (what) => { if (!shows) whileHidden.push(what); };
  wc.on('will-navigate', (e) => { e.preventDefault(); note('navigation stopped'); }); // as navigationGuard.ts does
  wc.on('did-frame-finish-load', (_e, isMainFrame) => { if (!isMainFrame) note('frame loaded'); });
  let why = null;
  showWhenReady(win, (info) => { why = info.why; });
  const loaded = new Promise((r) => { wc.once('did-finish-load', r); });
  void win.loadURL(url);
  await loaded;
  act?.(win);
  await sleep(SHOW_AFTER_LOAD_MS * 2);
  const visible = win.isVisible();
  let clicks = null;
  if (visible) {
    for (const type of ['mouseDown', 'mouseUp']) wc.sendInputEvent({ type, x: 100, y: 100, button: 'left', clickCount: 1 });
    await sleep(300);
    clicks = await wc.executeJavaScript('window.clicks || 0');
  }
  return { visible, shows, why, clicks, whileHidden };
}

app.whenReady().then(async () => {
  const cases = {
    ready: { url: page(), loseEvent: false },
    lost: { url: page() },
    stoppedNavigation: { url: soonAfterLoad("location.href = 'https://example.invalid/'") },
    lateFrame: { url: soonAfterLoad("const f = document.createElement('iframe'); f.srcdoc = 'late'; document.body.append(f)") },
    shownThenHidden: { url: page(), act: (win) => { win.show(); win.hide(); } }
  };
  const seen = Object.fromEntries(await Promise.all(Object.entries(cases).map(async ([name, c]) => [name, await runCase(c)])));
  process.stdout.write(`RESULT ${JSON.stringify(seen)}\n`, () => app.exit(0));
}).catch((e) => { console.error(e); app.exit(1); });
