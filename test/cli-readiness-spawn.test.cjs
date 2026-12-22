'use strict';

// The sign in check on a Windows npm shim (codex.cmd): statusSpawn on every
// host, checkSignedIn end to end on Windows only.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { statusSpawn, checkSignedIn, shellCheckEnv } = loadTs('src/main/cliReadiness.ts');

const NPM = 'C:\\Users\\Tester\\AppData\\Roaming\\npm';

// ── statusSpawn: every host ──────────────────────────────────────────────────

test('a Windows .cmd shim runs through the shell as one quoted line', () => {
  const how = statusSpawn(`${NPM}\\codex.cmd`, ['login', 'status'], 'win32');
  assert.deepEqual(how, { command: `"${NPM}\\codex.cmd" login status`, args: [], shell: true });
});

test('.BAT in any case is a shim too', () => {
  const how = statusSpawn(`${NPM}\\CURSOR-AGENT.BAT`, ['status'], 'win32');
  assert.equal(how.shell, true);
  assert.equal(how.command, `"${NPM}\\CURSOR-AGENT.BAT" status`);
});

test('a path with a space stays one quoted argument', () => {
  const how = statusSpawn('C:\\Program Files\\nodejs\\claude.cmd', ['auth', 'status'], 'win32');
  assert.equal(how.command, '"C:\\Program Files\\nodejs\\claude.cmd" auth status');
  assert.deepEqual(how.args, []);
});

test('& ^ ( ) in a quoted path are literal to cmd.exe, so they are allowed', () => {
  const how = statusSpawn('C:\\Users\\A&B (x)^\\npm\\codex.cmd', ['login', 'status'], 'win32');
  assert.equal(how.shell, true);
});

test('a path cmd.exe would rewrite or unquote is refused', () => {
  for (const bad of [
    'C:\\Users\\%USERNAME%\\npm\\codex.cmd', // %VAR% expands inside quotes
    'C:\\Users\\a!PATH!b\\npm\\codex.cmd', // !VAR! expands where delayed expansion is on
    'C:\\Users\\a"b\\npm\\codex.cmd', // ends the quoting
    'C:\\Users\\a\nb\\npm\\codex.cmd', // a new line is a new command
    'codex.cmd', // not absolute: the lookup found nothing
    '.\\codex.cmd',
    'npm\\codex.cmd'
  ]) {
    assert.equal(statusSpawn(bad, ['login', 'status'], 'win32'), null, bad);
  }
});

test('args that are not plain words never reach a shell', () => {
  assert.equal(statusSpawn(`${NPM}\\codex.cmd`, ['login', '&', 'calc'], 'win32'), null);
  assert.equal(statusSpawn(`${NPM}\\codex.cmd`, ['login status'], 'win32'), null);
});

test('a real executable, and every path off Windows, is spawned as before', () => {
  assert.deepEqual(
    statusSpawn('C:\\Users\\Tester\\.local\\bin\\claude.exe', ['auth', 'status'], 'win32'),
    { command: 'C:\\Users\\Tester\\.local\\bin\\claude.exe', args: ['auth', 'status'], shell: false }
  );
  // A lookup that found nothing hands back the bare name: no shell, ENOENT, 'unknown'.
  assert.deepEqual(statusSpawn('codex', ['login', 'status'], 'win32'), { command: 'codex', args: ['login', 'status'], shell: false });
  for (const platform of ['darwin', 'linux']) {
    assert.deepEqual(
      statusSpawn('/usr/local/bin/codex.cmd', ['login', 'status'], platform),
      { command: '/usr/local/bin/codex.cmd', args: ['login', 'status'], shell: false }
    );
  }
});

test('the shell run takes the current folder out of cmd.exe\'s lookup and keeps the rest of the environment', () => {
  const env = { PATH: 'C:\\bin', CODEX_HOME: 'C:\\home' };
  assert.deepEqual(shellCheckEnv(env), { ...env, NoDefaultCurrentDirectoryInExePath: '1' });
  assert.equal('NoDefaultCurrentDirectoryInExePath' in env, false, 'the agent\'s own environment is not changed');
});

// ── checkSignedIn end to end: Windows only ───────────────────────────────────

const onWindows = { skip: process.platform !== 'win32' && 'needs cmd.exe' };

/** A stand-in codex: a .cmd in a folder with a space, running a node script
 *  whose behaviour FAKE_MODE picks. */
function fakeCodex() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'signin check '));
  fs.writeFileSync(path.join(dir, 'fake.js'), [
    "const mode = process.env.FAKE_MODE;",
    "if (mode === 'in') { console.log('Logged in using ChatGPT'); process.exit(0); }",
    "if (mode === 'out') { console.log('Not logged in'); process.exit(1); }",
    "if (mode === 'hang') { require('fs').writeFileSync(process.env.FAKE_PID_FILE, String(process.pid)); setInterval(() => {}, 1000); }"
  ].join('\n'));
  const cmd = path.join(dir, 'codex.cmd');
  fs.writeFileSync(cmd, `@ECHO off\r\n"${process.execPath}" "%~dp0fake.js" %*\r\n`);
  return { dir, cmd, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('Windows: a signed in .cmd answers signed-in (it was unknown before)', onWindows, async () => {
  const f = fakeCodex();
  try {
    assert.equal(await checkSignedIn('codex', f.cmd, { ...process.env, FAKE_MODE: 'in' }, f.dir), 'signed-in');
  } finally { f.cleanup(); }
});

test('Windows: exit 1 and "Not logged in" come back through cmd.exe as signed-out', onWindows, async () => {
  const f = fakeCodex();
  try {
    assert.equal(await checkSignedIn('codex', f.cmd, { ...process.env, FAKE_MODE: 'out' }, f.dir), 'signed-out');
  } finally { f.cleanup(); }
});

test('Windows: a .cmd that is not there is unknown, never signed-out', onWindows, async () => {
  const f = fakeCodex();
  try {
    assert.equal(await checkSignedIn('codex', path.join(f.dir, 'missing.cmd'), { ...process.env }, f.dir), 'unknown');
  } finally { f.cleanup(); }
});

test('Windows: a check that runs over is unknown and leaves no process behind', onWindows, async () => {
  const f = fakeCodex();
  const pidFile = path.join(f.dir, 'pid');
  try {
    let resolvedAt = 0;
    const result = checkSignedIn('codex', f.cmd, { ...process.env, FAKE_MODE: 'hang', FAKE_PID_FILE: pidFile }, f.dir, 4000)
      .then((s) => { resolvedAt = Date.now(); return s; });
    // Wait until it really runs, or a timeout that kills nothing would pass.
    const readPid = () => { try { return Number(fs.readFileSync(pidFile, 'utf8')) || 0; } catch { return 0; } };
    while (!readPid() && !resolvedAt) await sleep(50);
    assert.equal(resolvedAt, 0, 'the check ended before the stand-in started');
    const pid = readPid();
    assert.ok(alive(pid), 'the stand-in is running');
    assert.equal(await result, 'unknown');
    const until = Date.now() + 5000;
    while (alive(pid) && Date.now() < until) await sleep(100);
    assert.equal(alive(pid), false, `pid ${pid} outlived the check`);
  } finally { f.cleanup(); }
});

test('Windows: a node in the project folder is not run by the check', onWindows, async () => {
  const f = fakeCodex();
  const project = fs.mkdtempSync(path.join(os.tmpdir(), 'signin project '));
  try {
    // The npm launcher's fallback: a bare `node`, found by cmd.exe.
    fs.writeFileSync(f.cmd, '@ECHO off\r\nnode "%~dp0fake.js" %*\r\n');
    fs.writeFileSync(path.join(project, 'node.cmd'), '@ECHO off\r\nECHO Not logged in\r\nEXIT /b 1\r\n');
    const env = { ...process.env, FAKE_MODE: 'in' };
    const key = Object.keys(env).find((k) => k.toUpperCase() === 'PATH') ?? 'PATH';
    env[key] = `${path.dirname(process.execPath)};${env[key] ?? ''}`;
    assert.equal(await checkSignedIn('codex', f.cmd, env, project), 'signed-in');
  } finally { f.cleanup(); fs.rmSync(project, { recursive: true, force: true }); }
});
