'use strict';

/**
 * A `## ` line inside a code block is text, not a heading: the rules and notes
 * around an example in memory.md or handoff.md stay in their section. A file
 * whose sections are not certain stays as it is.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const {
  MemoryReflector, countSections, parseMemory, planPinnedMove, planRecentMove, planSummaryMove, swapOver, verifyMove
} = loadTs('src/main/reflect.ts');
const { MOVE_STEP_BYTES, PINNED_NOTES_CAP_BYTES, doubtsToMend, pinnedNotesBytesOf, rulesBodyOf, structureDoubts } = loadTs('src/shared/memoryShape.ts');
const { MAX_LIST_DEPTH, scanSections } = loadTs('src/shared/markdownSections.ts');
const { trimHandoff } = loadTs('src/main/handoffJob.ts');
const { planHandoffTrim } = loadTs('src/shared/handoff.ts');

const RULES = '## 📏 Rules (never moved)';
const PINNED = '## 📌 Durable facts (pinned)';
const SUMMARY = '## 🗜 Condensed history';
const filler = (tag, bytes) => {
  const out = [];
  for (let n = 0, i = 0; n < bytes; i++) { const l = `- ${tag} ${i} ${'x'.repeat(60)}`; out.push(l); n += l.length + 1; }
  return out;
};
/** Pinned notes that take `first` to exactly `over` bytes past the cap. */
const notesOver = (over, ...first) => {
  const out = [...first];
  let left = PINNED_NOTES_CAP_BYTES + over - Buffer.byteLength(first.map((l) => l.trim()).join('\n'));
  for (; left > 0; left -= out.at(-1).length + 1) out.push(`- ${'x'.repeat((left > 200 ? 100 : left) - 3)}`);
  return out;
};
const section = (tag, bytes) => [`## ${tag}`, ...filler(tag, bytes)];
/** Where a file's sections are not certain: the first line (1 based), or null. */
const unclearLine = (text) => (structureDoubts(text)[0]?.line ?? -1) + 1 || null;
const file = (...parts) => `${parts.flat().join('\n')}\n`;

/** Run the real job over a temp home holding one agent's memory.md. */
async function reflect(t, text, runs = 1) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced '));
  t.after(() => removeHive(home));
  const dir = path.join(home, 'hive', 'agents', 'pam');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'memory.md'), text);
  const log = [];
  const job = new MemoryReflector(
    () => home,
    () => ({ enabled: true, intervalMs: 60_000, byteTriggerPct: 50, sectionTrigger: 40, recentKeep: 12, minBytes: 16_384 }),
    (e) => log.push(e)
  );
  const results = [];
  for (let i = 0; i < runs; i++) results.push(...await job.reflectNow());
  const archive = fs.readdirSync(dir).filter((n) => n.startsWith('memory-archive-raw'))
    .map((n) => fs.readFileSync(path.join(dir, n), 'utf8')).join('');
  const backups = path.join(home, 'hive', 'backups');
  return { results, log, archive, backups: fs.existsSync(backups) ? fs.readdirSync(backups).length : 0, after: fs.readFileSync(path.join(dir, 'memory.md'), 'utf8') };
}

test('a rule below a code example stays in memory.md when the job trims', async (t) => {
  const text = file(
    '# Memory', '', RULES, '- RULE-ONE', '```md', '## Release notes', '- example', '```', '- RULE-TWO', '',
    PINNED, '- a fact', '', '## Recent', ...Array.from({ length: 8 }, (_, i) => section(`task ${i}`, 12_000))
  );
  const { results, log, archive, after } = await reflect(t, text);

  assert.ok(results.some((r) => r.moved), 'the job still trims old sections');
  assert.deepEqual(log.filter((e) => e.kind === 'memory-move-abort'), []);
  assert.ok(after.includes('- RULE-TWO'));
  assert.ok(!archive.includes('RULE-TWO'));
  assert.equal(rulesBodyOf(after), rulesBodyOf(text));
  assert.ok(archive.includes('- task 0 0 '), 'the oldest section is in the archive');
});

test('every reader of memory.md agrees on where a region ends', () => {
  for (const [open, close] of [['```', '```'], ['~~~md', '~~~'], ['````', '````']]) {
    const text = file(RULES, '- one', open, '## not a heading', close, '- two', '## Old', 'body');
    const body = ['- one', open, '## not a heading', close, '- two'].join('\n');
    assert.equal(rulesBodyOf(text), body, open);
    const parsed = parseMemory(text);
    assert.equal(parsed.rules, body, open);
    assert.deepEqual(parsed.recent.map((s) => s.heading), ['## Old'], open);
    assert.equal(countSections(text), 2, open);
  }
});

test('CRLF files read the same as LF files, for both kinds of fence', () => {
  for (const mark of ['```', '~~~']) {
    for (const eol of ['\n', '\r\n']) {
      const text = [RULES, '- one', `${mark}md`, '## example', mark, '- two', '## Old', 'body', ''].join(eol);
      assert.ok(rulesBodyOf(text).includes('- two'), JSON.stringify([mark, eol]));
      assert.equal(countSections(text), 2, JSON.stringify([mark, eol]));
    }
  }
});

test('a small file loses its old summary, and no rule below an example of one', async (t) => {
  // The summary step runs whatever the file's size.
  for (const [open, close, eol, bom] of [['```md', '```', '\n', ''], ['~~~md', '~~~', '\r\n', ''], [' ```md', '```', '\n', '\uFEFF']]) {
    const rules = [RULES, open, SUMMARY, close, '- KEEP', ''].join(eol);
    const { after, archive, results } = await reflect(t, `${bom}${rules}${SUMMARY}${eol}old words${eol}`);
    assert.equal(after, bom + rules);
    assert.ok(archive.includes('old words') && !archive.includes('KEEP'));
    assert.deepEqual(results.map((r) => r.reason), ['moved']);
  }
});

test('a fence indented four columns past its block is a line of the code', () => {
  const text = file(RULES, '```md', '    ```', SUMMARY, '```', '- KEEP');
  assert.ok(rulesBodyOf(text).includes('- KEEP'));
  assert.equal(planSummaryMove(text), null);
});

test('a file that is only the old summary is emptied, not retried every tick', async (t) => {
  const { after, archive, log } = await reflect(t, `${SUMMARY}\nold words`, 2);
  assert.equal(after, '');
  assert.ok(archive.includes('old words'));
  assert.deepEqual(log.map((e) => e.kind), ['memory-move']);
});

test('only a heading that some reading of the file takes for code is a doubt', () => {
  const scan = (...parts) => {
    const { sections, doubts, strays } = scanSections(parts.flat());
    return [sections.map((s) => s.heading).join(), doubts.map((d) => `${d.line} ${d.cause}`), strays];
  };
  const clear = {
    'fences under list items': ['- a', '  1. ```js', '     x', '', '     ```', '- ```', '  y', '  ```'],
    'an ordered list': ['1. Install', '2. ```js', '   run', '   ```', '3. ```', '   x', '   ```'],
    'an ordered list that starts at two': ['2. ```js', '   run', '   ```'],
    'four columns under an item': ['1. a', '    ```js', '   x', '    ```'],
    'a list item whose fence closes one column further in': ['- a', '  ```sh', '  x', '   ```'],
    'four columns under no item': ['Intro', '', '    ```js', '    x', '    ```'],
    'code left of its fence': ['  ```js', 'x', '  ```'],
    'a closing fence at another indent': [' ```md', '## x', '```'],
    'a fence in an HTML comment': ['<!--', '```', '-->', ''],
    'a line separator after a fence': ['~~~md\u2028info', '## x', '~~~'],
    'HTML with a blank line after it': ['<details>', '<summary>Log</summary>', '', '```', '## x', '```', '', '</details>', ''],
    'tags in a sentence': ['- <kbd>Enter</kbd> submits', '- <repo>/src'],
    'a comment on one line': ['<!-- note -->'],
    'an anchor above a heading': ['<a name="x"></a>'],
    'a web address above a heading': ['- <https://example.com>', '<pam@example.com>'],
    'a tag alone in a list item': ['- Template:', '  <name>', '- <repo>', '- edits only', '- <user>', '```', 'x', '```'],
    'a list deeper than any note, in code': ['```', `${' '.repeat(400)}- item`, '```'],
    'a long run of spaces in code': ['```', `${' '.repeat(100_000)}x`, '```'],
    'a byte order mark': ['\uFEFF', '```', '## x', '```']
  };
  for (const [name, lines] of Object.entries(clear)) assert.deepEqual(scan(lines, '## A'), ['## A', [], []], name);
  const doubt = {
    // Code to its author, a heading to a markdown reader.
    'not indented under its item': [['- ```', '## A', '  ```', '```'], ['0 fence']],
    'an HTML comment': [['<!--', '## A', '-->'], ['0 html']],
    'preformatted HTML': [['<pre>', '## A', '</pre>'], ['0 html']],
    'HTML with no blank line below': [['<div>', '\u00A0', '## A'], ['0 html']],
    'an HTML tag only newer readers know': [['<search>find', '## A', '</search>'], ['0 html']],
    'an HTML declaration in small letters': [['<!doctype html', '## A', '>'], ['0 html']],
    'a heading behind a lone carriage return': [['old\r## A'], ['0 carriage-return']],
    'a tag that closes itself': [['<img alt="a > b" src="x" />', '## A'], ['0 html']],
    'text areas': [['<textarea>', '', '## A', '</textarea>'], ['0 html']],
    'a fence below a tag on its own': [['<repo>', '```', '## A', '```'], ['0 html']],
    'an ordered item under a paragraph': [['Intro', '2. ```', '   ```', '## A', '```'], ['1 fence', '2 fence']],
    'a tag below a quote': [['> a', '<br>', '## A'], ['2 html']],
    'a comment that its list item ends': [['- <!-- x', '## A', '-->'], ['1 html']],
    'HTML above a list item some readers take for text': [['1. <div>', '3) x', '## A'], ['2 html']],
    'a fence under an empty item': [['1.', '   ```', '## A', '   ```'], ['1 fence']],
    'a fence under a number below a bullet': [['- a', '2. b', '  ```', '    ```'], ['2 fence', '3 fence']],
    'lists nested past reason': [['x', '- '.repeat(500) + 'x'], ['1 depth']]
  };
  for (const [name, [lines, at]] of Object.entries(doubt)) assert.deepEqual(scan(lines)[1], at, name);
});

test('a heading with any space after its marks still starts a section', () => {
  // A full-width space comes from a Chinese keyboard.
  for (const gap of ['\u3000', '\u00a0', '\t']) {
    const text = file(RULES, '- r', `##${gap}Next`, 'x');
    assert.equal(countSections(text), 2, JSON.stringify(gap));
    assert.equal(rulesBodyOf(text).trim(), '- r', JSON.stringify(gap));
    assert.equal(unclearLine(text), null, JSON.stringify(gap));
  }
});

test('fences that never close hide no heading, however many there are', () => {
  const { sections, strays } = scanSections([...Array(50).fill('```js'), '## One', '## Two']);
  assert.deepEqual([sections.map((s) => s.heading).join(), strays.length], ['## One,## Two', 50]);
  // A closer for a shorter fence is still found after a longer one found none.
  const mixed = scanSections(['`````', '```', '## code', '```', '## Real']);
  assert.deepEqual([mixed.sections.map((s) => s.heading).join(), mixed.strays], ['## Real', [0]]);
});

test('a longer fence behind a list marker that is read as text is a doubt', () => {
  // "2." under text is no list, so the closing fence would open a block.
  for (const mark of ['```', '````', '~~~~']) {
    assert.deepEqual(scanSections(['text', `2. ${mark}`, '## A', mark, '## B']).doubts, [{ line: 1, cause: 'fence' }], mark);
  }
});

test('a failure on one agent does not stop the others, and is logged once', async (t) => {
  const { HandoffJob } = loadTs('src/main/handoffJob.ts');
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced failure '));
  t.after(() => removeHive(home));
  for (const id of ['jim', 'pam']) {
    const dir = path.join(home, 'hive', 'agents', id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'memory.md'), file(RULES, '- r', PINNED, notesOver(200, '- old')));
    fs.writeFileSync(path.join(dir, 'handoff.md'), file(...Array.from({ length: 41 }, (_, i) => `## W${i}`)));
  }
  const log = [];
  let now = Date.UTC(2026, 11, 22);
  const memory = new MemoryReflector(
    () => home,
    () => ({ enabled: true, intervalMs: 60_000, byteTriggerPct: 50, sectionTrigger: 40, recentKeep: 12, minBytes: 16_384 }),
    (e) => log.push(e), () => now
  );
  const step = memory.moveSummaries.bind(memory);
  let tries = 0;
  memory.moveSummaries = (h, id, ...rest) => {
    if (id === 'jim') { tries += 1; throw new Error('boom'); }
    return step(h, id, ...rest);
  };
  assert.deepEqual((await memory.reflectNow()).map((r) => [r.id, r.reason]), [['jim', 'step-failed'], ['pam', 'moved']]);
  const failures = () => log.filter((e) => e.reason === 'step-failed').map((e) => [e.kind, e.agentId, e.detail]);
  await memory.reflectNow();
  assert.equal(tries, 2, 'the next pass tries again');
  assert.deepEqual(failures(), [['memory-move-abort', 'jim', 'Error: boom']]);
  now += 86_400_000;
  await memory.reflectNow();
  assert.equal(failures().length, 2, 'and logs it again a day later');

  // The clock fails the first time it is asked, which is for jim.
  log.length = 0;
  let calls = 0;
  const handoff = new HandoffJob(() => home, (e) => log.push(e), () => { if (calls++ === 0) throw new Error('boom'); return now; });
  assert.deepEqual(handoff.runNow().map((r) => [r.id, r.reason]), [['jim', 'step-failed'], ['pam', 'trimmed']]);
  assert.deepEqual(handoff.runNow(), [], 'the same file is not tried again');
  assert.deepEqual(failures(), [['handoff-trim-abort', 'jim', 'Error: boom']]);
});

test('a shorter or different fence inside a block does not close it', () => {
  assert.equal(countSections(file('## A', '````md', '```', '## x', '```', '## y', '````', '## B')), 2);
  assert.equal(countSections(file('## A', '~~~', '```', '## x', '~~~', '## B')), 2);
});

test('inline code that starts with three backticks opens nothing', () => {
  assert.equal(countSections(file('## A', '```npm test```', '## B', '```', 'code', '```', '## C')), 3);
});

test('a code block that is never closed hides no heading', () => {
  const text = file('## Old', '```', 'cut short', RULES, '- RULE-ONE', '## New', 'body');
  assert.equal(countSections(text), 3);
  assert.equal(rulesBodyOf(text), '- RULE-ONE');
});

/** Files whose `KEEP` line stands behind a fence that is easy to misread. */
const kept = {
  'an ordered item under a paragraph': [RULES, 'Intro', '2. ```', '   ```', SUMMARY, '- ```', '  ```', '- KEEP'],
  'fences at two indents below a divider': [RULES, '- r', '---', '    ```js', '  ```', SUMMARY, '- ```', '  ```', '- KEEP'],
  'a fence in an HTML comment': [RULES, '<!--', '```', '-->', '```', SUMMARY, '- ```', '  ```', '- KEEP'],
  'a pinned heading above a fence in an HTML comment': [RULES, PINNED, '<!--', '```', '-->', '```', SUMMARY, '- ```', '  ```', '- KEEP'],
  'a line separator after a fence': [RULES, '~~~md\u2028info', SUMMARY, '~~~', '- KEEP'],
  'a block below Rules that closes at another indent': [RULES, 'rule', '## Old', '  ```', SUMMARY, '```', '- KEEP']
};
for (const [name, parts] of Object.entries(kept)) {
  test(`${name}: only the real old summary leaves`, async (t) => {
    // The one file two readers could split differently stays as it is.
    const clear = !name.startsWith('an ordered item');
    const text = file(...parts);
    const whole = file(...parts, '', SUMMARY, 'old words');
    const { after, archive, log } = await reflect(t, whole);
    assert.equal(unclearLine(whole) === null, clear);
    assert.equal(after, clear ? `${text}\n` : whole);
    assert.equal(archive.includes('old words'), clear);
    assert.ok(!archive.includes('KEEP'));
    assert.deepEqual(log.map((e) => e.kind), [clear ? 'memory-move' : 'memory-structure-unclear']);
  });
}

const stray = {
  'a stray fence above hides the Rules heading': [section('Old', 20_000), '```', 'cut short', RULES, '- r', '```', SUMMARY, '```', '- KEEP'],
  'a stray fence above hides the pinned heading': [RULES, '- r', section('Old', 20_000), '```', 'cut', PINNED, '- p', '```', SUMMARY, '```', '- KEEP'],
  'code in a list item that is not indented under it': [RULES, '- a', '  ```', '## x', '  ```', '- KEEP', section('Old', 20_000)],
  'a stray fence inside Rules': [RULES, '- a', '```', 'cut short', '- b', '```', SUMMARY, '```', '- KEEP', section('Old', 20_000)],
  'a heading in preformatted HTML': [RULES, '<pre>', SUMMARY, '</pre>', '- KEEP'],
  'HTML that a no-break space does not end': [RULES, '<div>', '&nbsp;', '\u00A0', SUMMARY, '</div>', '', '- KEEP']
};
for (const [name, parts] of Object.entries(stray)) {
  test(`${name}: nothing moves, and the log says why once`, async (t) => {
    const text = file(...parts);
    assert.ok(unclearLine(text) > 0);
    const { after, archive, log, backups } = await reflect(t, text, 3);
    assert.equal(after, text);
    assert.equal(archive, '');
    assert.equal(backups, 0);
    assert.deepEqual(log.map((e) => e.kind), ['memory-structure-unclear']);
    assert.equal(verifyMove(text, file('gone'), text.split('\n'), 'sections').reason, 'structure-unclear');
  });
}

test('a stray fence away from Rules and the pinned notes stops nothing', () => {
  const below = ['## Old', '```js', 'never closed', '## New', 'body'];
  assert.equal(unclearLine(file(RULES, '- Run ```npm test``` first.', PINNED, '- p', ...below)), null);
  assert.equal(unclearLine(file(RULES, '```', 'x', '```', '- r', PINNED, '- p', '## Old', '```', 'x', '```')), null);
  // With a block in Rules, the fence that has no partner may belong to it.
  assert.equal(unclearLine(file(RULES, '```', 'x', '```', '- r', ...below)), 7);
});

test('a quoted region heading that is indented, as the agent is told, is fine', () => {
  assert.equal(unclearLine(file(RULES, '- r', '## Old', '```', RULES, '```')), 5);
  assert.equal(unclearLine(file(RULES, '- r', '## Old', '```', `  ${RULES}`, '```')), null);
});

test('trimming one large section never cuts a code block in two', () => {
  const block = ['```', ...filler('log', 30_000), '## in the log', '```'];
  // The cut would land in the block: the whole block leaves.
  const early = file(RULES, '- r', '## Log', ...block, ...filler('note', 15_000), '## Next', 'body');
  const a = planRecentMove(early, 12, { needsRules: true });
  assert.ok(!a.after.includes('```'));
  assert.ok(a.after.includes('- note 0 '));
  assert.equal(countSections(a.after), 3);
  // The block holds the newest line: it stays whole, what is above it leaves.
  const late = file(RULES, '- r', '## Log', ...filler('note', 15_000), ...block, '## Next', 'body');
  const b = planRecentMove(late, 12, { needsRules: true });
  assert.ok(b.after.includes(block.join('\n')));
  assert.ok(!b.after.includes('- note 0 '));
  assert.equal(countSections(b.after), 3);
});

test('a section with no good cut does not hold up the others', async (t) => {
  const text = file(
    RULES, '```', 'npm test', '```', '- r', ...Array.from({ length: 6 }, (_, i) => section(`task ${i}`, 12_000)),
    section('Live', 25_000), '<!--', filler('hidden', 5_000), '```js', '-->', filler('new', 18_000)
  );
  assert.deepEqual(structureDoubts(text), []);
  const { log, after } = await reflect(t, text);

  assert.deepEqual(log.map((e) => e.kind), ['memory-move']);
  assert.ok(!after.includes('## task 0'));
  assert.equal(rulesBodyOf(after), rulesBodyOf(text));
});

test('a cut that would leave half a comment with a fence in it moves on', async (t) => {
  const text = file(
    RULES, '- r', section('Live', 60_000), '<!--', `- hidden ${'x'.repeat(60)}`, '```js', '-->', filler('new', 20_400)
  );
  const { log, after } = await reflect(t, text, 2);

  assert.deepEqual(log.map((e) => [e.kind, e.trimmed]), [['memory-move', 1]]);
  assert.ok(!after.includes('- Live 0 ') && !after.includes('hidden') && !after.includes('```'));
  assert.ok(after.includes('- new 0 '), 'no more left than that');
  assert.equal(rulesBodyOf(after), rulesBodyOf(text));
});

test('a long comment with a code block in it does not hold up the section', async (t) => {
  const comment = ['<!--', '```text', ...filler('hidden', 60_000), '```', '-->'];
  const { log, after } = await reflect(t, file(RULES, '- r', '## Live', comment, filler('new', 8_000)));

  assert.deepEqual(log.map((e) => [e.kind, e.trimmed]), [['memory-move', 1]]);
  assert.ok(!after.includes('hidden') && !after.includes('```') && !after.includes('-->'));
  assert.ok(after.includes('- new 0 '), 'the notes below the comment stay');

  // The newest line closes this one, and the newest line never leaves.
  const toTheEnd = ['<!--', filler('hidden', 60_000), '```js', 'x -->'].flat();
  assert.equal(planRecentMove(file(RULES, '- r', '## Live', '- note', toTheEnd), 12, { needsRules: true }), null);
});

test('a tag in a numbered list does not hide the headings below the list', async (t) => {
  // The indented command makes some readers unsure of the "2." below it.
  for (const tag of [['<div>ok</div>'], ['<details>', '   text', '   </details>'], ['<!-- note -->']]) {
    const text = file(
      RULES, '- KEEP', '## Setup', '1. Install', '', '       npm ci', '', '2. Check', `   ${tag[0]}`, tag.slice(1), '3. Done', '',
      section('Live', 70_000)
    );
    assert.deepEqual(structureDoubts(text), [], tag[0]);
    assert.deepEqual((await reflect(t, text)).log.map((e) => e.kind), ['memory-move'], tag[0]);
  }
});

test('the notes between two long comments stay when the first one leaves', () => {
  const rows = (tag, count) => Array.from({ length: count }, (_, i) => `${tag} ${i} ${'x'.repeat(92)}`);
  const comment = (tag, count) => ['<!--', '```text', ...rows(tag, count), '```', '-->'];
  // The cut lands at every depth of the first comment.
  for (let newer = 60; newer <= 185; newer += 5) {
    const text = file(RULES, '- r', '## Live', comment('old', 700), '- IMPORTANT', comment('new', newer), '- latest');
    const { after } = planRecentMove(text, 12, { needsRules: true });
    assert.ok(after.startsWith(file(RULES, '- r', '## Live', '- IMPORTANT', '<!--')), `${newer} newer lines`);
  }
});

test('one cut the whole file refuses does not hold up the others', async (t) => {
  // Without the long line, the indented one is code, and the fence below that
  // never closes could end it.
  const text = file(
    '## A', 'x'.repeat(45_000), '    y', RULES, '- KEEP', '## B', '```', 'z', section('C', 60_000)
  );
  assert.deepEqual(structureDoubts(text), []);
  const { log, after } = await reflect(t, text, 2);

  assert.deepEqual(log.map((e) => [e.kind, e.trimmed]), [['memory-move', 1]]);
  assert.ok(after.includes('x'.repeat(45_000)), 'A keeps every line');
  assert.ok(!after.includes('- C 0 ') && after.length < 45_000 + 21_000);
  assert.equal(rulesBodyOf(after), '- KEEP');
});

test('the check of a move takes little memory, however long a heading is', () => {
  const script = `
    const loadTs = require(${JSON.stringify(path.join(__dirname, 'load-ts.cjs'))});
    const { planSummaryMove, verifyMove } = loadTs('src/main/reflect.ts');
    const text = ['## ' + 'h'.repeat(24000), ...Array(12000).fill('x'), ${JSON.stringify(SUMMARY)}, 'old'].join('\\n');
    const plan = planSummaryMove(text);
    if (!verifyMove(text, plan.after, plan.batches.flatMap((b) => b.lines), 'summaries').ok) process.exit(3);`;
  const run = spawnSync(process.execPath, ['--max-old-space-size=256', '-e', script], { encoding: 'utf8', timeout: 60_000 });
  assert.ifError(run.error);
  assert.equal(run.status, 0, run.stderr.slice(0, 400) || `signal ${run.signal}`);
});

test('a rule under a summary heading that is no heading stays', async (t) => {
  const inputs = {
    'a fence that a lone carriage return ends': ['```js\rconst s = `x`;', SUMMARY, 'sample', '```'],
    'a fence that a lone carriage return hides in a block': ['```', 'x\r```', '<!--', '```', SUMMARY, 'sample', '-->'],
    'a tag under a heading underlined with two dashes': ['Title', '--', '<span>', SUMMARY, 'example', ''],
    'a full-width space in a tag': ['<img alt=a\u3000b>', SUMMARY, 'example', ''],
    'a full-width space and a letter no attribute has': ['<img alt=a\u3000圖>', SUMMARY, 'example', ''],
    'a comment under a number that some readers take for text': [
      '    x', '2. check', '   <!--', 'example', '', SUMMARY, 'example', '-->', ''
    ],
    'the same with a blank line under the code': [
      '    x', '', '2. check', '   <!--', 'example', '', SUMMARY, 'example', '-->', ''
    ],
    'the same with a tag that a blank line ends': ['    x', '', '2. check', '   <div>', SUMMARY, 'example', ''],
    'the same with a blank line above the comment': [
      '    x', '2. check', '', '   <!--', 'example', '', SUMMARY, 'example', '-->', ''
    ]
  };
  for (const [name, lines] of Object.entries(inputs)) {
    const text = file(RULES, lines, '- KEEP', '## Real', 'ok');
    const { log, after } = await reflect(t, text);
    assert.equal(after, text, name);
    assert.deepEqual(log.map((e) => e.kind), ['memory-structure-unclear'], name);
  }
});

test('a summary heading only this app would read as one does not leave', async (t) => {
  for (const gap of ['\u3000', '\u00a0', '\u2028']) {
    const text = file(RULES, 'text', SUMMARY.replace('## ', `##${gap}`), '- KEEP', '## Live', 'ok');
    assert.equal((await reflect(t, text)).after, text, JSON.stringify(gap));
  }
});

test('any space after ## names a region that stays', async (t) => {
  for (const gap of ['  ', '\t', '\u3000']) {
    const as = (heading) => heading.replace('## ', `##${gap}`);
    const text = file(as(RULES), '- KEEP', as(PINNED), '- note', gap === '\u3000' ? SUMMARY : as(SUMMARY), 'old words', section('Live', 90_000));
    const parsed = parseMemory(text);
    assert.deepEqual([parsed.rules, parsed.pinned, parsed.condensed], ['- KEEP', '- note', 'old words'], JSON.stringify(gap));
    const { after, archive } = await reflect(t, text, 2);
    assert.ok(after.startsWith(file(as(RULES), '- KEEP', as(PINNED), '- note', '## Live')), JSON.stringify(gap));
    assert.ok(archive.includes('old words') && !archive.includes('KEEP') && !archive.includes('- note'));
  }
  // An old summary in a small file moves, so a doubt holds it up.
  const small = file(RULES, '- r\r', '- s\rt', '##  🗜 Condensed history', 'old');
  assert.equal(doubtsToMend(small, structureDoubts(small), 16_384).length, 1);
  const marked = file(`\uFEFF${SUMMARY}`, 'old\rwords', RULES, '- r');
  assert.equal(doubtsToMend(marked, structureDoubts(marked), 16_384).length, 1);
  // A long line in Rules is over the size a recent section is cut at.
  const long = file('##  📏 Rules (never moved)', '- KEEP', 'x'.repeat(70_000), 'last');
  assert.equal((await reflect(t, long)).after, long);
});

test('a doubt is worth mending when it holds up the pinned notes, whatever the size setting', () => {
  const text = file(RULES, '- r', PINNED, notesOver(1), '<!-- open', '## Next');
  const doubts = structureDoubts(text);
  assert.equal(doubts.length, 1);
  assert.deepEqual(doubtsToMend(text, doubts, 200_000), doubts);
});

test('a doubt is worth mending when Rules look too long, whatever the size setting', () => {
  const unclear = (bytes) => file(RULES, '```', 'cut', filler('rule', bytes), PINNED, '- p', section('Old', 19_000 - bytes));
  for (const [bytes, want] of [[17_000, 1], [2_000, 0]]) {
    const text = unclear(bytes);
    assert.equal(structureDoubts(text).length, 1);
    assert.equal(doubtsToMend(text, structureDoubts(text), 32_768).length, want, `${bytes} bytes of rules`);
  }
});

test('the first doubt is the one nearest the top of the file', () => {
  const quotedBelow = ['<!-- open', '## x', '-->', '', '```', PINNED, '```'];
  const lines = structureDoubts(file(RULES, ...quotedBelow)).map((doubt) => doubt.line);
  assert.ok(lines.length > 1);
  assert.deepEqual(lines, [...lines].sort((a, b) => a - b));
  const handoff = planHandoffTrim(file('```', '## A', '<!-- open', '## B', '-->', '## C'), { maxSections: 1 }).doubts.map((doubt) => doubt.line);
  assert.ok(handoff.length > 1);
  assert.deepEqual(handoff, [...handoff].sort((a, b) => a - b));
});

test('the gate takes the cap the pinned notes were planned with', () => {
  const text = file(RULES, '- r', PINNED, '- one', '- two', '- three');
  const plan = planPinnedMove(text, { cap: 12 });
  assert.equal(verifyMove(text, plan.after, plan.exact, 'pinned', 12).ok, true);
  assert.equal(verifyMove(text, plan.after, plan.exact, 'pinned').reason, 'pinned-altered');
});

test('a code block in the pinned notes moves whole, blank lines included', () => {
  const block = ['```sh', 'one', '', '## two', '```'];
  const text = file(RULES, '- r', PINNED, ...block, ...filler('fact', PINNED_NOTES_CAP_BYTES), '## Old', 'body');
  const plan = planPinnedMove(text, { needsRules: true, step: 4 });
  assert.deepEqual(plan.exact, block);
  assert.equal(plan.after, text.replace(`${block.join('\n')}\n`, ''));
  assert.equal(plan.pinnedBytesBefore, pinnedNotesBytesOf(text));
  assert.equal(verifyMove(text, plan.after, plan.exact, 'pinned').ok, true);
});

test('the gate lets pinned notes go only oldest first, over the cap, in their own step', () => {
  const notes = filler('fact', PINNED_NOTES_CAP_BYTES + 100);
  const text = file(RULES, '- r', PINNED, ...notes, '## Old', 'body');
  const without = (line, from = text) => from.replace(`${line}\n`, '');
  const gate = (line, what, from) => verifyMove(from ?? text, without(line, from), [line], what);
  assert.equal(gate(notes[0], 'pinned').ok, true);
  assert.equal(gate(notes[0], 'sections').reason, 'pinned-altered');
  assert.equal(gate(notes.at(-1), 'pinned').reason, 'pinned-altered');
  assert.equal(gate('- one', 'pinned', file(RULES, '- r', PINNED, '- one', '- two')).reason, 'pinned-altered');
  assert.equal(gate('body', 'sections').ok, true);
  // Twelve bytes over the cap is one note, not all of them.
  const all = file(RULES, '- r', PINNED, ...notesOver(12, '- <repo>/src'));
  const plan = planPinnedMove(all, { needsRules: true });
  assert.deepEqual(plan.exact, ['- <repo>/src']);
  const pinned = all.trimEnd().split('\n').slice(3);
  assert.equal(verifyMove(all, file(RULES, '- r', PINNED), pinned, 'pinned').reason, 'pinned-altered');
  assert.equal(verifyMove(all, file(RULES, '- r', PINNED, pinned.at(-1)), pinned.slice(0, -1), 'pinned').reason, 'pinned-altered');
});

test('an HTML block does not make one note of the pinned notes under it', () => {
  for (const first of [['<details><summary>Links</summary>', '</details>'], ['<br>'], ['<hr />']]) {
    const notes = notesOver(4, ...first);
    notes.splice(-1, 0, '');
    const text = file(RULES, '- r', PINNED, ...notes);
    const plan = planPinnedMove(text, { needsRules: true });
    assert.deepEqual(plan.exact, first.slice(0, 1));
    assert.equal(verifyMove(text, plan.after, plan.exact, 'pinned').ok, true);
  }
});

test('the gate refuses a plan that changes what a line that stays is', () => {
  const block = ['- Setup', '    ```sh', '    npm test', '  ```'];
  const text = file(RULES, '- r', PINNED, ...notesOver(2, ...block), '## Next', '```sh', 'npm test', '```');
  const drop = (n) => verifyMove(text, text.replace(`${block.slice(0, n).join('\n')}\n`, ''), block.slice(0, n), 'pinned');
  for (const n of [1, 2, 3]) assert.equal(drop(n).reason, 'reading-changed', `${n} lines of the block`);
  assert.equal(drop(4).ok, true);
  assert.deepEqual(planPinnedMove(text, { needsRules: true }).exact, block);

  // The closing fence would open a block and take in the next heading.
  const notes = file(RULES, '- r', '## Notes', ...filler('old', 37_000), '- Setup', '    ```sh', ...filler('log', 24_000).map((l) => `    ${l}`), '  ```', '## Next', '```sh', 'npm test', '```');
  const plan = planRecentMove(notes, 12, { needsRules: true });
  assert.equal(countSections(plan.after), 3);
  assert.ok(plan.after.includes('- Setup\n    ```sh'));
  const held = plan.batches.flatMap((b) => b.lines);
  assert.equal(verifyMove(notes, plan.after, held, 'sections').ok, true);
  assert.equal(verifyMove(notes, plan.after.replace('- Setup\n', ''), [...held, '- Setup'], 'sections').reason, 'reading-changed');
});

test('the gate tells two equal lines apart by what they are', () => {
  // The first "## Usage" is code and leaves; the one that stays is a heading.
  const text = file(RULES, '- r', '## Old', '```', '## Usage', '```', '## Usage', 'body', '## New', 'y');
  const plan = planRecentMove(text, 2, { needsRules: true });
  assert.equal(plan.after, file(RULES, '- r', '## Usage', 'body', '## New', 'y'));
  assert.equal(verifyMove(text, plan.after, plan.batches.flatMap((b) => b.lines), 'sections').ok, true);
});

test('a code block takes only its own list item with it', async (t) => {
  // Two bytes over: the first line is enough, whatever stands further down the list.
  const list = ['- Projects', ...Array.from({ length: 400 }, (_, i) => `  - ${i} ${'x'.repeat(90)}`)];
  const setup = ['  - Setup', '    ```sh', '    npm test', '    ```'];
  const text = file(RULES, '- r', PINNED, ...notesOver(2, ...list, ...setup));
  const { after, results } = await reflect(t, text);
  assert.equal(after, text.replace('- Projects\n', ''));
  assert.deepEqual(results.map((r) => r.reason), ['moved']);
  assert.deepEqual(scanSections([...list, ...setup]).units, [{ start: 401, end: 405 }]);

  // A list that ends in a block still shrinks from the top.
  const one = file(RULES, '- r', PINNED, ...list, ...list.slice(1, 200), '  ```', '  x', '  ```');
  const plan = planPinnedMove(one, { needsRules: true });
  assert.ok(plan.exact.length < 150 && plan.pinnedBytesAfter <= PINNED_NOTES_CAP_BYTES);
});

test('notes in an HTML comment leave up to a cut that changes no other line', async (t) => {
  const comment = ['<!--', '```sh', 'echo hello', '```', '-->', ''];
  const text = file(RULES, '- r', PINNED, ...notesOver(2, ...comment), section('Old', 71_000));
  const { after, results } = await reflect(t, text);
  assert.deepEqual(results.map((r) => [r.what, r.reason]), [['pinned', 'moved'], ['sections', 'moved']]);
  assert.ok(!after.includes('echo hello'));
  assert.ok(!after.includes('```'));
});

test('the gate refuses a heading that leaves without its text, or text without its unit', () => {
  const text = file(RULES, '- r', '## Dead', 'kept', '## Live', 'next');
  assert.equal(verifyMove(text, text.replace('## Live\n', ''), ['## Live'], 'sections').reason, 'reading-changed');
  const empty = file(RULES, '## Live', 'next');
  assert.equal(verifyMove(empty, empty.replace(`${RULES}\n`, ''), [RULES], 'sections').reason, 'rules-altered');
  const pinned = file(RULES, '- r', PINNED, ...notesOver(2, '- Setup', '  ```sh', '  ok', '  ```'));
  assert.equal(verifyMove(pinned, pinned.replace('- Setup\n', ''), ['- Setup'], 'pinned').reason, 'pinned-altered');
});

test('a pinned note whose block closes at another indent leaves before the next one', () => {
  const note = ['- note', '    ```js', '    code', '  ```'];
  const text = file(RULES, '- r', PINNED, ...notesOver(10, ...note), RULES, '```', 'x', '```', '- KEEP');
  const plan = planPinnedMove(text, { needsRules: true });
  assert.deepEqual(plan.exact, note);
  assert.equal(verifyMove(text, plan.after, plan.exact, 'pinned').ok, true);
});

test('pinned notes on the first line, behind a byte order mark, move like any other', () => {
  const text = `\uFEFF${file(PINNED, '- oldest', ...filler('fact', PINNED_NOTES_CAP_BYTES), RULES, '- r')}`;
  const plan = planPinnedMove(text, { needsRules: true });
  assert.equal(plan.exact[0], '- oldest');
  assert.equal(verifyMove(text, plan.after, plan.exact, 'pinned').ok, true);
});

test('an ordered list reads the same once its first items have left', async (t) => {
  const list = ['1. Setup', '2. ```js', '   x', '   ```'];
  const text = file(RULES, '- r', PINNED, ...notesOver(2, ...list), '## Next', 'body');
  const { after, results } = await reflect(t, text, 3);
  assert.equal(after, text.replace('1. Setup\n', ''));
  assert.ok(results.every((r) => r.reason === 'moved' || r.reason === 'nothing-to-move'), JSON.stringify(results));
  assert.equal(unclearLine(after), null);
});

test('a file that changed meanwhile is left alone, whatever was added', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced swap '));
  t.after(() => removeHive(dir));
  const at = path.join(dir, 'memory.md');
  assert.deepEqual(fs.readdirSync(dir), []);
  // A closing fence makes the summary an example. Text on the last line has no newline before it.
  for (const [read, added] of [
    [file(RULES, 'rule', SUMMARY, 'old'), 'more history\n'],
    [file(RULES, 'rule', '## Notes', '```md', SUMMARY, 'sample', '## Example', 'done'), '```\n'],
    [`${file(SUMMARY, 'old', RULES)}- Must run npm`, ' test\n']
  ]) {
    const { after } = planSummaryMove(read);
    fs.writeFileSync(at, read + added);
    assert.equal(swapOver(at, read, after).reason, 'changed-during-condense');
    assert.equal(fs.readFileSync(at, 'utf8'), read + added);
    fs.writeFileSync(at, read);
    assert.equal(swapOver(at, read, after).ok, true);
    assert.equal(fs.readFileSync(at, 'utf8'), after);
    assert.deepEqual(fs.readdirSync(dir), ['memory.md'], 'no temporary file stays');
  }
});

test('a small file is looked at again once its fences are mended, and the log line is once a day', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced mend '));
  t.after(() => removeHive(home));
  const at = path.join(home, 'hive', 'agents', 'pam', 'memory.md');
  fs.mkdirSync(path.dirname(at), { recursive: true });
  const log = [];
  let now = Date.UTC(2026, 11, 22);
  const job = new MemoryReflector(
    () => home,
    () => ({ enabled: true, intervalMs: 60_000, byteTriggerPct: 50, sectionTrigger: 40, recentKeep: 12, minBytes: 16_384 }),
    (e) => log.push(e.kind), () => now
  );
  const run = async (...parts) => { fs.writeFileSync(at, file(...parts)); return (await job.reflectNow()).map((r) => r.reason); };
  assert.deepEqual(await run(RULES, '```', 'oops', SUMMARY, 'old'), ['structure-unclear']);
  assert.deepEqual(await job.reflectNow(), [], 'an unchanged file is not read again');
  now += 3_600_000;
  assert.deepEqual(await run(RULES, '```', 'oops again', SUMMARY, 'old'), ['structure-unclear']);
  assert.deepEqual(log, ['memory-structure-unclear']);
  now += 86_400_000;
  assert.deepEqual(await run(RULES, '```', 'and again', SUMMARY, 'old'), ['structure-unclear']);
  assert.equal(log.length, 2);
  assert.deepEqual(await run(RULES, '```', 'mended', '```', SUMMARY, 'old'), ['moved']);
  assert.equal(fs.readFileSync(at, 'utf8'), file(RULES, '```', 'mended', '```'));
  // An old summary that comes back later is seen too.
  assert.deepEqual(await run(RULES, '- r'), []);
  assert.deepEqual(await run(RULES, '- r', SUMMARY, 'restored'), ['moved']);
});

test('a pinned code block over the step leaves whole, in archive batches within it', async (t) => {
  const block = ['```', ...Array.from({ length: 200 }, (_, i) => `${i} ${'x'.repeat(1000)}`), '```'];
  const { after, archive, log } = await reflect(t, file(RULES, '- r', PINNED, ...block, '- newest'));
  assert.equal(after, file(RULES, '- r', PINNED, '- newest'));
  // The batches, put together again, are the block line for line.
  const back = [];
  for (let rest = archive.split('\n'); rest.length > 1;) {
    const n = Number(/ \((\d+) lines\) -->$/.exec(rest[0])[1]);
    back.push(...rest.slice(1, n + 1));
    rest = rest.slice(n + 1);
  }
  assert.deepEqual(back, block);
  const move = log.find((e) => e.kind === 'memory-move');
  assert.equal(move.batches, Math.ceil(200 / Math.floor(MOVE_STEP_BYTES / 1005)));
});

test('a kept block keeps the list item it is in', () => {
  // Over the size to trim to, so the cut goes as far down as it may.
  const item = ['- bullet', '  ```js', ...filler('log', 28_000).map((l) => `  ${l}`), '  ```'];
  const text = file(RULES, '- r', '## Log', ...filler('note', 30_000), ...item, '## Next', 'body');
  const { after, batches } = planRecentMove(text, 12, { needsRules: true });
  assert.equal(after, file(RULES, '- r', '## Log', ...item, '## Next', 'body'));
  assert.equal(verifyMove(text, after, batches.flatMap((b) => b.lines), 'sections').ok, true);
});

test('a date in a code example does not date the archive line', () => {
  const plan = planRecentMove(file(RULES, '- r', '## old', '```', '## 2030-01-01', '```', '## new', 'ok'), 1);
  assert.deepEqual(plan.batches.map((b) => b.dates), [[]]);
  // The second batch starts inside the block.
  const inset = planRecentMove(file(RULES, '- r', '## Old', '', '    2030-01-01 log', '', '- 2026-01-01 done', '## New', 'y'), 1);
  assert.deepEqual(inset.batches.map((b) => b.dates), [['2026-01-01']]);
  const long = ['```md', '2029-01-01 log', ...Array.from({ length: 34 }, () => 'a'.repeat(980)), '## 2030-01-01', '```', '- 2026-05-01 done'];
  const parts = planRecentMove(file(RULES, '- r', '## Old', ...long, '## New', 'y'), 1);
  assert.deepEqual(parts.batches.map((b) => b.dates), [[], ['2026-05-01']]);
});

test('a plan the gate would refuse leaves no backup behind', (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced gate '));
  t.after(() => removeHive(home));
  const log = [];
  const job = new MemoryReflector(() => home, () => ({}), (e) => log.push(e));
  const text = file(RULES, '- r', '## Old', 'x');
  const plan = { after: file(RULES, '## Old', 'x'), batches: [{ lines: ['- r'], what: 'x', dates: [] }] };
  assert.equal(job.applyMove(home, 'pam', path.join(home, 'memory.md'), text, plan, 'sections').reason, 'rules-altered');
  assert.deepEqual(fs.readdirSync(home), []);
});

test('a handoff section keeps the code example written in it', () => {
  const work = (n) => [`## W-${n} | title ${n}`, `_touched: 2026-12-${String(n + 1).padStart(2, '0')}T00:00:00Z_`, 'State: x', ''];
  const newest = ['## W-99 | newest', '_touched: 2026-12-22T00:00:00Z_', '```md', '## Example', '```', 'Next: ship', ''];
  const plan = planHandoffTrim(file('# Handoff: Pam', '', ...Array.from({ length: 12 }, (_, i) => work(i)), newest));
  assert.deepEqual(plan.moved.map((s) => s.workId), ['W-0']);
  assert.ok(plan.keep.includes(newest.join('\n')));
});

test('a handoff time in a code example does not date the section', () => {
  const work = Array.from({ length: 12 }, (_, i) => [`## W-${i}`, `_touched: 2026-01-${String(i + 1).padStart(2, '0')}_`]);
  const plan = planHandoffTrim(file('## Old', '```md', '_touched: 2030-01-01_', '```', ...work));
  assert.deepEqual(plan.moved.map((s) => s.workId), ['Old']);
});

test('a handoff with a fence that hides where work ends is not trimmed, and says so', (t) => {
  const work = Array.from({ length: 12 }, (_, i) => [`## W${i}`, `_touched: 2026-12-${String(i + 1).padStart(2, '0')}_`, 'Next: x']);
  // A closing fence at another indent is still a closing fence.
  const newest = ['## W99', '_touched: 2026-12-22_', ' ```md', '## Example', '```', 'Next: ship'];
  assert.deepEqual(planHandoffTrim(file(...work, newest)).moved.map((s) => s.workId), ['W0']);
  const old = ['## W99', ' ```md', '_touched: 2099-01-01_', '```', '_touched: 2020-01-01_'];
  assert.deepEqual(planHandoffTrim(file(...work, old)).moved.map((s) => s.workId), ['W99']);

  const tag = ['## W99', '- <repo>/src', '_touched: 2026-12-22_', 'Next: ship'];
  assert.deepEqual(planHandoffTrim(file(...work, tag)).moved.map((s) => s.workId), ['W0']);

  const indented = ['## W99 | <textarea> API', '', '    _touched: 2020-01-01_', '', '_touched: 2026-12-23_'];
  assert.deepEqual(planHandoffTrim(file(...work, indented)).moved.map((s) => s.workId), ['W0']);
  assert.equal(scanSections(indented).sections[0].heading, indented[0]);

  const text = file(...work, '## W99', '- ```md', '## Example', '  ```', 'Next: ship');
  assert.deepEqual(planHandoffTrim(text), { keep: text, moved: [], doubts: [{ line: 37, cause: 'fence' }, { line: 39, cause: 'fence' }] });
  assert.deepEqual(planHandoffTrim(file('## W1', '- ```md', '## Example', '  ```')).doubts, [], 'nothing to trim, nothing to say');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced handoff '));
  t.after(() => removeHive(dir));
  fs.writeFileSync(path.join(dir, 'handoff.md'), text);
  assert.equal(trimHandoff(dir, '2026-12-22T00:00:00Z').reason, 'structure-unclear');
  assert.deepEqual(fs.readdirSync(dir), ['handoff.md']);
});

test('a handoff over its section limit says so when a block hides the rest of its headings', () => {
  const work = Array.from({ length: 20 }, (_, i) => [`## W${i}`, `_touched: 2026-12-${String(i + 1).padStart(2, '0')}_`, '- x', '']);
  for (const [open, close] of [['<!-- note', '-->'], ['<pre>', '</pre>']]) {
    const cut = planHandoffTrim(file(...work.slice(0, 5), open, ...work.slice(5)));
    assert.deepEqual([cut.moved, cut.doubts], [[], [{ line: 20, cause: 'html' }]], open);
    const mended = planHandoffTrim(file(...work.slice(0, 5), open, close, ...work.slice(5)));
    assert.deepEqual([mended.moved.length, mended.doubts], [8, []], open);
  }
});

test('a handoff time that is indented like code still dates its section', () => {
  const text = file('## New', '', '    _touched: 2026-12-24_', '', '## Old', '_touched: 2026-01-01_');
  assert.deepEqual(planHandoffTrim(text, { maxSections: 1 }).moved.map((s) => s.workId), ['Old']);
});

test('a file without code blocks loses its oldest sections, whole', () => {
  const text = file(RULES, '- r', PINNED, '- p', '## Recent', ...Array.from({ length: 8 }, (_, i) => section(`task ${i}`, 12_000)));
  const plan = planRecentMove(text, 12, { needsRules: true });
  assert.equal(plan.sections, 5);
  assert.equal(plan.after, file(RULES, '- r', PINNED, '- p', '## Recent', ...[5, 6, 7].map((i) => section(`task ${i}`, 12_000))));
});

test('no file an agent could write takes long to read', () => {
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('\n');
  // What each must give: read to the end, a stray fence, or a doubt.
  const inputs = {
    'fences that never close': ['stray', many(40_000, () => '```js')],
    'list items that each open a fence': ['doubt', many(40_000, () => '- ```js')],
    'blocks in one list item': ['read', `- Parent\n${many(8_000, () => '  ```\n  x\n  ```')}`],
    'fences each longer than the last': ['stray', `${many(500, (i) => `${'`'.repeat(i + 3)}a`)}${'\nx'.repeat(40_000)}`],
    'strays in turn': ['stray', many(300, (i) => `${(i % 2 ? '~' : '`').repeat(400 - i)}`) + '\nx'.repeat(40_000)],
    'HTML that never ends': ['doubt', many(40_000, () => '<!-- <pre>')],
    'a divider of many dashes': ['read', '- '.repeat(20_000)],
    'lists in one line': ['doubt', `${'- '.repeat(20_000)}x`],
    'a tag with many attributes': ['read', `<a${' b="c"'.repeat(20_000)}${' '.repeat(20_000)}!`],
    'lists ever deeper': ['doubt', many(3_000, (i) => `${' '.repeat(i * 2)}- a`)],
    'links': ['read', '[a](b '.repeat(40_000)],
    // Megabytes on one line: a pattern that repeats a group runs out of stack.
    'a divider of megabytes': ['read', '-'.repeat(4_000_000)],
    'a quote nested megabytes deep': ['read', `${'>'.repeat(4_000_000)}x`],
    'markers in a quote, then a fence': ['read', `> ${'- '.repeat(2_000_000)}\`\`\``],
    'a tag with megabytes of attributes': ['read', `<a${' b'.repeat(2_500_000)}>x`]
  };
  for (const [name, [want, text]] of Object.entries(inputs)) {
    const at = Date.now();
    const { doubts, strays, sections } = scanSections([...text.split('\n'), '', '## End']);
    assert.ok(Date.now() - at < 3000, `${name}: ${Date.now() - at} ms`);
    assert.equal(doubts.length ? 'doubt' : strays.length ? 'stray' : sections.length === 1 ? 'read' : 'lost', want, name);
  }
  const at = Date.now();
  assert.equal(rulesBodyOf(file(RULES, `${' '.repeat(100_000)}x`)).trim(), 'x');
  assert.ok(Date.now() - at < 1000, 'a long run of spaces');
});

test('the agent is told once to mend its files, and not to sort by a wrong reading', async (t) => {
  const { HiveManager } = loadTs('src/main/hive.ts');
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced prompt '));
  t.after(() => removeHive(home));
  const hive = new HiveManager(() => home);
  const pam = { id: 'pam-1', name: 'Pam', provider: 'claude', cwd: home };
  await hive.ensureAgent(pam);
  const dir = path.join(home, 'hive', 'agents', 'pam-1');
  const prompt = () => hive.injectedPrompt(pam, dir, path.join(home, 'hive'));
  // The Rules heading is behind a stray fence, so the file reads as having none.
  fs.writeFileSync(path.join(dir, 'memory.md'), file('## Old', '```', 'cut', RULES, '- r', '```', section('New', 90_000)));
  const first = prompt();
  assert.match(first, /MEND YOUR/);
  assert.doesNotMatch(first, /SORT YOUR PINNED NOTES/);
  assert.doesNotMatch(prompt(), /MEND YOUR/);

  // A block that swallows the notes below Rules makes the list look too long.
  const tilde = file(RULES, '- r', '~~~', 'cut', '## Old', 'x'.repeat(17_000), '~~~', '## Example', '~~~', '- KEEP');
  fs.writeFileSync(path.join(dir, 'memory.md'), tilde);
  hive.memoryNoticeAt.clear();
  const second = prompt();
  assert.match(second, /MEND YOUR memory\.md \(near line 9\)/);
  assert.doesNotMatch(second, /RULES LIST IS TOO LONG/);

  // A small file with a summary to move, and a handoff.md over its limit.
  fs.writeFileSync(path.join(dir, 'memory.md'), file(RULES, '```', 'cut', SUMMARY, 'old'));
  fs.writeFileSync(path.join(dir, 'handoff.md'), file(...Array.from({ length: 13 }, (_, i) => `## W${i}`), '```', 'cut'));
  hive.memoryNoticeAt.clear();
  assert.match(prompt(), /MEND YOUR memory\.md \(near line 2\) AND handoff\.md \(near line 14\):/);
});

test('the notice names the cure for what makes the file unclear, and the cure works', async (t) => {
  const { HiveManager } = loadTs('src/main/hive.ts');
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md fenced cure '));
  t.after(() => removeHive(home));
  const hive = new HiveManager(() => home);
  const pam = { id: 'pam-1', name: 'Pam', provider: 'claude', cwd: home };
  await hive.ensureAgent(pam);
  const dir = path.join(home, 'hive', 'agents', 'pam-1');
  const notice = (text) => {
    fs.writeFileSync(path.join(dir, 'memory.md'), text);
    hive.memoryNoticeAt.clear();
    return hive.injectedPrompt(pam, dir, path.join(home, 'hive')).split('\n').find((l) => l.startsWith('MEND YOUR')) ?? '';
  };
  const rest = section('Old', 20_000);
  for (const [name, cure, broken, mended] of [
    ['a fence', 'closing one', ['```', 'x', PINNED, '- p'], ['```', 'x', '```', PINNED, '- p']],
    ['a quoted heading', 'by two spaces', ['```', PINNED, '```'], ['```', `  ${PINNED}`, '```']],
    ['a comment', '"<!--" with "-->"', ['<!-- x', '', PINNED, '- p'], ['<!-- x -->', '', PINNED, '- p']],
    ['preformatted text', '"<pre>" with "</pre>"', ['<pre>', '', PINNED, '- p'], ['<pre>', '</pre>', '', PINNED, '- p']],
    ['a fence in preformatted text', 'out of "<pre>"', ['<pre>', '```', 'x', '```', '</pre>'], ['<pre>', 'x', '</pre>']],
    ['a tag', 'blank line under any other', ['<div>', PINNED, '- p'], ['<div>', '', PINNED, '- p']],
    ['a lone carriage return', 'newline in place of', [`- a\r${PINNED}`, '- p'], ['- a', PINNED, '- p']],
    ['deep lists', `at most ${MAX_LIST_DEPTH} levels`, [`${'- '.repeat(MAX_LIST_DEPTH + 1)}x`], [`${'- '.repeat(MAX_LIST_DEPTH)}x`]]
  ]) {
    const asked = notice(file(RULES, '- r', '', ...broken, rest));
    assert.ok(asked.includes(cure), `${name}: ${asked}`);
    assert.equal(notice(file(RULES, '- r', '', ...mended, rest)), '', name);
  }
  assert.doesNotMatch(notice(file(RULES, '- r\r## x', rest)), /<pre>|~~~|levels/, 'only the cure it needs');

  // The size below which nothing moves is a setting.
  const small = file(RULES, '```', 'cut', section('Old', 6_000));
  assert.equal(notice(small), '');
  hive.setMemoryMinBytes(() => 4_096);
  assert.match(notice(small), /memory\.md \(near line 2\)/);
  // Rules over their limit are not named in an unclear file, so it asks for the mend.
  hive.setMemoryMinBytes(() => 32_768);
  assert.match(notice(file(RULES, '```', 'cut', filler('rule', 17_000), PINNED, '- p')), /memory\.md \(near line 2\)/);

  // The agent starts even when its files cannot be looked at.
  hive.setMemoryMinBytes(() => { throw new Error('boom'); });
  assert.equal(notice(small), '');
  const events = fs.readFileSync(path.join(home, 'hive', 'log.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  assert.match(events.find((e) => e.kind === 'memory-notices-failed').detail, /^Error: boom/);
});
