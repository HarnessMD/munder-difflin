'use strict';

// A non-default CLAUDE_CONFIG_DIR has to be honoured everywhere the app reads or
// writes Claude's own files, not only where the CLI is spawned. Every case runs
// under a throwaway HOME and config dir; nothing here touches the real ~/.claude.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-cfgdir-'));
process.env.HOME = home;
process.env.USERPROFILE = home;
delete process.env.CLAUDE_CONFIG_DIR;
assert.equal(os.homedir(), home, 'home redirect failed; refusing to run against the real home');

const electron = require.resolve('electron');
require.cache[electron] = {
  id: electron,
  filename: electron,
  loaded: true,
  exports: { app: { getPath: () => path.join(home, 'user-data') } }
};

const { claudeConfigDir, claudeJsonPath } = loadTs('src/shared/claudeConfigDir.ts');
const { ensureClaudePermissionsAccepted } = loadTs('src/main/config.ts');
const { projectDir, seedSessionTranscript, resolveSessionCwd, readAgentUsage } = loadTs('src/main/transcript.ts');
const { HistoryService } = loadTs('src/main/historyService.ts');

// A dir with a space in it: paths with spaces are real (CONTRIBUTING).
const cfg = path.join(home, 'my accounts', 'work');
const cwd = path.join(home, 'workspace', 'project');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

test('the config dir is ~/.claude unless CLAUDE_CONFIG_DIR is set', () => {
  assert.equal(claudeConfigDir({}, home), path.join(home, '.claude'));
  assert.equal(claudeConfigDir({ CLAUDE_CONFIG_DIR: cfg }, home), cfg);
});

test('an empty CLAUDE_CONFIG_DIR is the default; any other value is used exactly as the CLI uses it', () => {
  assert.equal(claudeConfigDir({ CLAUDE_CONFIG_DIR: '' }, home), path.join(home, '.claude'));
  // The CLI does not trim: it makes a directory with the spaces in its name. The
  // app has to write where the CLI reads, so it does not trim either.
  assert.equal(claudeConfigDir({ CLAUDE_CONFIG_DIR: `  ${cfg}  ` }, home), `  ${cfg}  `);
});

test('.claude.json is in HOME by default and inside the config dir when one is set', () => {
  assert.equal(claudeJsonPath({}, home), path.join(home, '.claude.json'));
  assert.equal(claudeJsonPath({ CLAUDE_CONFIG_DIR: cfg }, home), path.join(cfg, '.claude.json'));
});

test('permission pre-accept writes into the config dir and leaves HOME alone', () => {
  ensureClaudePermissionsAccepted(cwd, { CLAUDE_CONFIG_DIR: cfg });
  const settings = read(path.join(cfg, 'settings.json'));
  assert.equal(settings.skipDangerousModePermissionPrompt, true);
  assert.equal(settings.skipAutoPermissionPrompt, true);
  assert.equal(read(path.join(cfg, '.claude.json')).projects[cwd].hasTrustDialogAccepted, true);
  assert.equal(fs.existsSync(path.join(home, '.claude')), false, 'wrote under ~/.claude');
  assert.equal(fs.existsSync(path.join(home, '.claude.json')), false, 'wrote ~/.claude.json');
});

test('permission pre-accept still writes to HOME when no config dir is set', () => {
  fs.rmSync(path.join(home, 'my accounts'), { recursive: true, force: true });
  ensureClaudePermissionsAccepted(cwd, {});
  assert.equal(read(path.join(home, '.claude', 'settings.json')).skipDangerousModePermissionPrompt, true);
  assert.equal(read(path.join(home, '.claude.json')).projects[cwd].hasTrustDialogAccepted, true);
  fs.rmSync(path.join(home, '.claude'), { recursive: true, force: true });
  fs.rmSync(path.join(home, '.claude.json'), { force: true });
});

test('transcripts are found, seeded and resolved under the config dir', () => {
  const sid = 'aaaaaaaa-0000-4000-8000-000000000001';
  const env = { CLAUDE_CONFIG_DIR: cfg };
  const other = path.join(cfg, 'projects', '-elsewhere');
  fs.mkdirSync(other, { recursive: true });
  fs.writeFileSync(path.join(other, `${sid}.jsonl`), JSON.stringify({ cwd: '/elsewhere' }) + '\n');

  assert.ok(projectDir(cwd, env).startsWith(path.join(cfg, 'projects')), 'projectDir ignored the config dir');
  assert.equal(seedSessionTranscript(cwd, sid, env), true, 'resume could not find a transcript in the config dir');
  assert.ok(fs.existsSync(path.join(projectDir(cwd, env), `${sid}.jsonl`)));
  assert.equal(resolveSessionCwd(sid, env), '/elsewhere');
  assert.equal(fs.existsSync(path.join(home, '.claude')), false, 'wrote under ~/.claude');
});

test('the app\'s own CLAUDE_CONFIG_DIR is honoured when no env is passed', () => {
  const sid = 'cccccccc-0000-4000-8000-000000000003';
  const dir = path.join(home, 'app env', 'cfg');
  const proj = path.join(dir, 'projects', '-somewhere');
  fs.mkdirSync(proj, { recursive: true });
  fs.writeFileSync(path.join(proj, `${sid}.jsonl`), JSON.stringify({ cwd: '/somewhere' }) + '\n');
  process.env.CLAUDE_CONFIG_DIR = dir;
  try {
    assert.equal(seedSessionTranscript(cwd, sid), true);
    assert.equal(resolveSessionCwd(sid), '/somewhere');
    ensureClaudePermissionsAccepted(cwd);
    assert.equal(read(path.join(dir, '.claude.json')).projects[cwd].hasTrustDialogAccepted, true);
  } finally {
    delete process.env.CLAUDE_CONFIG_DIR;
  }
  assert.equal(fs.existsSync(path.join(home, '.claude.json')), false);
});

test('usage is read from the config dir (it reads zero, silently, when it looks in the wrong place)', () => {
  const dir = path.join(home, 'usage cfg');
  // Written where the CLI writes it, by hand: asking projectDir() would let a
  // resolver that ignores the config dir agree with itself and pass.
  const proj = path.join(dir, 'projects', cwd.replace(/[^A-Za-z0-9]/g, '-'));
  fs.mkdirSync(proj, { recursive: true });
  const line = { type: 'assistant', message: { model: 'claude-sonnet-5', usage: { input_tokens: 10, output_tokens: 5 } } };
  fs.writeFileSync(path.join(proj, 'dddddddd-0000-4000-8000-000000000004.jsonl'), JSON.stringify(line) + '\n');
  process.env.CLAUDE_CONFIG_DIR = dir;
  try {
    const u = readAgentUsage(cwd);
    assert.ok(u && u.inputTokens + u.outputTokens > 0, 'readAgentUsage found no tokens in the config dir');
  } finally {
    delete process.env.CLAUDE_CONFIG_DIR;
  }
});

test('a relative or unexpanded ~ config dir writes nothing into the app\'s own cwd', () => {
  const sid = 'eeeeeeee-0000-4000-8000-000000000005';
  const before = process.cwd();
  for (const value of ['~/.claude-work', 'relative/cfg']) {
    const appCwd = fs.mkdtempSync(path.join(home, 'app-cwd-'));
    process.chdir(appCwd);
    try {
      const env = { CLAUDE_CONFIG_DIR: value };
      ensureClaudePermissionsAccepted(cwd, env);
      assert.deepEqual(fs.readdirSync(appCwd), [], `pre-accept wrote into the app cwd for ${value}`);
      // Even with a session to copy, nothing is seeded into that tree.
      const other = path.join(appCwd, value, 'projects', '-elsewhere');
      fs.mkdirSync(other, { recursive: true });
      fs.writeFileSync(path.join(other, `${sid}.jsonl`), JSON.stringify({ cwd: '/elsewhere' }) + '\n');
      assert.equal(seedSessionTranscript(cwd, sid, env), false);
      assert.deepEqual(fs.readdirSync(path.join(appCwd, value, 'projects')), ['-elsewhere']);
    } finally {
      process.chdir(before);
    }
  }
  assert.equal(fs.existsSync(path.join(home, '.claude')), false, 'wrote under ~/.claude');
  assert.equal(fs.existsSync(path.join(home, '.claude.json')), false, 'wrote ~/.claude.json');
});

// Windows drops a trailing space from a folder name, so there is no such folder there.
test('history finds a transcript when the config dir ends in a space', { skip: process.platform === 'win32' }, () => {
  const sid = 'ffffffff-0000-4000-8000-000000000006';
  const dir = path.join(home, 'spaced cfg ');
  const proj = path.join(dir, 'projects', cwd.replace(/[^A-Za-z0-9]/g, '-'));
  fs.mkdirSync(proj, { recursive: true });
  const file = path.join(proj, `${sid}.jsonl`);
  fs.writeFileSync(file, JSON.stringify({ cwd }) + '\n');
  process.env.CLAUDE_CONFIG_DIR = dir;
  try {
    const history = new HistoryService({
      agent: () => ({ provider: 'claude', sessionId: sid, cwd }),
      transcriptPath: () => undefined,
      codexHomeFor: () => null
    });
    assert.deepEqual(history.resolve('a1'), { provider: 'claude', file: fs.realpathSync(file) });
  } finally {
    delete process.env.CLAUDE_CONFIG_DIR;
  }
});

test.after(() => fs.rmSync(home, { recursive: true, force: true }));
