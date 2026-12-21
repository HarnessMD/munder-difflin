'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { buildTurns, classifyPrompt, parseWake, formatElapsed, turnDurationMs, stepCategory, stepDetail } = loadTs('src/shared/chatTurns.ts');
const { normalizeLine } = loadTs('src/main/historyNormalize.ts');
const { buildInboxWake } = loadTs('src/shared/hiveNudge.ts');

let n = 0;
const item = (kind, text, at, extra = {}) => ({ id: `${n}.0`, kind, at, text, offset: n++, ...extra });

test('a turn is a prompt, the steps on the way, and the last thing written', () => {
  const entries = buildTurns([
    item('user', 'Make me a logo', 1000),
    item('thinking', '', 2000),
    item('assistant', 'I will look at the brand folder first.', 3000),
    item('tool', 'Read: brand/colors.md', 4000, { tool: 'Read' }),
    item('tool', 'Write: out/logo.png', 9000, { tool: 'Write', path: 'out/logo.png' }),
    item('assistant', 'Done. The logo is in out/logo.png.', 10000)
  ]);
  assert.equal(entries.length, 1);
  const t = entries[0];
  assert.equal(t.type, 'turn');
  assert.equal(t.prompt.kind, 'person');
  assert.equal(t.prompt.text, 'Make me a logo');
  assert.deepEqual(t.steps.map((s) => s.kind), ['thinking', 'note', 'tool', 'tool']);
  assert.equal(t.steps[1].text, 'I will look at the brand folder first.');
  assert.equal(t.steps[3].path, 'out/logo.png');
  assert.equal(t.reply.text, 'Done. The logo is in out/logo.png.');
  assert.equal(turnDurationMs(t), 9000);
});

test('writing that a step follows is a remark, not the answer', () => {
  const [t] = buildTurns([
    item('user', 'Fix the bug', 1000),
    item('assistant', 'Looking now.', 2000),
    item('tool', 'Bash: npm test', 3000, { tool: 'Bash' })
  ]);
  assert.equal(t.reply, null);
  assert.deepEqual(t.steps.map((s) => s.kind), ['note', 'tool']);
  assert.equal(t.endedAt, 3000);
});

test('each prompt starts a turn, and a system line splits the conversation', () => {
  const entries = buildTurns([
    item('assistant', 'Earlier answer with no prompt on this page.', 500),
    item('user', 'One', 1000),
    item('assistant', 'First', 2000),
    item('system', 'Conversation compacted', 2500),
    item('assistant', 'Carrying on.', 2600),
    item('user', 'Two', 3000)
  ]);
  assert.deepEqual(entries.map((e) => e.type), ['turn', 'turn', 'divider', 'turn', 'turn']);
  assert.equal(entries[0].prompt, null);
  assert.equal(entries[0].reply.text, 'Earlier answer with no prompt on this page.');
  assert.equal(entries[2].text, 'Conversation compacted');
  assert.equal(entries[3].prompt, null);
  assert.equal(entries[4].prompt.text, 'Two');
  assert.equal(entries[4].reply, null);
});

test('a turn with no times has no duration', () => {
  const [t] = buildTurns([item('user', 'Hi', null), item('assistant', 'Hello', null)]);
  assert.equal(turnDurationMs(t), null);
});

test('mail from another agent is read out of the wake the app really types', () => {
  const wake = buildInboxWake([
    { id: 'm-1', from: 'god', act: 'request', subject: 'Ship the landing page', body: 'Use the new copy.\nTell me when it is live.', requires_reply: true },
    { id: 'm-2', from: 'jim-abc', act: 'inform', subject: 'Assets ready', body: '' }
  ], 'C:\\office\\hive\\agents\\kelly\\inbox').text;
  const mail = parseWake(wake);
  assert.deepEqual(mail, [
    { from: 'god', subject: 'Ship the landing page', body: 'Use the new copy.\nTell me when it is live.' },
    { from: 'jim-abc', subject: 'Assets ready', body: '' }
  ]);
  const c = classifyPrompt(wake);
  assert.equal(c.kind, 'mail');
  assert.equal(c.mail.length, 2);
});

test('the one-line wake of a raw-typed engine is read too', () => {
  const wake = buildInboxWake([{ id: 'm-1', from: 'god', act: 'request', subject: 'Hello there', body: 'One line body' }], null, { oneLine: true }).text;
  assert.deepEqual(parseWake(wake), [{ from: 'god', subject: 'Hello there', body: 'One line body' }]);
});

test("mail the person sent is the person's own message", () => {
  const wake = buildInboxWake([{ id: 'm-1', from: 'human', act: 'request', subject: 'Quick one', body: 'Can you rename the file?' }]).text;
  const c = classifyPrompt(wake);
  assert.equal(c.kind, 'person');
  assert.equal(c.text, 'Can you rename the file?');
});

test('what the engine or the app sent is not shown as typed by the person', () => {
  assert.deepEqual(
    classifyPrompt('<task-notification>\n<task-id>b1</task-id>\n<summary>Background shell\n completed</summary>\n</task-notification>'),
    { kind: 'auto', text: 'Background shell completed' }
  );
  assert.equal(classifyPrompt('<artifact-content-authored-by-others/>\nThe summarized conversation…').kind, 'auto');
  assert.deepEqual(classifyPrompt('[Request interrupted by user]'), { kind: 'auto', text: 'Request interrupted by user' });
  assert.equal(classifyPrompt('Is 3 < 5 and <b>bold</b> fine?').kind, 'person');
});

test('the clock reads the way the chat shows it', () => {
  assert.equal(formatElapsed(0), '0s');
  assert.equal(formatElapsed(45_900), '45s');
  assert.equal(formatElapsed(87_000), '1m 27s');
  assert.equal(formatElapsed(60_000), '1m 00s');
  assert.equal(formatElapsed(3_725_000), '1h 02m');
  assert.equal(formatElapsed(-5), '0s');
});

test('a step is named for what it did, whichever engine ran it', () => {
  const cat = (tool, text = `${tool}: x`) => stepCategory({ id: '1', kind: 'tool', at: null, text, tool });
  assert.equal(cat('Read'), 'read');
  assert.equal(cat('Edit'), 'edit');
  assert.equal(cat('Write'), 'write');
  assert.equal(cat('Bash'), 'command');
  assert.equal(cat('shell'), 'command');
  assert.equal(cat('Grep'), 'search');
  assert.equal(cat('WebSearch'), 'web');
  assert.equal(cat('web search'), 'web');
  assert.equal(cat('Task'), 'helper');
  assert.equal(cat('TodoWrite'), 'todo');
  assert.equal(cat('hive.send_message'), 'message');
  assert.equal(cat('mcp__figma__get_screenshot'), 'tool');
  assert.equal(stepCategory({ id: '1', kind: 'thinking', at: null, text: '' }), 'thought');
  assert.equal(stepCategory({ id: '1', kind: 'note', at: null, text: 'hm' }), 'note');
  // No tool name sent (an older page): the head of the line is the name.
  assert.equal(stepCategory({ id: '1', kind: 'tool', at: null, text: 'Read: a.md' }), 'read');
  assert.equal(stepDetail({ id: '1', kind: 'tool', at: null, text: 'Bash: npm run build: prod', tool: 'Bash' }), 'npm run build: prod');
  assert.equal(stepDetail({ id: '1', kind: 'tool', at: null, text: 'TodoWrite', tool: 'TodoWrite' }), '');
});

// ─── the feed the chat asks main for ────────────────────────────────────────

const claudeLine = JSON.stringify({
  type: 'assistant', timestamp: '2026-12-21T10:00:00.000Z',
  message: { content: [
    { type: 'thinking', thinking: 'The user wants a logo.', signature: 'x' },
    { type: 'redacted_thinking', data: 'zzz' },
    { type: 'text', text: 'On it.' },
    { type: 'tool_use', name: 'Write', input: { file_path: 'C:\\work\\out\\logo.png', content: '…' } },
    { type: 'tool_use', name: 'Bash', input: { command: 'ls', file_path: 'not-a-file-tool' } }
  ] }
});

test('the History tab still gets exactly what it always got', () => {
  const items = normalizeLine('claude', claudeLine, 40);
  assert.deepEqual(items.map((i) => i.kind), ['assistant', 'tool', 'tool']);
  assert.ok(items.every((i) => !('tool' in i) && !('path' in i)));
  const long = JSON.stringify({ type: 'assistant', message: { content: [{ type: 'text', text: 'a'.repeat(9000) }] } });
  const [cut] = normalizeLine('claude', long, 0);
  assert.equal(cut.truncated, true);
  assert.ok(cut.text.length < 4100);
});

test('the chat feed adds thinking, tool names, changed files and whole replies', () => {
  const items = normalizeLine('claude', claudeLine, 40, { chat: true });
  assert.deepEqual(items.map((i) => i.kind), ['thinking', 'thinking', 'assistant', 'tool', 'tool']);
  assert.equal(items[0].text, 'The user wants a logo.');
  assert.equal(items[1].text, '');
  assert.deepEqual(items.map((i) => i.id), ['40.0', '40.1', '40.2', '40.3', '40.4']);
  assert.equal(items[3].tool, 'Write');
  assert.equal(items[3].path, 'C:\\work\\out\\logo.png');
  assert.equal(items[4].tool, 'Bash');
  assert.equal(items[4].path, undefined);
  const long = JSON.stringify({ type: 'assistant', message: { content: [{ type: 'text', text: 'a'.repeat(9000) }] } });
  const [whole] = normalizeLine('claude', long, 0, { chat: true });
  assert.equal(whole.truncated, undefined);
  assert.equal(whole.text.length, 9000);
});

test('Codex reasoning and file changes reach the chat feed', () => {
  const reasoning = JSON.stringify({ type: 'event_msg', timestamp: '2026-12-21T10:00:00Z', payload: { type: 'item_completed', item: { type: 'Reasoning', summary_text: ['Plan the change.', 'Then test.'], raw_content: [] } } });
  assert.deepEqual(normalizeLine('codex', reasoning, 0), []);
  const [thought] = normalizeLine('codex', reasoning, 0, { chat: true });
  assert.equal(thought.kind, 'thinking');
  assert.equal(thought.text, 'Plan the change.\n\nThen test.');
  const change = JSON.stringify({ type: 'event_msg', payload: { type: 'item_completed', item: { type: 'FileChange', changes: { 'a/one.md': {}, 'a/two.md': {} } } } });
  assert.equal(normalizeLine('codex', change, 0).length, 1);
  const steps = normalizeLine('codex', change, 0, { chat: true });
  assert.deepEqual(steps.map((s) => s.path), ['a/one.md', 'a/two.md']);
  assert.ok(steps.every((s) => s.tool === 'edit'));
});

test("the app's own start-of-session briefing is not shown as typed by the person", () => {
  const c = classifyPrompt('You are "Tom Boss" (god), an autonomous agent in a collaborating office of AI agents.\nYour folder is C:\\office.');
  assert.deepEqual(c, { kind: 'auto', text: '', auto: 'briefing' });
  assert.equal(classifyPrompt('You are "great" (really), thanks!').kind, 'person');
});

test('code the engine ran for itself reads as the code, and a wait as a wait', () => {
  const step = (tool, text) => ({ id: '1', kind: 'tool', at: null, text, tool });
  const repl = step('node_repl.js', 'node_repl.js: {"code":"const fs=await import(\'node:fs/promises\');\\nconsole.log(\\"hi\\")","timeout":5}');
  assert.equal(stepCategory(repl), 'command');
  assert.equal(stepDetail(repl), 'const fs=await import(\'node:fs/promises\');\nconsole.log("hi")');
  // Cut short by the feed: the JSON no longer closes, the code is still read.
  assert.equal(stepDetail(step('node_repl.js', 'node_repl.js: {"code":"let a = 1;\\nlet b = \\"tw')), 'let a = 1;\nlet b = "tw');
  assert.equal(stepCategory(step('sleep', 'sleep: {"duration_ms":60000}')), 'wait');
  assert.equal(stepCategory(step('clock.sleep', 'clock.sleep')), 'wait');
  // Arguments with nothing to run are left as they came.
  assert.equal(stepDetail(step('wait', 'wait: {"cell_id":"4","yield_time_ms":1000}')), '{"cell_id":"4","yield_time_ms":1000}');
});

/* ---- found in review ------------------------------------------------------ */

test('a message the person typed that opens with a tag is still theirs', () => {
  const typed = '<div class="x"> will not centre, why?';
  assert.deepEqual(classifyPrompt(typed), { kind: 'person', text: typed });
  assert.equal(classifyPrompt('<Button onClick={go}> does nothing').kind, 'person');
  // The engines' own wrappers are not.
  for (const own of [
    '<system-reminder>\nremember the rules\n</system-reminder>',
    '<command-name>/compact</command-name>',
    '<local-command-stdout>done</local-command-stdout>',
    '<bash-input>ls</bash-input>',
    '<environment_context>\n  <cwd>/w</cwd>\n</environment_context>',
    '<user_instructions>be brief</user_instructions>'
  ]) assert.equal(classifyPrompt(own).kind, 'auto', own);
  const entries = buildTurns([item('user', typed, 1000), item('assistant', 'Add display: flex to the parent.', 2000)]);
  assert.equal(entries[0].prompt.kind, 'person');
  assert.equal(entries[0].prompt.text, typed);
});

test('a tool is a message by its name, not by letters inside another word', () => {
  const cat = (tool) => stepCategory({ id: '1', kind: 'tool', at: null, text: `${tool}: x`, tool });
  assert.equal(cat('mcp__archive__search'), 'tool');
  assert.equal(cat('mcp__archive__get'), 'tool');
  assert.equal(cat('hive.send_message'), 'message');
  assert.equal(cat('mcp__hive__inbox'), 'message');
  assert.equal(cat('hive'), 'message');
});

/* ---- found in the second review ------------------------------------------- */

test('a question that opens with a custom element is the person\'s; a wrapped block is the engine\'s', () => {
  for (const typed of [
    '<my-component> does not render, why?',
    '<ion-button> click does nothing',
    '<router-link to="/x"> does not navigate',
    '<my_tag> in xml'
  ]) assert.deepEqual(classifyPrompt(typed), { kind: 'person', text: typed }, typed);
  // A whole block (closed, or closing itself), whatever its name.
  assert.equal(classifyPrompt('<teammate-message from="a">hi</teammate-message>').kind, 'auto');
  assert.equal(classifyPrompt('<artifact-content-authored-by-others/>\nThe summarized conversation…').kind, 'auto');
  // A known wrapper whose end was cut off with the rest of a long text.
  assert.equal(classifyPrompt('<system-reminder>\nremember the rules, and then a great deal more').kind, 'auto');
  assert.equal(classifyPrompt('<local-command-stdout>line 1\nline 2').kind, 'auto');
});
