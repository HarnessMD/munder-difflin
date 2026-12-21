'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { fileOpenKind, canOpenExternally, fileRefsIn, fileGuessesIn, fileGuessOf, confirmFileGuesses, resolveFileRef, viewerPath, fileUrlPath, fileExt, fileName, OPENABLE_EXTS } = loadTs('src/shared/chatFiles.ts');
const { openableDocument } = loadTs('src/main/openDocument.ts');

test('one click does what the type allows, and nothing that can run is ever opened', () => {
  assert.equal(fileOpenKind('C:\\work\\shot.png'), 'image');
  assert.equal(fileOpenKind('/work/diagram.svg'), 'image');
  assert.equal(fileOpenKind('/work/report.pdf'), 'document');
  assert.equal(fileOpenKind('/work/Plan.DOCX'), 'document');
  assert.equal(fileOpenKind('/work/clip.mp4'), 'document');
  // Text and code are read inside the app. A script is read, never run.
  assert.equal(fileOpenKind('/work/notes.md'), 'viewer');
  assert.equal(fileOpenKind('/work/src/app.ts'), 'viewer');
  assert.equal(fileOpenKind('/work/setup.bat'), 'viewer');
  assert.equal(fileOpenKind('/work/deploy.ps1'), 'viewer');
  assert.equal(fileOpenKind('/work/index.html'), 'viewer');
  // Everything else is only shown in its folder.
  for (const p of ['/w/setup.exe', '/w/app.msi', '/w/run.lnk', '/w/x.jar', '/w/a.zip', '/w/macro.docm', '/w/old.doc', '/w/sheet.xlsm', '/w/x.scr', '/w/x.hta', '/w/noext']) {
    assert.equal(fileOpenKind(p), 'reveal', p);
  }
});

test('the list the system may open holds nothing that runs', () => {
  const never = ['exe', 'msi', 'bat', 'cmd', 'com', 'scr', 'ps1', 'vbs', 'js', 'jse', 'wsf', 'hta', 'lnk', 'url', 'jar', 'py', 'sh',
    'html', 'htm', 'svg', 'xml', 'chm', 'reg', 'dll', 'app', 'dmg', 'pkg', 'desktop', 'doc', 'xls', 'ppt', 'docm', 'xlsm', 'pptm', 'rtf', 'iso', 'zip'];
  for (const ext of never) assert.equal(OPENABLE_EXTS.has(ext), false, ext);
  assert.equal(canOpenExternally('C:\\a\\b.PDF'), true);
  assert.equal(canOpenExternally('C:\\a\\b.pdf.exe'), false);
  assert.equal(canOpenExternally('C:\\a.b\\noext'), false);
});

test('names are read with either separator', () => {
  assert.equal(fileExt('C:\\a.dir\\file'), '');
  assert.equal(fileExt('C:\\a\\Report.Final.PDF'), 'pdf');
  assert.equal(fileExt('.gitignore'), '');
  assert.equal(fileName('C:\\a\\b\\c.png'), 'c.png');
  assert.equal(fileName('/a/b/c.png'), 'c.png');
});

test('a reply names its files once each, and only files', () => {
  const refs = fileRefsIn([
    'I saved the chart to `out/chart.png` and wrote report.pdf for you.',
    'The source is in src/app/main.ts:42 (see also out/chart.png).',
    'Full path: C:\\Users\\me\\work\\out\\summary.docx',
    'Docs at https://example.com/guide.pdf and version v1.2.3, in the docs/ folder.'
  ].join('\n'));
  assert.deepEqual(refs, ['out/chart.png', 'report.pdf', 'src/app/main.ts', 'C:\\Users\\me\\work\\out\\summary.docx']);
  assert.deepEqual(fileRefsIn('Nothing to see here, just words.'), []);
  assert.equal(fileRefsIn(Array.from({ length: 40 }, (_, i) => `file${i}.png`).join(' ')).length, 12);
});

test('a relative name is read against the agent folder; a share or a home path never is', () => {
  assert.equal(resolveFileRef('C:\\work\\proj', 'out/chart.png'), 'C:\\work\\proj\\out/chart.png');
  assert.equal(resolveFileRef('/work/proj/', './out/chart.png'), '/work/proj/out/chart.png');
  assert.equal(resolveFileRef('/work/proj', 'C:\\else\\x.pdf'), 'C:\\else\\x.pdf');
  assert.equal(resolveFileRef('/work/proj', '/abs/x.pdf'), '/abs/x.pdf');
  assert.equal(resolveFileRef('/work/proj', '\\\\server\\share\\x.pdf'), null);
  assert.equal(resolveFileRef('/work/proj', '//server/share/x.pdf'), null);
  assert.equal(resolveFileRef('/work/proj', '~/x.pdf'), null);
  assert.equal(resolveFileRef(undefined, 'x.pdf'), null);
});

test("main's gate opens a passive document and refuses everything else", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md-open-'));
  try {
    const pdf = path.join(dir, 'report.pdf');
    const exe = path.join(dir, 'setup.exe');
    const html = path.join(dir, 'page.html');
    for (const f of [pdf, exe, html]) fs.writeFileSync(f, 'x');
    const ok = await openableDocument(pdf);
    assert.equal(ok.ok, true);
    assert.equal(path.basename(ok.path), 'report.pdf');
    assert.deepEqual(await openableDocument(exe), { ok: false, error: 'type-not-allowed' });
    assert.deepEqual(await openableDocument(html), { ok: false, error: 'type-not-allowed' });
    assert.deepEqual(await openableDocument(dir), { ok: false, error: 'not-a-file' });
    assert.deepEqual(await openableDocument(path.join(dir, 'missing.pdf')), { ok: false, error: 'not-found' });
    assert.deepEqual(await openableDocument('report.pdf'), { ok: false, error: 'bad-request' });
    assert.deepEqual(await openableDocument(''), { ok: false, error: 'bad-request' });
    assert.deepEqual(await openableDocument(42), { ok: false, error: 'bad-request' });
    assert.deepEqual(await openableDocument(pdf + '\0.exe'), { ok: false, error: 'bad-request' });
    assert.deepEqual(await openableDocument('\\\\server\\share\\report.pdf'), { ok: false, error: 'not-local' });
    assert.deepEqual(await openableDocument('//server/share/report.pdf'), { ok: false, error: 'not-local' });
    // A harmless-looking name that is really a link to a program is judged as the program.
    const link = path.join(dir, 'invoice.pdf');
    let linked = false;
    try { fs.symlinkSync(exe, link); linked = true; } catch { /* no symlink right on this machine */ }
    if (linked) assert.deepEqual(await openableDocument(link), { ok: false, error: 'type-not-allowed' });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('a file: link is read as the file it points at, and its link text is not a second file', () => {
  const { fileUrlPath } = loadTs('src/shared/chatFiles.ts');
  assert.equal(fileUrlPath('file:///C:/Users/me/My%20Work/shot.png'), 'C:/Users/me/My Work/shot.png');
  assert.equal(fileUrlPath('file:///home/me/shot.png'), '/home/me/shot.png');
  assert.equal(fileUrlPath('file://localhost/C:/a/b.pdf'), 'C:/a/b.pdf');
  assert.equal(fileUrlPath('file://server/share/a.pdf'), null);
  assert.equal(fileUrlPath('file:////server/share/a.pdf'), null);
  assert.equal(fileUrlPath('file:///C:/a/%E0%A4%A.png'), null);
  assert.equal(fileUrlPath('https://example.com/a.png'), null);
  const refs = fileRefsIn([
    'Before and after: [pixelland_s00_compare.png](file:///C:/Users/me/hive/scratch/HAG-48/pngs/pixelland_s00_compare.png).',
    '![shot](file:///C:/Users/me/hive/scratch/My%20Shots/after.png) and notes.pdf'
  ].join('\n'));
  assert.deepEqual(refs, [
    'C:/Users/me/hive/scratch/HAG-48/pngs/pixelland_s00_compare.png',
    'C:/Users/me/hive/scratch/My Shots/after.png',
    'notes.pdf'
  ]);
  assert.equal(fileOpenKind(refs[0]), 'image');
});

/* ---- paths with a space in them ------------------------------------------ */

/** A disk that holds exactly these paths (either separator, any case). */
const diskOf = (...paths) => {
  const have = new Set(paths.map((p) => p.replace(/\\/g, '/').toLowerCase()));
  const asked = [];
  const check = async (ref) => { asked.push(ref); return have.has(ref.replace(/\\/g, '/').toLowerCase()) ? ref : null; };
  return { check, asked };
};

test('a path with a space in it is one file when the disk has the whole of it', async () => {
  const plan = 'C:\\Users\\Public\\Documents\\md demo office\\notes\\launch-plan.md';
  const chart = 'C:\\Users\\Public\\Documents\\md demo office\\chart.svg';
  const reply = `The plan is at \`${plan}\`. The bar chart is at \`${chart}\`.`;
  const guesses = fileGuessesIn(reply);
  assert.ok(guesses.some((g) => g.spaced && g.ref === plan));
  assert.ok(guesses.some((g) => g.spaced && g.ref === chart));
  assert.deepEqual(await confirmFileGuesses(guesses, diskOf(plan, chart).check), [plan, chart]);
  // The plain reading of the same words is unchanged.
  assert.ok(!fileRefsIn(reply).includes(plan));
});

test('the pieces of a spaced path are not files of their own, even when one exists', async () => {
  const whole = 'C:\\work\\my docs\\notes\\plan.md';
  const guesses = fileGuessesIn(`Saved to \`${whole}\`.`);
  // `docs\notes\plan.md` is a piece of the line, and here it is a real file too.
  const disk = diskOf(whole, 'docs\\notes\\plan.md');
  assert.deepEqual(await confirmFileGuesses(guesses, disk.check), [whole]);
  assert.ok(!disk.asked.includes('docs\\notes\\plan.md'));
});

test('when no spaced reading exists the plain ones stand as before', async () => {
  const guesses = fileGuessesIn('Run `cat docs/plan.md` and then open /srv/app/out/report.pdf for the totals.');
  assert.deepEqual(await confirmFileGuesses(guesses, diskOf('docs/plan.md', '/srv/app/out/report.pdf').check), ['docs/plan.md', '/srv/app/out/report.pdf']);
  assert.deepEqual(await confirmFileGuesses(guesses, diskOf().check), []);
});

test('spaced paths are read bare, quoted, relative and from a file link', async () => {
  const bare = fileGuessesIn('I wrote /home/me/my project/out/report.pdf and then stopped.');
  assert.deepEqual(await confirmFileGuesses(bare, diskOf('/home/me/my project/out/report.pdf').check), ['/home/me/my project/out/report.pdf']);

  const rel = fileGuessesIn('See `my notes/launch plan.md` and "Q3 report.pdf" in the folder.');
  assert.deepEqual(await confirmFileGuesses(rel, diskOf('my notes/launch plan.md', 'Q3 report.pdf').check), ['my notes/launch plan.md', 'Q3 report.pdf']);

  // A link carries its spaces encoded, so it is one plain reading.
  assert.deepEqual(fileRefsIn('Picture: file:///C:/work/my%20docs/shot.png'), ['C:/work/my docs/shot.png']);
});

test('a sentence or a command in quotes is not tried as a file name', () => {
  const spaced = (text) => fileGuessesIn(text).filter((g) => g.spaced).map((g) => g.ref);
  assert.deepEqual(spaced('He said "this is a long sentence that happens to end in report.pdf" to me.'), []);
  assert.deepEqual(spaced('Run `npm run build -- --out dist/app.js` first.'), []);
  assert.deepEqual(spaced('Nothing here but `words` and "more words".'), []);
});

test('guesses are bounded, kept in the order the reply names them, and a failing check is a miss', async () => {
  const many = Array.from({ length: 40 }, (_, i) => `\`/w/my dir/file ${i}.png\``).join(' and ');
  const guesses = fileGuessesIn(many);
  assert.ok(guesses.length <= 12 * 4, String(guesses.length));
  const all = await confirmFileGuesses(guesses, async (ref) => ref);
  assert.ok(all.length <= 12);

  const order = fileGuessesIn('First `/a/b c/one.png`\nthen out/two.png\nthen `/a/b c/three.png`');
  assert.deepEqual(await confirmFileGuesses(order, async (ref) => ref), ['/a/b c/one.png', 'out/two.png', '/a/b c/three.png']);
  assert.deepEqual(await confirmFileGuesses(order, async () => { throw new Error('disk gone'); }), []);

  // A file a step wrote comes after everything the text names.
  const withStep = [fileGuessOf('/w/made.txt'), ...fileGuessesIn('See out/two.png')];
  assert.deepEqual(await confirmFileGuesses(withStep, async (ref) => ref), ['out/two.png', '/w/made.txt']);
});

test('a real folder with a space in its name: the file is found and may be opened', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'md chat files '));
  try {
    const pdf = path.join(dir, 'Q3 report.pdf');
    fs.writeFileSync(pdf, '%PDF-1.4\n');
    const onDisk = async (ref) => {
      const abs = resolveFileRef(dir, ref);
      return abs && fs.existsSync(abs) && fs.statSync(abs).isFile() ? abs : null;
    };
    assert.deepEqual(await confirmFileGuesses(fileGuessesIn(`Your report is at \`${pdf}\`.`), onDisk), [pdf]);
    assert.deepEqual(await confirmFileGuesses(fileGuessesIn('Your report is "Q3 report.pdf".'), onDisk), [pdf]);
    const verdict = await openableDocument(pdf);
    assert.equal(verdict.ok, true);
    // As main resolves it: the native call, which also expands a short (8.3) Windows name.
    assert.equal(verdict.path, fs.realpathSync.native(pdf));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

/* ---- found in review ------------------------------------------------------ */

test('a share written with mixed separators is still a share, and is never resolved or opened', async () => {
  // The system folds `/\server\share` into `\\server\share`: reading it would
  // send the person's sign-in to whoever runs that server.
  for (const ref of ['/\\server/share/x.png', '\\/server\\share\\x.png', '\\\\server\\share\\x.png', '//server/share/x.png', '\\\\?\\C:\\x.png', '\\\\.\\pipe\\x.txt']) {
    assert.equal(resolveFileRef('C:\\work', ref), null, ref);
    assert.equal(resolveFileRef('/work', ref), null, ref);
  }
  // Wherever a reply can put one: plain, in a link, in a file: link.
  const reply = 'See /\\server/share/a.png, [shot](/\\server/share/b.png) and file:///%5Cserver/share/c.png and file://///server/share/d.png';
  const reached = [];
  await confirmFileGuesses(fileGuessesIn(reply), async (ref) => {
    const abs = resolveFileRef('C:\\work', ref);
    if (abs) reached.push(abs);
    return null;
  });
  for (const abs of reached) {
    assert.ok(!/^[\\/]{2}/.test(abs), abs);
    assert.ok(!/^[\\/]{2}/.test(path.win32.resolve(abs)), abs);
  }
  for (const p of ['/\\server/share/x.pdf', '\\/server/share/x.pdf', '\\\\server\\share\\x.pdf', '//server/share/x.pdf']) {
    const verdict = await openableDocument(p);
    assert.equal(verdict.ok, false, p);
    assert.notEqual(verdict.error, 'not-found', `${p} was looked for on the disk`);
  }
});

test('a spreadsheet text file and the OpenDocument types are not handed to the system', () => {
  // A .csv opens in a spreadsheet app, which works out its formulas; the
  // OpenDocument types can carry macros.
  for (const ext of ['csv', 'tsv', 'odt', 'ods', 'odp']) assert.equal(OPENABLE_EXTS.has(ext), false, ext);
  assert.equal(fileOpenKind('/w/data.csv') === 'document', false);
  assert.equal(fileOpenKind('/w/sheet.ods'), 'reveal');
});

test("a file in a workspace is handed to the app's viewer the way the viewer matches it", () => {
  // Windows: the viewer wants the agent's folder as it is, then forward slashes.
  assert.equal(viewerPath('C:\\Users\\Public\\md demo office', 'C:\\Users\\Public\\md demo office\\notes\\launch-plan.md'), 'C:\\Users\\Public\\md demo office/notes/launch-plan.md');
  assert.equal(viewerPath('C:\\work\\proj', 'c:\\WORK\\proj\\src\\a.ts'), 'C:\\work\\proj/src/a.ts');
  assert.equal(viewerPath('C:/work/proj/', 'C:\\work\\proj\\a.md'), 'C:/work/proj/a.md');
  assert.equal(viewerPath('/home/me/my project', '/home/me/my project/docs/a.md'), '/home/me/my project/docs/a.md');
  // A drive is not case sensitive; anything else is.
  assert.equal(viewerPath('/home/me/proj', '/home/me/Proj/a.md'), null);
  // Not inside: a sibling whose name starts the same, the folder itself, another place.
  assert.equal(viewerPath('C:\\work\\proj', 'C:\\work\\project\\a.md'), null);
  assert.equal(viewerPath('C:\\work\\proj', 'C:\\work\\proj'), null);
  assert.equal(viewerPath('C:\\work\\proj', 'D:\\else\\a.md'), null);
  // The result always starts with what the viewer puts in front of a file.
  for (const [root, abs] of [['C:\\w', 'C:\\w\\n\\a.md'], ['/w', '/w/n/a.md'], ['C:/w/', 'C:/w/a.md']]) {
    const prefix = root.endsWith('/') ? root : `${root}/`;
    assert.ok(viewerPath(root, abs).startsWith(prefix), root);
  }
});

/* ---- found in the second review ------------------------------------------- */

const onDiskOf = (files) => { const disk = new Set(files); return async (ref) => (disk.has(ref) ? ref : null); };

test('a file named beside a path with spaces, in the same brackets or quotes, is still offered', async () => {
  const plan = 'C:\\Users\\Public\\md demo office\\plan.md';
  assert.deepEqual(
    await confirmFileGuesses(fileGuessesIn(`(the plan is at ${plan}; the script is src/build.ts)`), onDiskOf([plan, 'src/build.ts'])),
    [plan, 'src/build.ts']
  );
  assert.deepEqual(
    await confirmFileGuesses(fileGuessesIn('"see C:\\a b\\x.md and other/file.ts"'), onDiskOf(['C:\\a b\\x.md', 'other/file.ts'])),
    ['C:\\a b\\x.md', 'other/file.ts']
  );
  // The pieces of the found path itself stay hidden.
  assert.deepEqual(await confirmFileGuesses(fileGuessesIn(`pieces: ${plan}`), onDiskOf([plan, 'office\\plan.md'])), [plan]);
});

test('a path with spaces is found with other files named after it on the line', async () => {
  const text = 'In /Users/me/My Project/src/index.ts I changed foo.ts, bar.ts and baz.ts.';
  const files = ['/Users/me/My Project/src/index.ts', 'foo.ts', 'bar.ts', 'baz.ts'];
  assert.deepEqual(await confirmFileGuesses(fileGuessesIn(text), onDiskOf(files)), files);
});

test('a dash in a quoted name is not a flag; a flag in a quoted command still is', async () => {
  const text = 'The sheet is "Budget - 2026.xlsx" and I ran "ls -la notes.txt".';
  assert.deepEqual(
    await confirmFileGuesses(fileGuessesIn(text), onDiskOf(['Budget - 2026.xlsx', 'ls -la notes.txt', 'notes.txt'])),
    ['Budget - 2026.xlsx', 'notes.txt']
  );
});

test('a file: link to a share is dropped where the link is read, and a join that makes a share is refused', () => {
  assert.equal(fileUrlPath('file:///%5Cserver/share/c.png'), null);
  assert.equal(fileUrlPath('file://///server/share/d.png'), null);
  assert.equal(fileUrlPath('file:///C:/w/a.png'), 'C:/w/a.png');
  // An agent folder that is a bare root adds nothing in front of the reference.
  assert.equal(resolveFileRef('\\', '\\server\\share\\a.png'), null);
  assert.equal(resolveFileRef('/', '\\server\\share\\a.png'), null);
  assert.equal(resolveFileRef('/', './/server/share/a.png'), null);
  assert.equal(resolveFileRef('/', 'notes/a.md'), '/notes/a.md');
  assert.equal(resolveFileRef('C:\\', 'a.md'), 'C:\\a.md');
});

test("a path that climbs out of the workspace is not handed to the app's viewer", () => {
  assert.equal(viewerPath('C:\\work', 'C:\\work\\..\\secret\\a.md'), null);
  assert.equal(viewerPath('/w', '/w/../s/a.md'), null);
  assert.equal(viewerPath('C:\\w', 'C:\\..\\w\\a.md'), null);
  // Dots that stay inside are taken out, so the viewer gets a plain path.
  assert.equal(viewerPath('C:\\work', 'C:\\work\\a\\..\\b.md'), 'C:\\work/b.md');
  assert.equal(viewerPath('C:\\work', 'C:\\work\\.\\n\\a.md'), 'C:\\work/n/a.md');
  // A workspace that is a bare root.
  assert.equal(viewerPath('C:\\', 'C:\\a.md'), 'C:\\/a.md');
  assert.equal(viewerPath('/', '/a.md'), '/a.md');
});

/* ---- links the agent writes in its reply ----------------------------------- */

test('a Markdown link to a file is read as that file; a web link or another scheme is not', () => {
  const { linkFileRef } = loadTs('src/shared/chatFiles.ts');
  assert.equal(linkFileRef('notes/plan.md'), 'notes/plan.md');
  assert.equal(linkFileRef('notes/my%20plan.md'), 'notes/my plan.md');
  // A line number or an anchor is not part of the name.
  assert.equal(linkFileRef('src/foo.ts:42'), 'src/foo.ts');
  assert.equal(linkFileRef('foo.ts:42:7'), 'foo.ts');
  assert.equal(linkFileRef('foo.ts#L12-L20'), 'foo.ts');
  assert.equal(linkFileRef('README.md#usage'), 'README.md');
  // A drive path, as the renderer hands it over, and a file: link.
  assert.equal(linkFileRef('C:%5CUsers%5CPublic%5Cmy%20docs%5Ca.md'), 'C:\\Users\\Public\\my docs\\a.md');
  assert.equal(linkFileRef('C:/w/a.md'), 'C:/w/a.md');
  assert.equal(linkFileRef('file:///C:/w/a%20b.png'), 'C:/w/a b.png');
  for (const no of ['', '#top', 'https://x.com/a.md', 'mailto:a@b.c', 'javascript:alert(1)', 'java%73cript:alert(1)', 'vscode://file/c:/x.ts', 'data:text/html,x', 'file://server/share/a.png', 'file:///%5Cserver/share/a.png'])
    assert.equal(linkFileRef(no), null, no);
  // A share gets through the reader as text and is refused where it is resolved.
  assert.equal(resolveFileRef('C:\\work', linkFileRef('//server/share/a.png')), null);
  assert.equal(resolveFileRef('C:\\work', linkFileRef('%5C%5Cserver%5Cshare%5Ca.png')), null);
});
