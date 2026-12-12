'use strict';

// Regression test for HarnessMD/munder-difflin#1015:
// After the app types `/compact ...` into a Claude seat, the bare `/compact`
// user line is followed by `compact_boundary`, `isCompactSummary`, `isMeta`,
// `<command-name>/compact</command-name>`, and `<local-command-stdout>...`
// with no `turn_duration` or assistant `stop_reason`. `sessionTurnRead` must
// treat the completed compact sequence as closed rather than holding every
// later send on `open-turn`.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { sessionTurnRead, turnMark } = loadTs('src/main/sessionTurn.ts');

function writeTranscript(lines) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-1015-'));
  const file = path.join(dir, 'session.jsonl');
  fs.writeFileSync(file, lines.map((l) => JSON.stringify(l)).join('\n') + '\n', 'utf8');
  return { dir, file };
}

test('sessionTurnRead returns closed after completed app-typed /compact sequence (#1015)', (t) => {
  const since = Date.parse('2026-12-12T00:00:00.000Z');
  const { dir, file } = writeTranscript([
    { type: 'user', message: { role: 'user', content: 'Earlier prompt' }, timestamp: '2026-12-12T00:01:00.000Z' },
    { type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text: 'Done.' }], stop_reason: 'end_turn' }, timestamp: '2026-12-12T00:01:10.000Z' },
    { type: 'system', subtype: 'turn_duration', durationMs: 10000, timestamp: '2026-12-12T00:01:10.000Z' },
    // App-typed /compact (bare string, not wrapped in <command-name>)
    { type: 'user', message: { role: 'user', content: '/compact Keep the current task, open files, decisions and next step' }, timestamp: '2026-12-12T00:02:00.000Z' },
    { type: 'system', subtype: 'compact_boundary', compactMetadata: { trigger: 'manual' }, timestamp: '2026-12-12T00:02:05.000Z' },
    { type: 'user', isCompactSummary: true, message: { role: 'user', content: 'Summary of conversation...' }, timestamp: '2026-12-12T00:02:05.100Z' },
    { type: 'user', isMeta: true, message: { role: 'user', content: '<local-command-caveat>Caveat: ...</local-command-caveat>' }, timestamp: '2026-12-12T00:02:05.200Z' },
    { type: 'user', message: { role: 'user', content: '<command-name>/compact</command-name>\n<command-message>compact</command-message>' }, timestamp: '2026-12-12T00:02:05.300Z' },
    { type: 'user', message: { role: 'user', content: '<local-command-stdout>Compacted (ctrl+o to see full summary)</local-command-stdout>' }, timestamp: '2026-12-12T00:02:05.400Z' },
  ]);
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  assert.equal(sessionTurnRead(file, since), 'closed');
});

test('sessionTurnRead still returns open while /compact is in flight before compact_boundary', (t) => {
  const since = Date.parse('2026-12-12T00:00:00.000Z');
  const { dir, file } = writeTranscript([
    { type: 'user', message: { role: 'user', content: '/compact Keep the current task' }, timestamp: '2026-12-12T00:02:00.000Z' },
  ]);
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  assert.equal(sessionTurnRead(file, since), 'open');
});

test('sessionTurnRead returns open for a real prompt sent after compaction completes', (t) => {
  const since = Date.parse('2026-12-12T00:00:00.000Z');
  const { dir, file } = writeTranscript([
    { type: 'user', message: { role: 'user', content: '/compact Keep the current task' }, timestamp: '2026-12-12T00:02:00.000Z' },
    { type: 'system', subtype: 'compact_boundary', timestamp: '2026-12-12T00:02:05.000Z' },
    { type: 'user', isCompactSummary: true, message: { role: 'user', content: 'Summary...' }, timestamp: '2026-12-12T00:02:05.100Z' },
    { type: 'user', message: { role: 'user', content: 'Continue with the next step' }, timestamp: '2026-12-12T00:03:00.000Z' },
  ]);
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  assert.equal(sessionTurnRead(file, since), 'open');
});

test('turnMark classes compact_boundary as end', () => {
  const mark = turnMark(JSON.stringify({ type: 'system', subtype: 'compact_boundary' }));
  assert.deepEqual(mark, { kind: 'end' });
});
