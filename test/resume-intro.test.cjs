'use strict';

// A restart resumes an agent's session. It used to pass the full hive intro
// (about 8 KB) again, so each restart added another copy to the session.

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const loadTs = require('./load-ts.cjs');

const { isHiveIntro, resumePrompt, withResumeIntro, HIVE_INTRO_TAIL, RESUME_NOTE } = loadTs('src/shared/resumeIntro.ts');

const INTRO = [
  'You are "Codex" (codex-abc123), an autonomous agent in a collaborating office of AI agents.',
  'Your private workspace is /h/agents/codex-abc123. The shared hive is /h. Full protocol: /h/PROTOCOL.md.',
  'WORDS: an "agent" is a member of this office.',
  'HIVE PROTOCOL, follow it every task:'
].join('\n') + '\n' + 'x'.repeat(7000);

test('the intro hive.ts builds is the one recognised here', () => {
  const src = readFileSync(join(__dirname, '..', 'src', 'main', 'hive.ts'), 'utf8');
  assert.ok(src.includes('`You are "${meta.name}" (${meta.id})' + HIVE_INTRO_TAIL + '`'));
});

test('the full intro is recognised, other arguments are not', () => {
  assert.equal(isHiveIntro(INTRO), true);
  assert.equal(isHiveIntro('--dangerously-bypass-hook-trust'), false);
  assert.equal(isHiveIntro('You are "Codex" (codex-1), an autonomous agent in a collaborating office of AI agents.'), false);
  assert.equal(isHiveIntro('please check You are "Codex"' + HIVE_INTRO_TAIL + '\nmore'), false);
});

test('the resume prompt keeps who and where, and is short', () => {
  const p = resumePrompt(INTRO);
  assert.ok(p.startsWith(INTRO.split('\n').slice(0, 2).join('\n')));
  assert.ok(p.endsWith(RESUME_NOTE));
  assert.ok(p.length < 600, `resume prompt is ${p.length} chars`);
  assert.equal(isHiveIntro(p), false);
});

test('codex resume argv: only the intro is swapped, order kept', () => {
  const args = ['--dangerously-bypass-hook-trust', '--add-dir', '/h', INTRO];
  const out = ['resume', 'sid-1', ...withResumeIntro(args)];
  assert.deepEqual(out.slice(0, 5), ['resume', 'sid-1', '--dangerously-bypass-hook-trust', '--add-dir', '/h']);
  assert.equal(out[5], resumePrompt(INTRO));
  assert.equal(out.length, 6);
});

test('a flag-form prompt (agy -i) is swapped in place', () => {
  assert.deepEqual(withResumeIntro(['-i', INTRO]), ['-i', resumePrompt(INTRO)]);
});

test('both resume forms in spawnAgent pass their arguments through withResumeIntro', () => {
  const src = readFileSync(join(__dirname, '..', 'src', 'core', 'spawnAgent.ts'), 'utf8');
  assert.ok(src.includes('opts.args = [...withResumeIntro(args), rf, sid]'), 'flag form (--resume <id>)');
  assert.ok(src.includes('opts.args = [rsub, sid, ...withResumeIntro(args)]'), 'subcommand form (codex resume <id>)');
});

test('arguments with no intro come back unchanged', () => {
  const args = ['--model', 'x', 'hello'];
  assert.deepEqual(withResumeIntro(args), args);
});

test('CRLF intro keeps only the two header lines and note with LF separators', () => {
  const crlf = INTRO.replaceAll('\n', '\r\n');
  const expected = [...INTRO.split('\n').slice(0, 2), RESUME_NOTE].join('\n');
  assert.equal(isHiveIntro(crlf), true);
  assert.equal(resumePrompt(crlf), expected);
  assert.deepEqual(withResumeIntro([crlf]), [expected]);
  assert.equal(isHiveIntro(expected), false);
});
