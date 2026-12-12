'use strict';

// The mid session expiry poll of CliLoginWatcher: a sign in that runs out hours
// into a session arms the sign in reading again, and its success resumes.
const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { CliLoginWatcher, readAuthExpired, readLoginAsk, WATCH_MS, EXPIRY_QUIET_MS } = loadTs('src/main/cliLoginWatcher.ts');
const { RESUME_INPUT, RELOGIN_COMMAND } = loadTs('src/shared/cliLogin.ts');

const CLAUDE_401 = 'API Error: 401 {"type":"error","error":{"type":"authentication_error","message":"OAuth token has expired. Please obtain a new token or refresh your existing token."}} · Please run /login\r\n';
const CODEX_401 = '■ unexpected status 401 Unauthorized: Your authentication token is expired. Please try signing in again.\r\n';
const GEMINI_401 = 'UNAUTHENTICATED (code 401): Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.\r\n';

/** A watcher on a fake clock, no timer; a pty already past its first window. */
function setup(provider) {
  let t = 1_000_000;
  const events = [];
  const w = new CliLoginWatcher((id, e) => events.push({ id, e }), () => t, 0);
  w.track('p1', provider);
  return { w, events, advance: (ms) => { t += ms; } };
}
function pastWindow(s) {
  s.advance(WATCH_MS + 1);
  s.w.observe('p1', 'working on it...\r\n');
}

test('readAuthExpired: an expiry backed by an ask or an API error, for any CLI', () => {
  assert.match(readAuthExpired(CLAUDE_401), /OAuth token has expired/);
  assert.match(readAuthExpired(CODEX_401), /token is expired/);
  assert.match(readAuthExpired('\x1b[31mError: Your session has expired.\x1b[0m\r\nPlease log in again.\r\n'), /session has expired/);
  assert.match(readAuthExpired('Your refresh token was already used. Please sign in again.\n'), /refresh token/);
});

test('readAuthExpired: no expiry in a self healing 401, prose, or old scrollback', () => {
  assert.equal(readAuthExpired(GEMINI_401), null);
  assert.equal(readAuthExpired('I fixed the bug where the session token expired too early.\n'), null);
  assert.equal(readAuthExpired('Please log in again to the dashboard.\n'), null);
  const old = CLAUDE_401 + Array.from({ length: 20 }, (_, i) => `line ${i}\n`).join('');
  assert.equal(readAuthExpired(old), null);
});

test('poll: Claude expiry after the first window says expired with its /login, once', () => {
  const s = setup('claude');
  pastWindow(s);
  assert.equal(s.w.watching('p1'), false);
  s.w.observe('p1', CLAUDE_401);
  s.w.poll();
  assert.equal(s.events.length, 0, 'not before the output is quiet');
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  assert.equal(s.events.length, 1);
  assert.equal(s.events[0].e.expired.relogin, RELOGIN_COMMAND.claude);
  assert.match(s.events[0].e.expired.line, /expired/);
  assert.equal(s.w.watching('p1'), true, 'the sign in reading is armed again');
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  assert.equal(s.events.length, 1, 'no repeat without new output');
});

test('poll: a CLI with no relogin command gets the expiry without one', () => {
  const s = setup('codex');
  pastWindow(s);
  s.w.observe('p1', CODEX_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  assert.equal(s.events.length, 1);
  assert.equal(s.events[0].e.expired.relogin, undefined);
});

test('poll: Gemini 401 and expiry words in ordinary work say nothing', () => {
  const s = setup('gemini');
  pastWindow(s);
  s.w.observe('p1', GEMINI_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  s.w.observe('p1', 'Refactored the check so an expired token is refreshed.\r\n');
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  assert.equal(s.events.length, 0);
});

test('poll: not during the first window, and not after a work hook', () => {
  const s = setup('claude');
  s.w.observe('p1', CLAUDE_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  assert.equal(s.events.length, 0, 'first window still reading');

  const t = setup('claude');
  pastWindow(t);
  t.w.observe('p1', CLAUDE_401);
  t.w.agentWorking('p1', 'PostToolUse');
  t.advance(EXPIRY_QUIET_MS);
  t.w.poll();
  assert.equal(t.events.length, 0, 'the agent went on working: no expiry');

  const u = setup('claude');
  pastWindow(u);
  u.w.observe('p1', CLAUDE_401);
  u.w.agentWorking('p1', 'Stop');
  u.advance(EXPIRY_QUIET_MS);
  u.w.poll();
  assert.equal(u.events.length, 1, 'a turn that ended on the error still reads as expired');
});

test('after an expiry: the CLI sign in prompt opens the modal and its success resumes', () => {
  const s = setup('claude');
  pastWindow(s);
  s.w.observe('p1', CLAUDE_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  // The queue types /login: a submitted line and its prompt hook are no proof the sign in is done.
  s.w.pastLogin('p1');
  s.w.agentWorking('p1', 'UserPromptSubmit');
  s.w.agentWorking('p1', 'Stop');
  assert.equal(s.w.watching('p1'), true);
  s.w.observe('p1', 'Browser didn\'t open? Use the url below to sign in:\r\nhttps://claude.ai/oauth/authorize?code=true\r\nPaste code here if prompted > ');
  s.w.observe('p1', '\r\n');
  const prompt = s.events.find((x) => 'prompt' in x.e);
  assert.ok(prompt, 'the modal is offered again');
  assert.equal(prompt.e.prompt.kind, 'paste-code');
  s.w.observe('p1', 'Login successful. Press Enter to continue\r\n');
  const done = s.events.find((x) => 'done' in x.e);
  assert.equal(done.e.done.outcome, 'success');
  assert.equal(done.e.done.resume, true);
  assert.equal(RESUME_INPUT, 'continue');
});

test('after an expiry: a sign in done in the terminal itself still resumes; a later success does not', () => {
  const s = setup('claude');
  pastWindow(s);
  s.w.observe('p1', CLAUDE_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  s.w.lineSubmitted('p1'); // /login typed at the CLI's own prompt
  s.w.observe('p1', 'Logged in as someone@example.com\r\n');
  const done = s.events.filter((x) => 'done' in x.e);
  assert.equal(done.length, 1);
  assert.equal(done[0].e.done.resume, true);
  s.w.observe('p1', 'Login successful\r\n');
  assert.equal(s.events.filter((x) => 'done' in x.e).length, 1);
});

test('after an expiry: a real work hook ends the resume', () => {
  const s = setup('claude');
  pastWindow(s);
  s.w.observe('p1', CLAUDE_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  s.w.agentWorking('p1', 'PreToolUse');
  s.w.observe('p1', 'logged in\r\n');
  const done = s.events.filter((x) => 'done' in x.e);
  assert.equal(done.length, 1, 'told once, so a queued /login is taken back');
  assert.deepEqual(done[0].e.done, { outcome: 'failure', line: '' });
});

test('after an expiry: the re-armed reading is bounded like the first', () => {
  const s = setup('claude');
  pastWindow(s);
  s.w.observe('p1', CLAUDE_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  s.advance(WATCH_MS + 1);
  s.w.observe('p1', 'idle\r\n');
  s.w.observe('p1', 'Login successful\r\n');
  assert.equal(s.events.filter((x) => 'done' in x.e).length, 0);
});

/** A claude pty whose expiry the poll has just read. */
function expired() {
  const s = setup('claude');
  pastWindow(s);
  s.w.observe('p1', CLAUDE_401);
  s.advance(EXPIRY_QUIET_MS);
  s.w.poll();
  return s;
}

test('readAuthExpired: an agent talking about 401s and expiry is no expiry', () => {
  for (const reply of [
    '⏺ Done. The middleware now returns 401 Unauthorized when the session has expired,\n',
    'The API error path now tells the user their token has expired. Please log in again.\n',
    '  - returns `401 Unauthorized` if the token is expired\n'
  ]) assert.equal(readAuthExpired(reply), null, reply);
});

test('readAuthExpired: the CLI error behind its glyph, or wrapped onto more rows', () => {
  assert.match(readAuthExpired('  ⎿  ' + CLAUDE_401), /OAuth token has expired/);
  assert.ok(readAuthExpired('⏺ API Error: 401 {"type":"error","error":{"type":"authentication_error","message":"OAuth token has\r\nexpired. Please obtain a new token."}} · Please\r\nrun /login\r\n'));
});

test('after an expiry: a banner redraw is no sign in, before or after /login', () => {
  const s = expired();
  s.w.observe('p1', '│ ✻ Welcome back Sam! │\r\n');
  s.w.observe('p1', 'Logged in as someone@example.com\r\n'); // nothing was typed yet
  s.w.lineSubmitted('p1');
  s.w.observe('p1', '│ ✻ Welcome back Sam! │\r\n');
  assert.equal(s.events.filter((x) => 'done' in x.e).length, 0);
  s.w.observe('p1', 'Login successful\r\n');
  assert.equal(s.events.filter((x) => 'done' in x.e)[0].e.done.resume, true);
});

test('lineSubmitted: outside an expiry it ends the first reading', () => {
  const s = setup('claude');
  s.w.lineSubmitted('p1');
  assert.equal(s.w.watching('p1'), false);
});

test('dismiss during a resume drops the resume', () => {
  const s = expired();
  s.w.dismiss('p1');
  assert.equal(s.w.ptys.get('p1').resume, false);
});

test('timer: started by track, cleared when the last pty is forgotten', () => {
  const w = new CliLoginWatcher(() => {}, Date.now, 60_000);
  w.track('a', 'claude');
  w.track('b', 'codex');
  assert.ok(w.timer, 'a poll timer runs');
  w.forget('a');
  assert.ok(w.timer, 'still one pty');
  w.forget('b');
  assert.equal(w.timer, null);
  const quiet = new CliLoginWatcher(() => {}, Date.now, 0);
  quiet.track('a', 'claude');
  assert.equal(quiet.timer, null);
});

test('the API error guard still holds: a help page in a 401 is no sign in', () => {
  assert.equal(readLoginAsk('gemini', GEMINI_401), null);
  assert.equal(readLoginAsk('claude', CLAUDE_401), null);
});
