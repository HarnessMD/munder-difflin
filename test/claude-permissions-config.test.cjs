'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

// ensureClaudePermissionsAccepted() writes below os.homedir(). Redirect both
// home variables before loading config.ts so this test can never touch the
// user's real Claude configuration.
const realHome = process.env.HOME;
const realUserProfile = process.env.USERPROFILE;
const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-claude-config-'));
process.env.HOME = home;
process.env.USERPROFILE = home;
assert.equal(os.homedir(), home, 'home redirect failed; refusing to run against the real home');
// A repository above the test home (a CI workspace holding TMPDIR) must not count: Git's own stop list keeps
// every .git lookup inside the test home (public #1004 review, point 4).
const realCeilings = process.env.GIT_CEILING_DIRECTORIES;
process.env.GIT_CEILING_DIRECTORIES = path.dirname(home);

const userData = path.join(home, 'user-data');
const electron = require.resolve('electron');
require.cache[electron] = {
  id: electron,
  filename: electron,
  loaded: true,
  exports: { app: { getPath: () => userData } }
};

const { ensureClaudePermissionsAccepted, claudeProjectFolder } = loadTs('src/main/config.ts');
const settingsDir = path.join(home, '.claude');
const settingsPath = path.join(settingsDir, 'settings.json');
const projectConfigPath = path.join(home, '.claude.json');
const cwd = path.join(home, 'workspace', 'project');

// Claude Code reads projects[] under a path normalised to forward slashes, so
// the trust flag is written under every spelling it might look up. On Windows
// that is two keys; on macOS and Linux the two are the same string and this
// collapses to the single key these tests have always asserted.
const cwdKeys = Array.from(new Set([cwd.replace(/\\/g, '/'), cwd]));
// No CLAUDE.md imports anything here, so no imports answer is written: Claude Code would not ask.
const trustedCwd = (entry = { hasTrustDialogAccepted: true }) =>
  Object.fromEntries(cwdKeys.map((k) => [k, k === cwd ? entry : { hasTrustDialogAccepted: true }]));

function writeSettings(contents) {
  fs.mkdirSync(settingsDir, { recursive: true });
  fs.writeFileSync(settingsPath, contents, 'utf8');
}

function resetConfigs() {
  fs.rmSync(settingsDir, { recursive: true, force: true });
  fs.rmSync(projectConfigPath, { force: true });
}

test.beforeEach(resetConfigs);
test.after(() => {
  if (realHome === undefined) delete process.env.HOME;
  else process.env.HOME = realHome;
  if (realUserProfile === undefined) delete process.env.USERPROFILE;
  else process.env.USERPROFILE = realUserProfile;
  if (realCeilings === undefined) delete process.env.GIT_CEILING_DIRECTORIES;
  else process.env.GIT_CEILING_DIRECTORIES = realCeilings;
  fs.rmSync(home, { recursive: true, force: true });
});

test('preserves malformed Claude config files byte-for-byte', () => {
  const malformedSettings = '{\n  "env": {\n    "CUSTOM_VALUE": "preserve-me"\n  },\n';
  const malformedProjectConfig = '{\n  "projects": {\n';
  const warnings = [];
  const originalWarn = console.warn;
  writeSettings(malformedSettings);
  fs.writeFileSync(projectConfigPath, malformedProjectConfig, 'utf8');

  console.warn = (...args) => {
    warnings.push(args.map(String).join(' '));
  };
  try {
    ensureClaudePermissionsAccepted(cwd);
  } finally {
    console.warn = originalWarn;
  }

  assert.equal(fs.readFileSync(settingsPath, 'utf8'), malformedSettings);
  assert.equal(fs.readFileSync(projectConfigPath, 'utf8'), malformedProjectConfig);
  assert.ok(warnings.some((line) => line.includes(settingsPath)));
  assert.ok(warnings.some((line) => line.includes(projectConfigPath)));
});

test('merges required fields into valid configs without losing unrelated data', () => {
  writeSettings(JSON.stringify({
    env: { CUSTOM_VALUE: 'preserve-me' },
    hooks: { example: true }
  }, null, 2));
  fs.writeFileSync(projectConfigPath, JSON.stringify({
    numStartups: 7,
    projects: {
      [cwd]: { allowedTools: ['Read'], custom: 'keep' },
      '/another/project': { hasTrustDialogAccepted: false }
    }
  }, null, 2));

  ensureClaudePermissionsAccepted(cwd);

  assert.deepEqual(JSON.parse(fs.readFileSync(settingsPath, 'utf8')), {
    env: { CUSTOM_VALUE: 'preserve-me' },
    hooks: { example: true },
    skipDangerousModePermissionPrompt: true,
    skipAutoPermissionPrompt: true
  });
  assert.deepEqual(JSON.parse(fs.readFileSync(projectConfigPath, 'utf8')), {
    numStartups: 7,
    projects: {
      ...trustedCwd({
        allowedTools: ['Read'],
        custom: 'keep',
        hasTrustDialogAccepted: true
      }),
      '/another/project': { hasTrustDialogAccepted: false }
    }
  });
});

test('creates minimal config files when they are missing', () => {
  ensureClaudePermissionsAccepted(cwd);

  assert.deepEqual(JSON.parse(fs.readFileSync(settingsPath, 'utf8')), {
    skipDangerousModePermissionPrompt: true,
    skipAutoPermissionPrompt: true
  });
  assert.deepEqual(JSON.parse(fs.readFileSync(projectConfigPath, 'utf8')), {
    projects: trustedCwd()
  });
});

test('a malformed settings file does not prevent safe project trust updates', () => {
  const malformedSettings = '{ "preserve": true,';
  writeSettings(malformedSettings);
  fs.writeFileSync(projectConfigPath, JSON.stringify({ custom: 'keep' }), 'utf8');

  ensureClaudePermissionsAccepted(cwd);

  assert.equal(fs.readFileSync(settingsPath, 'utf8'), malformedSettings);
  assert.deepEqual(JSON.parse(fs.readFileSync(projectConfigPath, 'utf8')), {
    custom: 'keep',
    projects: trustedCwd()
  });
});

test('does not rewrite configs that already contain every required field', () => {
  const settings = '{"skipDangerousModePermissionPrompt":true,"skipAutoPermissionPrompt":true}\n';
  const projectConfig = JSON.stringify({ projects: trustedCwd() }) + '\n';
  writeSettings(settings);
  fs.writeFileSync(projectConfigPath, projectConfig, 'utf8');

  ensureClaudePermissionsAccepted(cwd);
  ensureClaudePermissionsAccepted(cwd);

  assert.equal(fs.readFileSync(settingsPath, 'utf8'), settings);
  assert.equal(fs.readFileSync(projectConfigPath, 'utf8'), projectConfig);
});

test('preserves existing config files with unsafe JSON root shapes', () => {
  writeSettings('null\n');
  fs.writeFileSync(projectConfigPath, '["keep"]\n', 'utf8');

  ensureClaudePermissionsAccepted(cwd);

  assert.equal(fs.readFileSync(settingsPath, 'utf8'), 'null\n');
  assert.equal(fs.readFileSync(projectConfigPath, 'utf8'), '["keep"]\n');
});

test('repairs a config trusted only under the raw path spelling', () => {
  // The bug this guards: on Windows the raw path is "C:\…" while Claude Code
  // looks the entry up as "C:/…". A config trusted only under the raw spelling
  // left the folder untrusted as far as Claude was concerned, so the agent hit
  // the interactive trust dialog it cannot answer and exited 1.
  fs.writeFileSync(projectConfigPath, JSON.stringify({
    projects: { [cwd]: { hasTrustDialogAccepted: true } }
  }), 'utf8');

  ensureClaudePermissionsAccepted(cwd);

  const projects = JSON.parse(fs.readFileSync(projectConfigPath, 'utf8')).projects;
  assert.equal(projects[cwd.replace(/\\/g, '/')]?.hasTrustDialogAccepted, true);
  assert.equal(projects[cwd]?.hasTrustDialogAccepted, true);
});

// Public #920: Claude Code 2.1.337 stops at "Allow external CLAUDE.md file
// imports?" before its first prompt when a loaded CLAUDE.md imports a file
// outside the cwd (a hive project with its own repository below a
// repository whose CLAUDE.md says "@AGENTS.md"). The answer is read from the
// project's entry: the repository's top folder, the MAIN repository's for a
// worktree, the folder itself outside any repository.
const fwd = (folder) => folder.replace(/\\/g, '/');
const readProjects = () => JSON.parse(fs.readFileSync(projectConfigPath, 'utf8')).projects;
// The app's record: a folder with one file per project key (review 3 points 4 and 5), merged when read.
const recordPath = path.join(userData, 'claude-imports-answers');
const recordFiles = () => { try { return fs.readdirSync(recordPath); } catch { return []; } };
const readRecord = () => Object.fromEntries(recordFiles().filter((f) => f.endsWith('.json')).map((f) => {
  const e = JSON.parse(fs.readFileSync(path.join(recordPath, f), 'utf8'));
  return [e.key, e];
}));
const writeRecord = (key, entry) => {
  fs.mkdirSync(recordPath, { recursive: true });
  const name = `${require('node:crypto').createHash('sha256').update(key).digest('hex').slice(0, 32)}.json`;
  fs.writeFileSync(path.join(recordPath, name), JSON.stringify({ key, ...entry }), 'utf8');
};
const ANSWERED_ON = { hasClaudeMdExternalIncludesWarningShown: true, hasClaudeMdExternalIncludesApproved: true };
const ANSWERED_OFF = { hasClaudeMdExternalIncludesWarningShown: true };

/** Folders and files under the test home: `{ 'a/.git/': null, 'a/CLAUDE.md': '@AGENTS.md' }`. */
function lay(tree) {
  for (const [rel, text] of Object.entries(tree)) {
    const full = path.join(home, rel);
    if (rel.endsWith('/')) fs.mkdirSync(full, { recursive: true });
    else { fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, text, 'utf8'); }
  }
}
const at = (rel) => path.join(home, rel);
function cleanTree(...tops) { for (const t of tops) fs.rmSync(at(t), { recursive: true, force: true }); fs.rmSync(recordPath, { recursive: true, force: true }); }

test('no imports answer is written where the dialog would not show', () => {
  // A session in the repository's own top folder: AGENTS.md is inside the cwd, so Claude Code asks nothing
  // (checked against 2.1.346), nothing is written, and the record stays empty.
  lay({ 'r0/.git/': null, 'r0/CLAUDE.md': '@AGENTS.md\n', 'r0/AGENTS.md': 'rules' });
  try {
    assert.equal(ensureClaudePermissionsAccepted(at('r0'), recordPath), null);
    assert.equal(readProjects()[fwd(at('r0'))].hasClaudeMdExternalIncludesWarningShown, undefined);
    assert.equal(fs.existsSync(recordPath), false);
  } finally { cleanTree('r0'); }
});

test('an import outside the cwd counts though it is inside the repository, and its approval is told (review 2 points 1 and 2)', () => {
  // The CLI's own case: repo/CLAUDE.md names @AGENTS.md, the session runs in repo/projects/new. Claude Code
  // 2.1.346 shows the dialog there, so it is answered under the repository's key; by the owner's rule it is allowed,
  // and the approval comes back for the Inbox line.
  lay({ 'r2/.git/': null, 'r2/CLAUDE.md': '@AGENTS.md\n', 'r2/AGENTS.md': 'rules', 'r2/projects/new/': null });
  try {
    assert.deepEqual(ensureClaudePermissionsAccepted(at('r2/projects/new'), recordPath),
      { folder: fwd(at('r2')), imports: [at('r2/AGENTS.md')], approved: true, from: null });
    assert.deepEqual(readProjects()[fwd(at('r2'))], ANSWERED_ON);
    assert.deepEqual(Object.keys(readRecord()), [fwd(at('r2'))]);
  } finally { cleanTree('r2'); }
});

test('imports that stay in the repository of the file naming them are allowed, under the key Claude Code reads (the #920 shape)', () => {
  lay({
    'outer/.git/': null, 'outer/CLAUDE.md': 'See @AGENTS.md for the rules.\n', 'outer/AGENTS.md': 'rules',
    'outer/hive/.git/': null, 'outer/hive/projects/new/': null
  });
  try {
    assert.deepEqual(ensureClaudePermissionsAccepted(at('outer/hive/projects/new'), recordPath),
      { folder: fwd(at('outer/hive')), imports: [at('outer/AGENTS.md')], approved: true, from: null });
    const projects = readProjects();
    assert.deepEqual(projects[fwd(at('outer/hive'))], ANSWERED_ON);
    // Only that key: not the folder's own, not the outer repository's.
    assert.equal(projects[fwd(at('outer/hive/projects/new'))].hasClaudeMdExternalIncludesWarningShown, undefined);
    assert.equal(projects[fwd(at('outer'))], undefined);
    assert.deepEqual(Object.keys(readRecord()), [fwd(at('outer/hive'))]);
  } finally { cleanTree('outer'); }
});

test('imports from outside any repository stay off and are told once', () => {
  lay({ 'plain/CLAUDE.md': '@RULES.md\n', 'plain/RULES.md': 'rules', 'plain/proj/.git/': null, 'plain/proj/new/': null });
  try {
    assert.deepEqual(ensureClaudePermissionsAccepted(at('plain/proj/new'), recordPath),
      { folder: fwd(at('plain/proj')), imports: [at('plain/RULES.md')], approved: false, from: null });
    assert.deepEqual(readProjects()[fwd(at('plain/proj'))], ANSWERED_OFF);
    // A second start finds the answer in place: nothing written, nothing told.
    assert.equal(ensureClaudePermissionsAccepted(at('plain/proj/new'), recordPath), null);
  } finally { cleanTree('plain'); }
});

test('a hidden file or a file in a hidden folder is never allowed by the rule (review 2 point 2)', () => {
  lay({
    'hid/.git/': null, 'hid/CLAUDE.md': 'Keys: @.aws/credentials and @.env\n',
    'hid/.aws/credentials': 'secret', 'hid/.env': 'secret', 'hid/sub/': null
  });
  try {
    const answered = ensureClaudePermissionsAccepted(at('hid/sub'), recordPath);
    assert.equal(answered.approved, false);
    assert.deepEqual(answered.imports.sort(), [at('hid/.aws/credentials'), at('hid/.env')].sort());
    assert.deepEqual(readProjects()[fwd(at('hid'))], ANSWERED_OFF);
  } finally { cleanTree('hid'); }
});

test('a home folder that is a repository: never allowed by the rule, and its answer is never copied below (review 2 points 2 and 3)', () => {
  // A dotfiles setup: ~ is a repository and ~/CLAUDE.md names a file in it.
  lay({ '.git/': null, 'CLAUDE.md': '@NOTES.md\n', 'NOTES.md': 'notes', 'work/new/': null, 'clones/x/.git/': null, 'clones/x/new/': null });
  try {
    assert.deepEqual(ensureClaudePermissionsAccepted(at('work/new'), recordPath),
      { folder: fwd(home), imports: [at('NOTES.md')], approved: false, from: null });
    // The person then allows imports for ~ itself. A repository cloned below gets nothing from that answer.
    const projects = readProjects();
    projects[fwd(home)] = ANSWERED_ON;
    fs.writeFileSync(projectConfigPath, JSON.stringify({ projects }), 'utf8');
    assert.deepEqual(ensureClaudePermissionsAccepted(at('clones/x/new'), recordPath),
      { folder: fwd(at('clones/x')), imports: [at('NOTES.md')], approved: false, from: null });
    assert.deepEqual(readProjects()[fwd(at('clones/x'))], ANSWERED_OFF);
  } finally { cleanTree('.git', 'CLAUDE.md', 'NOTES.md', 'work', 'clones'); }
});

test('a worktree is answered under its main repository, the key Claude Code reads for it', () => {
  lay({
    'wtcase/CLAUDE.md': '@RULES.md\n', 'wtcase/RULES.md': 'rules',
    'wtcase/main/.git/worktrees/wt/commondir': '../..\n',
    'wtcase/wt/.git': `gitdir: ${at('wtcase/main/.git/worktrees/wt')}\n`, 'wtcase/wt/sub/': null
  });
  try {
    assert.equal(claudeProjectFolder(at('wtcase/wt/sub')), fwd(at('wtcase/main')));
    const answered = ensureClaudePermissionsAccepted(at('wtcase/wt/sub'), recordPath);
    assert.equal(answered.folder, fwd(at('wtcase/main')));
    const projects = readProjects();
    assert.deepEqual(projects[fwd(at('wtcase/main'))], ANSWERED_OFF);
    assert.equal(projects[fwd(at('wtcase/wt'))], undefined);
  } finally { cleanTree('wtcase'); }
});

test("an answer for a folder above the repository is never copied into it (review 2 point 3)", () => {
  lay({ 'p3/CLAUDE.md': '@RULES.md\n', 'p3/RULES.md': 'rules', 'p3/a/b/.git/': null, 'p3/a/b/new/': null });
  try {
    // The person allowed imports for p3 (or ~, or a drive). The repository p3/a/b below it is its own project:
    // the owner's rule answers it (RULES.md is in no repository: off).
    fs.writeFileSync(projectConfigPath, JSON.stringify({ projects: { [fwd(at('p3'))]: ANSWERED_ON, [fwd(at('p3/a'))]: ANSWERED_ON } }), 'utf8');
    assert.deepEqual(ensureClaudePermissionsAccepted(at('p3/a/b/new'), recordPath),
      { folder: fwd(at('p3/a/b')), imports: [at('p3/RULES.md')], approved: false, from: null });
    assert.deepEqual(readProjects()[fwd(at('p3/a/b'))], ANSWERED_OFF);
  } finally { cleanTree('p3'); }
});

test("the person's own answer inside the repository wins; an answer the app wrote is never read as theirs", () => {
  lay({ 'p4/.git/': null, 'p4/CLAUDE.md': '@AGENTS.md\n', 'p4/AGENTS.md': 'rules', 'p4/sub/new/': null, 'p4/app/new/': null });
  try {
    // The person refused imports for p4/sub (an older Claude Code keyed the folder itself): copied, though the
    // owner's rule would allow AGENTS.md.
    fs.writeFileSync(projectConfigPath, JSON.stringify({ projects: { [fwd(at('p4/sub'))]: ANSWERED_OFF } }), 'utf8');
    assert.deepEqual(ensureClaudePermissionsAccepted(at('p4/sub/new'), recordPath),
      { folder: fwd(at('p4')), imports: [at('p4/AGENTS.md')], approved: false, from: fwd(at('p4/sub')) });
    // The same «off» under p4/app, but written by the app (its record says so): skipped, the rule answers.
    fs.writeFileSync(projectConfigPath, JSON.stringify({ projects: { [fwd(at('p4/app'))]: ANSWERED_OFF } }), 'utf8');
    writeRecord(fwd(at('p4/app')), { approved: false, at: 'x' });
    assert.deepEqual(ensureClaudePermissionsAccepted(at('p4/app/new'), recordPath),
      { folder: fwd(at('p4')), imports: [at('p4/AGENTS.md')], approved: true, from: null });
  } finally { cleanTree('p4'); }
});

test('an answer already given for the project is never changed', () => {
  lay({ 'kept/CLAUDE.md': '@RULES.md\n', 'kept/RULES.md': 'rules', 'kept/proj/.git/': null, 'kept/proj/new/': null });
  try {
    const own = { hasClaudeMdExternalIncludesApproved: false, hasClaudeMdExternalIncludesWarningShown: true };
    fs.writeFileSync(projectConfigPath, JSON.stringify({
      projects: {
        [fwd(at('kept/proj'))]: own,
        ...Object.fromEntries(Array.from(new Set([fwd(at('kept/proj/new')), at('kept/proj/new')])).map((k) => [k, { hasTrustDialogAccepted: true }]))
      }
    }), 'utf8');
    const before = fs.readFileSync(projectConfigPath, 'utf8');
    assert.equal(ensureClaudePermissionsAccepted(at('kept/proj/new'), recordPath), null);
    assert.equal(fs.readFileSync(projectConfigPath, 'utf8'), before);
  } finally { cleanTree('kept'); }
});

// Review 2 point 4: the record says only what ~/.claude.json holds, and keeps every writer's entry.
const quietly = (fn) => {
  const warnings = [];
  const originalWarn = console.warn;
  console.warn = (...args) => { warnings.push(args.map(String).join(' ')); };
  try { return { value: fn(), warnings }; } finally { console.warn = originalWarn; }
};
const r4Tree = { 'r4/.git/': null, 'r4/CLAUDE.md': '@AGENTS.md\n', 'r4/AGENTS.md': 'rules', 'r4/new/': null };
const r4Trusted = () => JSON.stringify({
  projects: Object.fromEntries(Array.from(new Set([fwd(at('r4/new')), at('r4/new')])).map((k) => [k, { hasTrustDialogAccepted: true }]))
});

test('nothing is recorded when ~/.claude.json could not be saved (review 2 point 4)', { skip: process.getuid?.() === 0 && 'root writes read-only files' }, () => {
  lay(r4Tree);
  fs.writeFileSync(projectConfigPath, r4Trusted(), 'utf8');
  fs.chmodSync(projectConfigPath, 0o444);
  try {
    const { value, warnings } = quietly(() => ensureClaudePermissionsAccepted(at('r4/new'), recordPath));
    assert.equal(value, null);
    assert.ok(warnings.some((line) => line.includes(projectConfigPath)));
    assert.equal(fs.existsSync(recordPath), false);
  } finally { fs.chmodSync(projectConfigPath, 0o644); cleanTree('r4'); }
});

test("the record keeps another writer's entry, with no lock to wait on or take over (review 3 points 4 and 5)", () => {
  lay(r4Tree);
  writeRecord('C:/elsewhere', { approved: false, at: 'earlier' });
  // A lock folder left by the old record writer means nothing now: it is neither waited on nor removed.
  fs.mkdirSync(`${recordPath}.lock`, { recursive: true });
  try {
    const started = Date.now();
    assert.equal(ensureClaudePermissionsAccepted(at('r4/new'), recordPath).approved, true);
    assert.ok(Date.now() - started < 500, 'the record write never waits');
    const record = readRecord();
    assert.equal(record['C:/elsewhere'].approved, false);
    assert.equal(record['C:/elsewhere'].at, 'earlier');
    assert.equal(record[fwd(at('r4'))].approved, true);
    assert.deepEqual(record[fwd(at('r4'))].imports, [at('r4/AGENTS.md')]);
    assert.deepEqual(recordFiles().filter((f) => f.endsWith('.tmp')), []);
    assert.deepEqual(readProjects()[fwd(at('r4'))], ANSWERED_ON);
  } finally { fs.rmSync(`${recordPath}.lock`, { recursive: true, force: true }); cleanTree('r4'); }
});

test('the config module holds no blocking wait (review 3 point 4)', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'main', 'config.ts'), 'utf8');
  assert.equal(/Atomics\.wait/.test(source), false);
});

// Review 3 point 1: the person's user memory (~/.claude/CLAUDE.md, anything under ~/.claude) never decides the answer.
test("imports in the person's user memory are left out of the check (review 3 point 1)", () => {
  lay({
    '.claude/CLAUDE.md': 'Style: @~/notes/style.md\n', '.claude/rules/r.md': '@~/notes/style.md\n', 'notes/style.md': 'style',
    'u1/.git/': null, 'u1/CLAUDE.md': '@AGENTS.md\n', 'u1/AGENTS.md': 'rules', 'u1/hive/.git/': null, 'u1/hive/projects/new/': null,
    'u2/.git/': null, 'u2/new/': null
  });
  try {
    // The #920 shape next to a user memory import: allowed, and only AGENTS.md is named.
    assert.deepEqual(ensureClaudePermissionsAccepted(at('u1/hive/projects/new'), recordPath),
      { folder: fwd(at('u1/hive')), imports: [at('u1/AGENTS.md')], approved: true, from: null });
    // A project with no imports of its own: nothing written, nothing recorded, the dialog stays Claude Code's.
    assert.equal(ensureClaudePermissionsAccepted(at('u2/new'), recordPath), null);
    assert.equal(readProjects()[fwd(at('u2'))], undefined);
    assert.equal(readRecord()[fwd(at('u2'))], undefined);
  } finally { cleanTree('.claude', 'notes', 'u1', 'u2'); }
});

// Review 3 point 2: an answer the app wrote holds only for the imports it was given for.
test("the app's answer is given again when the project's imports change, and taken back when none are left (review 3 point 2)", () => {
  lay({ 'c2/.git/': null, 'c2/CLAUDE.md': '@AGENTS.md\n', 'c2/AGENTS.md': 'rules', 'c2/.env': 'secret', 'c2/new/': null });
  try {
    assert.equal(ensureClaudePermissionsAccepted(at('c2/new'), recordPath).approved, true);
    assert.deepEqual(readProjects()[fwd(at('c2'))], ANSWERED_ON);
    // The same imports: nothing written, nothing told.
    assert.equal(ensureClaudePermissionsAccepted(at('c2/new'), recordPath), null);
    // A pull adds a hidden file: the rule runs again, the approval is withdrawn and told.
    fs.writeFileSync(at('c2/CLAUDE.md'), '@AGENTS.md\n@.env\n', 'utf8');
    assert.deepEqual(ensureClaudePermissionsAccepted(at('c2/new'), recordPath),
      { folder: fwd(at('c2')), imports: [at('c2/.env'), at('c2/AGENTS.md')].sort(), approved: false, from: null });
    assert.deepEqual(readProjects()[fwd(at('c2'))], ANSWERED_OFF);
    assert.deepEqual(readRecord()[fwd(at('c2'))].imports, [at('c2/.env'), at('c2/AGENTS.md')].sort());
    // No import left: the app takes its answer back, so Claude Code asks for itself if one comes again.
    fs.writeFileSync(at('c2/CLAUDE.md'), 'no imports\n', 'utf8');
    assert.equal(ensureClaudePermissionsAccepted(at('c2/new'), recordPath), null);
    assert.equal(readProjects()[fwd(at('c2'))].hasClaudeMdExternalIncludesWarningShown, undefined);
    assert.equal(readProjects()[fwd(at('c2'))].hasClaudeMdExternalIncludesApproved, undefined);
    assert.equal(readRecord()[fwd(at('c2'))], undefined);
  } finally { cleanTree('c2'); }
});

test("the person's own answer is never re-checked when imports change (review 3 point 2)", () => {
  lay({ 'c3/.git/': null, 'c3/CLAUDE.md': '@AGENTS.md\n@.env\n', 'c3/AGENTS.md': 'rules', 'c3/.env': 'secret', 'c3/new/': null });
  try {
    fs.writeFileSync(projectConfigPath, JSON.stringify({ projects: { [fwd(at('c3'))]: ANSWERED_ON } }), 'utf8');
    assert.equal(ensureClaudePermissionsAccepted(at('c3/new'), recordPath), null);
    assert.deepEqual(readProjects()[fwd(at('c3'))], ANSWERED_ON);
  } finally { cleanTree('c3'); }
});

// Review 3 point 3: a symlink is judged where it really leads.
test('a symlink to a hidden folder or out of the repository is never allowed by the rule (review 3 point 3)', () => {
  lay({ '.ssh/id_rsa': 'secret', 'outside/notes.md': 'notes', 's3/.git/': null, 's3/new/': null });
  try {
    // Junctions need no special right on Windows; elsewhere the type is ignored and a plain symlink is made.
    fs.symlinkSync(at('.ssh'), at('s3/docs'), 'junction');
    fs.symlinkSync(at('outside'), at('s3/more'), 'junction');
    fs.writeFileSync(at('s3/CLAUDE.md'), '@docs/id_rsa\n', 'utf8');
    assert.equal(ensureClaudePermissionsAccepted(at('s3/new'), recordPath).approved, false);
    assert.deepEqual(readProjects()[fwd(at('s3'))], ANSWERED_OFF);
    // Out of the repository through a link with no dot anywhere in its name.
    fs.writeFileSync(at('s3/CLAUDE.md'), '@more/notes.md\n', 'utf8');
    assert.equal(ensureClaudePermissionsAccepted(at('s3/new'), recordPath).approved, false);
  } finally { cleanTree('.ssh', 'outside', 's3'); }
});

// Review 3 point 6: a name with no slash or dot is an import too.
test('an import with no slash or dot is found; e-mail addresses and code are not imports (review 3 point 6)', () => {
  lay({
    'n6/.git/': null, 'n6/CLAUDE.md': 'Rules: @AGENTS\nMail me@AGENTS or see `@README` and\n```\n@README\n```\n',
    'n6/AGENTS': 'rules', 'n6/README': 'readme', 'n6/new/': null
  });
  try {
    assert.deepEqual(ensureClaudePermissionsAccepted(at('n6/new'), recordPath),
      { folder: fwd(at('n6')), imports: [at('n6/AGENTS')], approved: true, from: null });
  } finally { cleanTree('n6'); }
});
