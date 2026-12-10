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
// outside the project (a hive project with its own repository below a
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

test('no imports answer is written where the dialog would not show (point 2)', () => {
  // An import that stays inside the project is not external: Claude Code asks nothing, so nothing is written,
  // and the repository's top folder (often the person's own repository) is left alone.
  lay({ 'r2/.git/': null, 'r2/CLAUDE.md': '@AGENTS.md\n', 'r2/AGENTS.md': 'rules', 'r2/projects/new/': null });
  try {
    assert.equal(ensureClaudePermissionsAccepted(at('r2/projects/new'), recordPath), null);
    const projects = readProjects();
    assert.equal(projects[fwd(at('r2'))], undefined);
    for (const k of Array.from(new Set([fwd(at('r2/projects/new')), at('r2/projects/new')]))) {
      assert.deepEqual(projects[k], { hasTrustDialogAccepted: true });
    }
    assert.equal(fs.existsSync(recordPath), false);
  } finally { cleanTree('r2'); }
});

test('imports that stay in the repository of the file naming them are allowed, under the key Claude Code reads (point 1, the #920 shape)', () => {
  lay({
    'outer/.git/': null, 'outer/CLAUDE.md': 'See @AGENTS.md for the rules.\n', 'outer/AGENTS.md': 'rules',
    'outer/hive/.git/': null, 'outer/hive/projects/new/': null
  });
  try {
    const left = ensureClaudePermissionsAccepted(at('outer/hive/projects/new'), recordPath);
    assert.equal(left, null);
    const projects = readProjects();
    assert.deepEqual(projects[fwd(at('outer/hive'))], ANSWERED_ON);
    // Only that key: not the folder's own, not the outer repository's.
    assert.equal(projects[fwd(at('outer/hive/projects/new'))].hasClaudeMdExternalIncludesWarningShown, undefined);
    assert.equal(projects[fwd(at('outer'))], undefined);
    assert.deepEqual(Object.keys(readRecord()), [fwd(at('outer/hive'))]);
  } finally { cleanTree('outer'); }
});

test('imports from outside any repository stay off and are told once (point 1)', () => {
  lay({ 'plain/CLAUDE.md': '@RULES.md\n', 'plain/RULES.md': 'rules', 'plain/proj/.git/': null, 'plain/proj/new/': null });
  try {
    const left = ensureClaudePermissionsAccepted(at('plain/proj/new'), recordPath);
    assert.deepEqual(left, { folder: fwd(at('plain/proj')), imports: [at('plain/RULES.md')] });
    assert.deepEqual(readProjects()[fwd(at('plain/proj'))], ANSWERED_OFF);
    // A second start finds the answer in place: nothing written, nothing told.
    assert.equal(ensureClaudePermissionsAccepted(at('plain/proj/new'), recordPath), null);
  } finally { cleanTree('plain'); }
});

test('a worktree is answered under its main repository, the key Claude Code reads for it (point 5)', () => {
  lay({
    'wtcase/CLAUDE.md': '@RULES.md\n', 'wtcase/RULES.md': 'rules',
    'wtcase/main/.git/worktrees/wt/commondir': '../..\n',
    'wtcase/wt/.git': `gitdir: ${at('wtcase/main/.git/worktrees/wt')}\n`, 'wtcase/wt/sub/': null
  });
  try {
    assert.equal(claudeProjectFolder(at('wtcase/wt/sub')), fwd(at('wtcase/main')));
    const left = ensureClaudePermissionsAccepted(at('wtcase/wt/sub'), recordPath);
    assert.equal(left.folder, fwd(at('wtcase/main')));
    const projects = readProjects();
    assert.deepEqual(projects[fwd(at('wtcase/main'))], ANSWERED_OFF);
    assert.equal(projects[fwd(at('wtcase/wt'))], undefined);
  } finally { cleanTree('wtcase'); }
});

test("the person's own answer above wins; an answer the app wrote is never read as theirs (point 3)", () => {
  lay({
    'p3/CLAUDE.md': '@RULES.md\n', 'p3/RULES.md': 'rules',
    'p3/a/.git/': null, 'p3/a/x/': null, 'p3/a/b/.git/': null, 'p3/a/b/new/': null
  });
  try {
    // Nobody answered yet: the app answers p3/a «off» by the owner's rule (RULES.md is in no repository).
    assert.equal(ensureClaudePermissionsAccepted(at('p3/a/x'), recordPath).folder, fwd(at('p3/a')));
    assert.deepEqual(readProjects()[fwd(at('p3/a'))], ANSWERED_OFF);
    // The person then allows imports on p3. Below p3/a, the app's own «off» there is skipped: p3's approval is read.
    const projects = readProjects();
    projects[fwd(at('p3'))] = ANSWERED_ON;
    fs.writeFileSync(projectConfigPath, JSON.stringify({ projects }), 'utf8');
    assert.equal(ensureClaudePermissionsAccepted(at('p3/a/b/new'), recordPath), null);
    assert.deepEqual(readProjects()[fwd(at('p3/a/b'))], ANSWERED_ON);
  } finally { cleanTree('p3'); }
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
