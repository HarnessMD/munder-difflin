'use strict';

/**
 * `.` and `..` name the current and parent folder: joined onto a fallback
 * folder they point at that folder, so they must never resolve or count as an
 * installed command. Other names, dotted ones included, are judged as before.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { isSafeCommandName, resolveCommand, resolveCommands, windowsFallbackCandidates } = loadTs('src/main/shellEnv.ts');
const { PtyManager } = loadTs('src/main/pty.ts');

const DIRECTORY_REFERENCES = ['.', '..'];
// node is on every machine that runs this suite.
const PLAIN_COMMAND_NAME = path.basename(process.execPath, path.extname(process.execPath));
const DOTTED_COMMAND_NAMES = ['...', '.node', 'node.', 'node..cli', 'g++'];
// Windows drops trailing dots from a path name, but Node's fs passes absolute
// paths as `\\?\` paths, so these must not land on a fallback folder.
const ALL_DOTS_COMMAND_NAMES = ['...', '....'];
const WINDOWS_SYSTEM_FOLDER = path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32');
const RESOLVE_COMMANDS_TIMEOUT_MS = 30_000; // a cold login shell on macOS or Linux can be slow

/** The environment variable each platform's fallback folder hangs off, and that folder under it. */
const FALLBACK_HOME_ENV = process.platform === 'win32' ? 'APPDATA' : 'HOME';
const fallbackFolder = (homeDir) => (process.platform === 'win32'
  ? path.join(homeDir, 'npm')
  : path.join(homeDir, '.local', 'bin'));

/** Run `runTest` with FALLBACK_HOME_ENV pointing at a fresh temp folder whose
 *  fallback folder exists, so `<fallback>/..` exists too. Restores the
 *  environment and removes the folder once `runTest` settles. */
async function withFallbackFolder(runTest) {
  const homeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-command-name-'));
  const savedHome = process.env[FALLBACK_HOME_ENV];
  try {
    fs.mkdirSync(fallbackFolder(homeDir), { recursive: true });
    process.env[FALLBACK_HOME_ENV] = homeDir;
    await runTest(homeDir);
  } finally {
    if (savedHome === undefined) delete process.env[FALLBACK_HOME_ENV]; else process.env[FALLBACK_HOME_ENV] = savedHome;
    fs.rmSync(homeDir, { recursive: true, force: true });
  }
}

/** Point every Windows lookup root, PATH and the working folder (which `where`
 *  searches first) at a fresh temp folder, with each fallback folder for
 *  `commands` created, so nothing installed on this machine decides the result.
 *  Restores all of it once `runTest` settles. */
async function withIsolatedWindowsLookup(commands, runTest) {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-command-lookup-'));
  const profileDir = path.join(rootDir, 'Profile');
  const lookupEnv = {
    APPDATA: path.join(rootDir, 'Roaming'),
    LOCALAPPDATA: path.join(rootDir, 'Local'),
    USERPROFILE: profileDir,
    HOME: profileDir,
    PATH: WINDOWS_SYSTEM_FOLDER // keeps `where` itself reachable
  };
  const savedEnv = Object.fromEntries(Object.keys(lookupEnv).map((name) => [name, process.env[name]]));
  const savedWorkingDir = process.cwd();
  try {
    for (const candidate of commands.flatMap((command) => windowsFallbackCandidates(command, lookupEnv))) {
      fs.mkdirSync(path.dirname(candidate), { recursive: true });
    }
    Object.assign(process.env, lookupEnv);
    process.chdir(rootDir);
    await runTest();
  } finally {
    process.chdir(savedWorkingDir);
    for (const [name, value] of Object.entries(savedEnv)) {
      if (value === undefined) delete process.env[name]; else process.env[name] = value;
    }
    fs.rmSync(rootDir, { recursive: true, force: true });
  }
}

test('isSafeCommandName refuses `.` and `..`, and still accepts other dotted names', () => {
  for (const command of DIRECTORY_REFERENCES) {
    assert.equal(isSafeCommandName(command), false, `${JSON.stringify(command)} must be refused`);
  }
  for (const command of DOTTED_COMMAND_NAMES) {
    assert.equal(isSafeCommandName(command), true, `${JSON.stringify(command)} is a command name`);
  }
});

test('resolveCommand hands `.` and `..` back unresolved instead of a folder', async () => {
  await withFallbackFolder(() => {
    for (const command of DIRECTORY_REFERENCES) {
      assert.equal(resolveCommand(command), command, `${JSON.stringify(command)} must come back unresolved`);
    }
  });
});

test('resolveCommands answers nothing for `.` and `..`', { timeout: RESOLVE_COMMANDS_TIMEOUT_MS }, async () => {
  await withFallbackFolder(async () => {
    const resolved = await resolveCommands(DIRECTORY_REFERENCES);
    assert.deepEqual([...resolved.keys()], [], 'no folder may be reported as a command');
  });
});

test('the PTY manager does not count `.` or `..` as an installed command', async () => {
  await withFallbackFolder(() => {
    const ptyManager = new PtyManager();
    for (const command of DIRECTORY_REFERENCES) {
      assert.equal(ptyManager.isCommandAvailable(command), false, `${JSON.stringify(command)} must count as missing`);
      assert.equal(ptyManager.commandPath(command), null, `${JSON.stringify(command)} must have no path`);
    }
  });
});

test('Windows does not resolve three or more dots to a fallback folder', {
  skip: process.platform !== 'win32',
  timeout: RESOLVE_COMMANDS_TIMEOUT_MS
}, async () => {
  await withIsolatedWindowsLookup(ALL_DOTS_COMMAND_NAMES, async () => {
    const ptyManager = new PtyManager();
    const resolved = await resolveCommands(ALL_DOTS_COMMAND_NAMES);
    for (const command of ALL_DOTS_COMMAND_NAMES) {
      assert.equal(resolveCommand(command), command, `${JSON.stringify(command)} must come back unresolved`);
      assert.equal(resolved.get(command), null, `${JSON.stringify(command)} must have no resolved path`);
      assert.equal(ptyManager.isCommandAvailable(command), false, `${JSON.stringify(command)} must count as missing`);
    }
  });
});

test('control: isSafeCommandName still judges other names as before', () => {
  for (const command of [PLAIN_COMMAND_NAME, 'cursor-agent', 'node.js', 'agent_cli+dev']) {
    assert.equal(isSafeCommandName(command), true, `${command} is a command name`);
  }
  for (const command of ['', ' ', 'node cli', 'node;cli', 'node\ncli', '/usr/bin/node', 'cl\u0430ude']) {
    assert.equal(isSafeCommandName(command), false, `${JSON.stringify(command)} is not a command name`);
  }
});
