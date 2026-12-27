'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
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

test('Japanese body and mono text reaches a Japanese face before any Chinese one', () => {
  const base = forLang('en');
  const ja = forLang('ja');
  const names = (stack) => stack.split(',').map((f) => f.trim().replace(/"/g, ''));
  const chinese = ['system-ui', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans Mono CJK SC', 'Noto Sans CJK SC'];
  for (const [key, faces] of [
    ['--cth-font-ui', ['Yu Gothic UI', 'Hiragino Sans', 'Noto Sans CJK JP']],
    ['--cth-font-mono', ['Yu Gothic', 'Hiragino Sans', 'Noto Sans Mono CJK JP', 'Noto Sans CJK JP']]
  ]) {
    const stack = names(ja[key]);
    const firstChinese = Math.min(...chinese.map((f) => stack.indexOf(f)).filter((i) => i >= 0));
    for (const f of faces) {
      assert.ok(stack.includes(f), `${key}: no ${f}`);
      assert.ok(stack.indexOf(f) < firstChinese, `${key}: ${f} comes after a Chinese face`);
    }
    const shared = names(base[key]).filter((f) => !/Malgun|Apple SD Gothic|\bKR$/.test(f));
    assert.deepEqual(stack.filter((f) => !faces.includes(f) && !/Malgun|Apple SD Gothic|\bKR$/.test(f)), shared, key);
  }
});

test('a :root[data-...] block can override the language rules', () => {
  assert.ok(localized.length, 'no language rules found');
  for (const r of localized) {
    assert.match(r.selector, /^:root:where\((:lang\([\w-]+\)(, )?)+\)$/, r.selector);
    assert.ok(!('--cth-font-display' in r.vars), 'text that has not moved to displayText() must not change');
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
});

test('displayHeading is displayText with the heading weight of the language', () => {
  const { displayText, displayHeading } = loadTs('src/renderer/src/design/displayText.ts');
  assert.deepEqual(displayHeading(8, 12), { ...displayText(8, 12), fontWeight: 'var(--cth-display-heading-weight)' });
});

test('the Settings window sets display text through displayText only', () => {
  const C = 'src/renderer/src/components';
  const inDir = (d) => fs.readdirSync(path.join(root, d)).filter((f) => /\.tsx?$/.test(f)).map((f) => `${d}/${f}`);
  const files = [
    ...inDir(`${C}/settings`), ...inDir(`${C}/integrations`),
    ...['SettingsModal', 'UpdatesSection', 'AiEnginesSettings', 'CodexFoldersSection', 'McpDefaultsSettings',
      'AgentMcpGrants', 'SetupPanel', 'ResponseStyleSection', 'WorktreesPanel'].map((n) => `${C}/${n}.tsx`),
    'src/renderer/src/realtime/DevicePicker.tsx'
  ];
  for (const f of files) assert.doesNotMatch(read(f), /var\(--cth-font-display\)/, `${f} names the display face itself`);
});

test('the Settings nav scrolls when its rows are taller than the dialog', () => {
  const kit = read('src/renderer/src/components/settings/classicChrome.ts');
  const nav = kit.slice(kit.indexOf('  navColumn: {'), kit.indexOf('  navRow:', kit.indexOf('  navColumn: {')));
  assert.match(nav, /overflowY: 'auto'/);
});
