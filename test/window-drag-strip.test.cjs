'use strict';

/**
 * The window's drag strip (#305).
 *
 * The setup screens (the onboarding, the hive picker) have no app bar, and the
 * window has no system title bar, so WindowDragStrip is the only thing that can
 * move the window there. It was drawn off the Mac only, which left the Mac's
 * setup window fixed in place.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const SRC = path.resolve(__dirname, '..', 'src', 'renderer', 'src');

/** One renderer module, run as if on `platform`. Not load-ts: that caches, and the platform is read at load. */
function run(file, globals, modules = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(SRC, file), 'utf8'), {
    fileName: file,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX }
  });
  const mod = { exports: {} };
  const names = Object.keys(globals);
  new Function('module', 'exports', 'require', ...names, outputText)(
    mod, mod.exports, (id) => modules[id] ?? require(id), ...names.map((n) => globals[n])
  );
  return mod.exports;
}

function pageOn(platform) {
  const observed = [];
  const globals = {
    window: { cth: { platform } },
    document: { body: {} },
    requestAnimationFrame: () => 0,
    MutationObserver: class { observe(el) { observed.push(el); } disconnect() {} }
  };
  const chrome = run(path.join('design', 'windowChrome.ts'), globals);
  const { WindowDragStrip } = run(path.join('components', 'WindowDragStrip.tsx'), globals, {
    '../design/windowChrome': chrome,
    react: { useSyncExternalStore: (_subscribe, read) => read() }
  });
  return { chrome, observed, strip: WindowDragStrip };
}

for (const platform of ['darwin', 'win32', 'linux']) {
  test(`${platform}: a screen with no app bar can still be dragged by its top edge`, () => {
    const el = pageOn(platform).strip();
    assert.ok(el, 'the strip is drawn');
    assert.ok(el.props.className.split(' ').includes('cth-titlebar-drag'), 'it is a drag area');
    const { position, top, left, right, height } = el.props.style;
    assert.deepEqual({ position, top, left, right }, { position: 'fixed', top: 0, left: 0, right: 0 });
    assert.ok(height > 0, 'it has a height to grab');
  });

  test(`${platform}: the strip makes way for an app bar and comes back after it`, () => {
    const { chrome, strip } = pageOn(platform);
    chrome.windowBarRef({});
    assert.equal(strip(), null, 'the app bar moves the window itself');
    chrome.windowBarRef(null);
    assert.ok(strip(), 'no bar again, so the strip is back');
  });
}

test('only a window that draws its own controls watches the page for their colour', () => {
  const mac = pageOn('darwin');
  mac.chrome.windowBandRef({});
  assert.equal(mac.observed.length, 0, 'the Mac has no controls to match');

  const windows = pageOn('win32');
  windows.chrome.windowBandRef({});
  assert.equal(windows.observed.length, 1);
});
