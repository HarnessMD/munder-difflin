'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const loadTs = require('./load-ts.cjs');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const css = read('src/renderer/src/design/tokens.css').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
  selector: selector.trim(),
  vars: Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]))
}));
const OURS = ['--cth-font-display-localized', '--cth-display-min', '--cth-display-lh-min', '--cth-display-heading-weight'];
const localized = rules.filter((r) => r.selector !== ':root' && OURS.some((k) => k in r.vars));
const langsOf = (r) => [...r.selector.matchAll(/:lang\(([^)]+)\)/g)].map((m) => m[1]);
const forLang = (lang) => Object.assign({}, rules.find((r) => r.selector === ':root').vars,
  ...localized.filter((r) => langsOf(r).includes(lang)).map((r) => r.vars));

/** Type properties set after a displayText() or displayHeading() spread, which would undo it. */
function overrides(src) {
  const found = [];
  const file = ts.createSourceFile('x.tsx', src, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
  const any = (node, test) => test(node) || !!ts.forEachChild(node, (n) => any(n, test));
  const isHelper = (n) => ts.isCallExpression(n) && ts.isIdentifier(n.expression) && /^display(Text|Heading)$/.test(n.expression.text);
  const isHeading = (n) => isHelper(n) && n.expression.text === 'displayHeading';
  const sets = (names) => (n) => (ts.isPropertyAssignment(n) || ts.isShorthandPropertyAssignment(n)) && names.includes(n.name.text);
  (function walk(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const at = node.properties.findIndex((p) => ts.isSpreadAssignment(p) && any(p, isHelper));
      if (at >= 0) {
        const names = ['fontSize', 'lineHeight', 'fontFamily', 'font', ...(any(node.properties[at], isHeading) ? ['fontWeight'] : [])];
        found.push(...node.properties.slice(at + 1).filter((p) => any(p, sets(names))).map((p) => p.getText(file)));
      }
    }
    ts.forEachChild(node, walk);
  })(file);
  return found;
}

// Windows, macOS, Linux.
const FACES = {
  'zh-TW': ['Microsoft JhengHei', 'PingFang TC', 'Noto Sans CJK TC'],
  'zh-CN': ['Microsoft YaHei', 'PingFang SC', 'Noto Sans CJK SC'],
  ja: ['Yu Gothic UI', 'Hiragino Sans', 'Noto Sans CJK JP'],
  tr: [],
  ko: ['Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans CJK KR'],
  ar: ['Segoe UI', 'Geeza Pro', 'Noto Sans Arabic']
};

test('without a language rule, display text is exactly the display face at its own size', () => {
  const base = forLang('en');
  assert.equal(base['--cth-font-display-localized'], 'var(--cth-font-display)');
  assert.equal(base['--cth-display-min'], '0px');
  assert.equal(base['--cth-display-lh-min'], '0px');
  assert.equal(base['--cth-display-heading-weight'], '400');
});

test('only the languages the display face cannot fully draw have a rule', () => {
  assert.deepEqual([...new Set(localized.flatMap(langsOf))].sort(), Object.keys(FACES).sort());
});

test('each of them reads in Inter plus a face for its own letters, at 11/16 or more', () => {
  for (const [lang, faces] of Object.entries(FACES)) {
    const v = forLang(lang);
    const stack = v['--cth-font-display-localized'];
    assert.match(stack.replace(/^var\(--cth-font-ui\)$/, v['--cth-font-ui']), /^"Inter", /, `${lang}: Inter draws the Latin, digits and spaces`);
    assert.doesNotMatch(stack, /Press Start 2P/, `${lang}: its spaces are the bug`);
    for (const face of faces) assert.ok(stack.includes(`"${face}"`), `${lang}: no ${face}`);
    assert.match(stack, /(^|, )var\(--cth-font-ui\)$/, `${lang}: must end in the UI stack`);
    assert.equal(v['--cth-display-min'], '11px', lang);
    assert.equal(v['--cth-display-lh-min'], '16px', lang);
    assert.equal(v['--cth-display-heading-weight'], '700', `${lang}: headings must still stand out`);
  }
});

test('Japanese punctuation keeps its own width', () => {
  assert.match(css, /:root:where\(:lang\(ja\)\) \{\s*text-spacing-trim: space-all;/);
});

test('a :root[data-...] block can override the language rules', () => {
  assert.ok(localized.length, 'no language rules found');
  for (const r of localized) {
    assert.match(r.selector, /^:root:where\((:lang\([\w-]+\)(, )?)+\)$/, r.selector);
    assert.ok(!('--cth-font-display' in r.vars), 'text that has not moved to displayText() must not change');
  }
});

test('the check below sees type set after a helper, and only there', () => {
  for (const bad of ['...displayText(8), fontSize: 7', "...displayText(8), 'fontSize': 7", '...displayText(8), fontSize: on ? 7 : 8',
    '...displayText(8), ...(on ? { fontSize: 7 } : {})', '...(on ? displayText(8) : displayHeading(8)), lineHeight: 1', '...displayHeading(8), fontWeight: 400']) {
    assert.equal(overrides(`const s = { ${bad} };`).length, 1, bad);
  }
  for (const good of ['...displayText(8), color: x, fontWeight: 400', 'lineHeight: 1.5, ...displayText(8)', 'fontSize: 7']) {
    assert.deepEqual(overrides(`const s = { ${good} };`), [], good);
  }
});

test('displayText carries face, size and line height together', () => {
  const { displayText } = loadTs('src/renderer/src/design/displayText.ts');
  assert.deepEqual(displayText(8, 12), {
    fontFamily: 'var(--cth-font-display-localized)',
    fontSize: 'max(8px, var(--cth-display-min))',
    lineHeight: 'max(12px, var(--cth-display-lh-min))'
  });
  const fromTokens = displayText('var(--cth-text-display-sm)', 'var(--cth-lh-display-sm)');
  assert.equal(fromTokens.fontSize, 'max(var(--cth-text-display-sm), var(--cth-display-min))');
  assert.equal(fromTokens.lineHeight, 'max(var(--cth-lh-display-sm), var(--cth-display-lh-min))');

  assert.ok(!('lineHeight' in displayText(8)), 'without a line, the text keeps its parent\'s');
});

test('displayHeading is displayText with the heading weight of the language', () => {
  const { displayText, displayHeading } = loadTs('src/renderer/src/design/displayText.ts');
  assert.deepEqual(displayHeading(8, 12), { ...displayText(8, 12), fontWeight: 'var(--cth-display-heading-weight)' });
});

test('every screen sets display text through displayText only', () => {
  const dir = path.join(root, 'src/renderer/src');
  const files = fs.readdirSync(dir, { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  assert.ok(files.length > 100);
  for (const f of files) {
    // Brand text keeps the pixel face.
    const src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/<span style=\{\{[^}]*\}\}>MUNDER DIFFLIN · FOCUS MODE</, '');
    assert.doesNotMatch(src, /var\(--cth-font-display\)/, `${f} names the display face itself`);
    assert.doesNotMatch(src, /display(Text|Heading)\([^,()]+, [0-2](\.\d+)?\)/, `${f} passes a unitless line height`);
    assert.deepEqual(overrides(src), [], `${f} sets type beside the helper`);
  }
});

test('the Settings nav scrolls when its rows are taller than the dialog', () => {
  const kit = read('src/renderer/src/components/settings/classicChrome.ts');
  const nav = kit.slice(kit.indexOf('  navColumn: {'), kit.indexOf('  navRow:', kit.indexOf('  navColumn: {')));
  assert.match(nav, /overflowY: 'auto'/);
});

test('the boxes around an agent name grow with its line height', () => {
  const line = "max(14px, var(--cth-display-lh-min))";
  assert.ok(read('src/renderer/src/components/AgentCard.tsx').includes(`height: '${line}'`));
  assert.ok(read('src/renderer/src/components/AgentDetailPanel.tsx').includes(`lineHeight: '${line}'`));
});

test('the sidebar tabs scroll, and show the open one, when their words are wider than the panel', () => {
  const src = read('src/renderer/src/components/SidebarTabs.tsx');
  assert.match(src, /overflowX: 'auto'/);
  assert.match(src, /onWheel=.*scrollWithWheel\(.*rtl\)/, 'a mouse wheel has no sideways scroll');
  assert.match(src, /outlineOffset: -\d/, 'the row would clip a focus ring outside the tab');
  assert.match(src, /whiteSpace: 'nowrap'/, 'Korean, Japanese and Chinese words would break in two');
  assert.match(src, /aria-current=\{active \? 'true' : undefined\}/);
  assert.match(src, /keepInView\(rowRef\.current, '\[aria-current\]'\) : undefined\), \[current\]\)/);
});

test('a row scrolls just far enough to show an item, in either direction', () => {
  const { scrollToShow } = loadTs('src/renderer/src/components/keepInView.ts');
  const row = { left: 100, right: 420 };
  for (const [left, right, by] of [[120, 200, 0], [100, 420, 0], [400, 530, 110], [40, 130, -60]]) {
    assert.equal(scrollToShow(row, { left, right }), by);
    assert.equal(scrollToShow(row, { left: left - by, right: right - by }), 0, 'once it is there, it stays');
  }
  // Wider than the row: its start shows, and then it stays.
  for (const [left, right, rtl, by] of [[120, 500, false, 20], [100, 480, false, 0], [40, 420, true, 0], [20, 400, true, -20]]) {
    assert.equal(scrollToShow(row, { left, right }, rtl), by);
  }
});

test('a mouse wheel scrolls a row toward its end, and leaves sideways input alone', () => {
  const { scrollWithWheel } = loadTs('src/renderer/src/components/keepInView.ts');
  const after = (deltaX, deltaY, rtl) => {
    const row = { scrollLeft: 0 };
    scrollWithWheel(row, { deltaX, deltaY }, rtl);
    return row.scrollLeft;
  };
  assert.equal(after(0, 100, false), 100);
  assert.equal(after(0, 100, true), -100, 'in Arabic the end is on the left');
  assert.equal(after(30, 100, false), 0, 'the browser already scrolls it');
  assert.equal(after(30, 100, true), 0);
});

test('an open tab wider than the row shows where its words start, in the direction of the row', (t) => {
  const { keepInView } = loadTs('src/renderer/src/components/keepInView.ts');
  const { ResizeObserver, getComputedStyle } = globalThis;
  t.after(() => Object.assign(globalThis, { ResizeObserver, getComputedStyle }));
  globalThis.ResizeObserver = class { observe() {} disconnect() {} };
  for (const [direction, by] of [['ltr', -20], ['rtl', 30]]) {
    globalThis.getComputedStyle = () => ({ direction });
    const moved = [];
    const tab = { getBoundingClientRect: () => ({ left: -20, right: 130 }) };
    keepInView({
      children: [tab],
      querySelector: (s) => (s === '.open' ? tab : null),
      getBoundingClientRect: () => ({ left: 0, right: 100 }),
      scrollBy: ({ left }) => moved.push(left)
    }, '.open');
    assert.deepEqual(moved, [by], direction);
  }
});

test('the open tab stays in view when the row or the words change size', (t) => {
  const { keepInView } = loadTs('src/renderer/src/components/keepInView.ts');
  let width = 600, x = 0, focused = null, resized;
  const watched = new Set();
  const { ResizeObserver, getComputedStyle } = globalThis;
  t.after(() => Object.assign(globalThis, { ResizeObserver, getComputedStyle }));
  globalThis.getComputedStyle = () => ({ direction: 'ltr' });
  globalThis.ResizeObserver = class {
    constructor(cb) { resized = cb; }
    observe(el) { watched.add(el); }
    disconnect() { watched.clear(); }
  };
  const tabs = [0, 1, 2, 3, 4].map((i) => ({ getBoundingClientRect: () => ({ left: i * 106 - x, right: (i + 1) * 106 - x }) }));
  const row = {
    children: tabs,
    querySelector: (s) => (s === '.open' ? tabs[4] : s === ':focus-visible' ? focused : null),
    getBoundingClientRect: () => ({ left: 0, right: width }),
    scrollBy: ({ left }) => { x += left; }
  };
  const stop = keepInView(row, '.open');
  assert.equal(x, 0, 'it all fits');
  assert.deepEqual([...watched], [row, ...tabs]);
  width = 320; resized();
  assert.equal(x, 210, 'the panel was narrowed');
  resized();
  assert.equal(x, 210);
  focused = tabs[0]; resized();
  assert.equal(x, 0, 'the tab with keyboard focus comes first');
  focused = null;
  stop();
  assert.equal(watched.size, 0);
  x = 0; width = 320; keepInView(row, '.open');
  assert.equal(x, 210, 'and at once, when another tab is opened');
});
