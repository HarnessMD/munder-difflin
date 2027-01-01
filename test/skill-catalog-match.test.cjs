'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { installedCatalogUrls } = loadTs('src/main/skillCatalogInstalled.ts');
const { catalogSkillFolder } = loadTs('src/shared/skillCatalogMatch.ts');
const entry = (name, folder = name) => ({ name, url: 'https://github.com/example/skills/tree/main/skills/' + folder });

test('checks only the actual global destination, independent of project and display names', (t) => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-destination-'));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const root = path.join(temp, 'home', '.claude', 'skills');
  const project = path.join(temp, 'project', '.claude', 'skills', 'docx');
  fs.mkdirSync(project, { recursive: true });
  fs.writeFileSync(path.join(project, 'SKILL.md'), '---\nname: documents\n---\n');
  const docx = entry('Documents', 'docx');
  assert.deepEqual(installedCatalogUrls([docx], root), []);
  fs.mkdirSync(path.join(root, 'docx'), { recursive: true });
  fs.writeFileSync(path.join(root, 'docx', 'SKILL.md'), '---\nname: documents\n---\n');
  assert.deepEqual(installedCatalogUrls([docx], root), [docx.url]);
});

test('uses the filesystem case behavior of the install destination', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-case-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'DOCX'));
  const docx = entry('docx');
  assert.equal(installedCatalogUrls([docx], root).length === 1, fs.existsSync(path.join(root, 'docx')));
});

test('uses the source folder or root entry name and ignores unresolved sources', () => {
  assert.equal(catalogSkillFolder(entry('Display name', 'docx')), 'docx');
  assert.equal(catalogSkillFolder({ name: 'docx', url: 'https://github.com/example/docx' }), 'docx');
  assert.equal(catalogSkillFolder({ name: 'docx', url: 'https://officialskills.sh/example/docx' }), null);
  assert.equal(catalogSkillFolder(entry('docx', '.hidden')), null);
});
