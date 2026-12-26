/**
 * What the terminal says by itself (answers to a program's questions) versus
 * what a person types. src/shared/terminalReport.ts, and the saved-screen
 * paint in terminalPool.ts that depends on it.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { isTerminalReport } = loadTs('src/shared/terminalReport.ts');

test('cursor position answers are reports, in both forms', () => {
  for (const reply of [
    '\x1b[28;3R',      // ESC[6n
    '\x1b[?28;3R',     // ESC[?6n, the form Claude Code asks for; xterm answers this
    '\x1b[?1;1R',
    '\x1b[?24;80;1R'   // DECXCPR with a page number
  ]) assert.equal(isTerminalReport(reply), true, JSON.stringify(reply));
});

test('the other answers stay reports', () => {
  for (const reply of ['\x1b[?62;22c', '\x1b[>0;276;0c', '\x1b[0n', '\x1b[?1u', '\x1b[I', '\x1b[O',
    '\x1b]11;rgb:1e1e/1e1e/1e1e\x07']) assert.equal(isTerminalReport(reply), true, JSON.stringify(reply));
});

test('what a person types is never a report', () => {
  for (const typed of ['3R', 'a', '\r', '\x1b', '\x1b[A', '\x1b[1;5C', '\x1b[13u', 'Push and raise PR',
    '\x1b[?28;3Rhello', '\x1b[200~pasted\x1b[201~']) assert.equal(isTerminalReport(typed), false, JSON.stringify(typed));
});

test("a saved screen's answers are dropped, not sent to the starting process", () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src/renderer/src/components/terminalPool.ts'), 'utf8');
  // The paint sets the flag and clears it only from the write's own callback.
  assert.match(src, /entry\.paintingSaved = true;\s*term\.write\(screen, \(\) => \{ entry\.paintingSaved = false; \}\);/);
  // The keystroke path drops reports while it is set, before anything is written to the pty.
  const onData = src.indexOf('term.onData((data) => {');
  const drop = src.indexOf('if (entry.paintingSaved && isTerminalReport(data)) return;', onData);
  const write = src.indexOf('window.cth.writePty(ptyId, data', onData);
  assert.ok(onData > 0 && drop > onData && write > drop, 'the drop comes before the write');
});
