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
const recordPath = path.join(userData, 'claude-imports-answers.json');
const readRecord = () => JSON.parse(fs.readFileSync(recordPath, 'utf8'));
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
function cleanTree(...tops) { for (const t of tops) fs.rmSync(at(t), { recursive: true, force: true }); fs.rmSync(recordPath, { force: true }); }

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
    fs.writeFileSync(recordPath, JSON.stringify({ [fwd(at('p4/app'))]: { approved: false, at: 'x' } }), 'utf8');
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

test("the record keeps another writer's entry and takes over a crashed writer's lock (review 2 point 4)", () => {
  lay(r4Tree);
  fs.mkdirSync(userData, { recursive: true });
  const other = { 'C:/elsewhere': { approved: false, at: 'earlier' } };
  fs.writeFileSync(recordPath, JSON.stringify(other), 'utf8');
  fs.mkdirSync(`${recordPath}.lock`);
  const old = new Date(Date.now() - 60_000);
  fs.utimesSync(`${recordPath}.lock`, old, old);
  try {
    assert.equal(ensureClaudePermissionsAccepted(at('r4/new'), recordPath).approved, true);
    const record = readRecord();
    assert.deepEqual(record['C:/elsewhere'], other['C:/elsewhere']);
    assert.equal(record[fwd(at('r4'))].approved, true);
    assert.equal(fs.existsSync(`${recordPath}.lock`), false);
    assert.deepEqual(fs.readdirSync(userData).filter((f) => f.endsWith('.tmp')), []);
  } finally { fs.rmSync(`${recordPath}.lock`, { recursive: true, force: true }); cleanTree('r4'); }
});

test("a live writer's lock is never broken: the answer is saved, the record left alone (review 2 point 4)", () => {
  lay(r4Tree);
  fs.mkdirSync(`${recordPath}.lock`, { recursive: true });
  try {
    const { value, warnings } = quietly(() => ensureClaudePermissionsAccepted(at('r4/new'), recordPath));
    assert.equal(value.approved, true);
    assert.deepEqual(readProjects()[fwd(at('r4'))], ANSWERED_ON);
    assert.ok(warnings.some((line) => line.includes(recordPath)));
    assert.equal(fs.existsSync(recordPath), false);
  } finally { fs.rmSync(`${recordPath}.lock`, { recursive: true, force: true }); cleanTree('r4'); }
});
