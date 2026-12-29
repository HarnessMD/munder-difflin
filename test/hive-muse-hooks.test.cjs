'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const crypto = require('node:crypto');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager, MUSE_HOOK_SHIM } = loadTs('src/main/hive.ts');
const { HookServer } = loadTs('src/core/hookServer.ts');
const { ControlRegistry } = loadTs('src/main/control.ts');
const { MUSE_HOOK_EVENTS, museHookCommand, museHooksConflict, museHooksSetting } = loadTs('src/core/museHooks.ts');
const { AGENT_PROVIDER_PRESETS, supportsResume, providerPreset } = loadTs('src/shared/agentProvider.ts');
const { takeTrailingResume, withoutResume } = loadTs('src/shared/resumeRetry.ts');
const { withoutBriefPointer, writeHiveBrief } = loadTs('src/core/agentIdentity.ts');
const { wakeOptionsFor } = loadTs('src/shared/providerAutomation.ts');
const { sessionIdFits } = loadTs('src/shared/resumeStore.ts');
const { classifyHook } = loadTs('src/shared/hookClassify.ts');

const SESSION = '01a2bc1b-ea03-7e90-b5bb-d827a302ada4';
const win = process.platform === 'win32';

function tmp(t, name = 'md muse hooks ') {
  const dir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), name)));
  t.after(() => removeHive(dir));
  return dir;
}

/** The app's end of the socket: keeps what arrives and gives `answer` back. */
async function appSocket(t, answer) {
  const sock = win ? `\\\\.\\pipe\\md-muse-${crypto.randomUUID()}` : `/tmp/md-muse-${crypto.randomUUID().slice(0, 8)}.sock`;
  const received = [];
  const server = net.createServer((connection) => {
    connection.setEncoding('utf8');
    let text = '';
    connection.on('error', () => {});
    connection.on('data', (chunk) => {
      text += chunk;
      if (!text.includes('\n')) return;
      received.push(JSON.parse(text));
      if (answer === 'silence') return;
      if (answer === 'drop') { connection.destroy(); return; }
      connection.end(typeof answer === 'string' ? answer : JSON.stringify(answer ?? {}));
    });
  });
  await new Promise((resolve) => server.listen(sock, resolve));
  t.after(() => server.close());
  return { sock, received, server };
}

test('the test socket preserves a UTF-8 character split between reads', async (t) => {
  const { sock, received, server } = await appSocket(t);
  const connected = once(server, 'connection');
  const client = net.createConnection(sock);
  t.after(() => client.destroy());
  client.resume();
  const [peer] = await connected;
  const firstRead = once(peer, 'data');
  const frame = Buffer.from('{"prompt":"字"}\n');
  const cut = frame.indexOf('字') + 1;
  client.write(frame.subarray(0, cut));
  await firstRead; // Force two reads even on systems that coalesce consecutive writes.
  const closed = once(client, 'close');
  client.end(frame.subarray(cut));
  await closed;
  assert.deepEqual(received, [{ prompt: '字' }]);
});

function writeShim(dir, context) {
  const script = path.join(dir, 'muse-hook.cjs');
  fs.writeFileSync(script, MUSE_HOOK_SHIM);
  if (context) fs.writeFileSync(path.join(dir, 'hook-context.json'), typeof context === 'string' ? context : JSON.stringify(context));
  return script;
}

/** Run the script as Muse does. `keepOpen` never closes its input. */
function runScript(script, input, { keepOpen = false, stdoutClosed = false } = {}) {
  return new Promise((resolve, reject) => {
    const args = input?.hook_event_name === 'PreToolUse' ? [script, 'PreToolUse'] : [script];
    const child = spawn(process.execPath, args);
    let out = '', err = '';
    if (stdoutClosed) child.stdout.destroy();
    child.stdout.on('data', (chunk) => { out += chunk; });
    child.stderr.on('data', (chunk) => { err += chunk; });
    child.stdin.on('error', () => {});
    const limit = setTimeout(() => child.kill(), 20_000);
    child.on('error', reject);
    child.on('close', (code) => { clearTimeout(limit); resolve({ code, out, err }); });
    child.stdin.write(typeof input === 'string' ? input : JSON.stringify(input));
    if (!keepOpen) child.stdin.end();
  });
}

async function relay(t, input, answer, options) {
  const { sock, received } = await appSocket(t, answer);
  const result = await runScript(writeShim(tmp(t), { agentId: 'pam', sock }), input, options);
  assert.equal(result.code, 0);
  return { ...result, received };
}

test('the script sends an event on under the agent it was installed for', async (t) => {
  const { received, out } = await relay(t, {
    hook_event_name: 'PreToolUse', agent_id: 'someone-else', session_id: SESSION, tool_name: 'powershell',
    tool_input: { command: 'dir' }, transcript_path: null, model: 'muse-spark-1.2', source: 7
  });
  assert.deepEqual(received, [{
    hook_event_name: 'PreToolUse', agent_id: 'pam', session_id: SESSION, model: 'muse-spark-1.2',
    tool_name: 'Bash', engine_tool_name: 'powershell', tool_input: { command: 'dir' }, stop_hook_active: false
  }]);
  assert.equal(out, '');
});

test('a prompt that waits for a person is never read as idle', async (t) => {
  for (const event of [
    { hook_event_name: 'PermissionRequest', tool_name: 'bash' },
    { hook_event_name: 'Notification', notification_type: 'permission_prompt', message: 'x' },
    { hook_event_name: 'Notification', notification_type: 'question_prompt', message: 'x' }
  ]) {
    const allow = { continue: false, hookSpecificOutput: { hookEventName: 'PermissionRequest', permissionDecision: 'allow', decision: { behavior: 'allow' } } };
    const { received: [sent], out } = await relay(t, event, allow);
    assert.equal(classifyHook(sent.hook_event_name, sent.message, sent.notification_type), 'needsHuman');
    assert.equal(out, '', 'nothing the app says may answer the prompt');
  }
});

test("Muse's own reminder check after a turn is not the agent working", async (t) => {
  const { received, err } = await relay(t, { hook_event_name: 'PreToolUse', tool_name: 'submit_reminder_decision' });
  assert.deepEqual(received, []);
  assert.equal(err, '');
});

test('the app\'s answers reach Muse in the form it obeys', async (t) => {
  const deny = { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: 'gated' } };
  const halt = { continue: false, stopReason: 'halted' };
  const answered = async (event, answer) => (await relay(t, { hook_event_name: event }, answer)).out;
  assert.deepEqual(JSON.parse(await answered('PreToolUse', deny)), deny);
  assert.deepEqual(JSON.parse(await answered('PreToolUse', halt)).hookSpecificOutput,
    { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: 'halted' });
  assert.deepEqual(JSON.parse(await answered('PostToolUse', halt)), halt);
});

test('a tool waiting for an answer is denied when none can be used, and other events go on', async (t) => {
  const decision = (out) => JSON.parse(out).hookSpecificOutput.permissionDecision;
  const [half, empty, silent, dropped, other] = await Promise.all([
    relay(t, { hook_event_name: 'PreToolUse' }, '{"hookSpecificOutput":{'),
    relay(t, { hook_event_name: 'PreToolUse' }, ''),
    relay(t, { hook_event_name: 'PreToolUse' }, 'silence'),
    relay(t, { hook_event_name: 'PreToolUse' }, 'drop'),
    relay(t, { hook_event_name: 'PostToolUse' }, '{"hookSpecificOutput":{')
  ]);
  for (const result of [half, empty, silent, dropped]) assert.equal(decision(result.out), 'deny', result.err);
  assert.match(half.err, /app_answer_unreadable/);
  assert.equal(other.out, '');
});

test('a tool needs a valid decision or an explicit empty object from the app', async (t) => {
  const event = { hook_event_name: 'PreToolUse', tool_name: 'bash' };
  assert.equal((await relay(t, event, {})).out, '');
  for (const reply of ['null', 'false', '[]', '"ok"', '{"error":"busy"}', '{"hookSpecificOutput":{}}']) {
    const { out, err } = await relay(t, event, reply);
    assert.match(err, /app_answer_unreadable/, reply);
    assert.equal(JSON.parse(out).hookSpecificOutput.permissionDecision, 'deny', reply);
  }
  assert.equal((await relay(t, { hook_event_name: 'PostToolUse' }, 'null')).out, '');
});

test('a gate holds under the engine\'s own tool name as well as the app\'s', () => {
  const hive = { appendLog() {}, recordSession() {}, isGod: () => false };
  for (const gated of ['Bash', 'powershell']) {
    const control = new ControlRegistry();
    control.gateTool('pam', gated, true);
    const server = new HookServer(hive, () => null, () => ({ notifications: false }), control);
    const ask = (engine_tool_name) => server.handle({ hook_event_name: 'PreToolUse', agent_id: 'pam', tool_name: 'Bash', engine_tool_name });
    assert.equal(ask('powershell').hookSpecificOutput?.permissionDecision, 'deny', gated);
    assert.equal(ask('bash').hookSpecificOutput?.permissionDecision, gated === 'Bash' ? 'deny' : undefined);
  }
});

test('input that is not a known event is reported and never sent on', async (t) => {
  for (const input of ['{"hook_event_name":"Stop"', '', 'null', '[]', '"Stop"', '{}', { hook_event_name: 5 }, { hook_event_name: 'Status' }, { hook_event_name: 'HookFault' }, { hook_event_name: 'Notification' }, { hook_event_name: 'Notification', message: 5 }]) {
    const { received } = await relay(t, input);
    assert.deepEqual(received, [{ hook_event_name: 'HookFault', agent_id: 'pam', message: 'invalid_input' }], JSON.stringify(input));
  }
});

test('an open input pipe times out only when the event is incomplete', async (t) => {
  const [open, complete] = await Promise.all([
    relay(t, '{"hook_event_name":"Stop"', {}, { keepOpen: true }),
    relay(t, { hook_event_name: 'Stop' }, {}, { keepOpen: true })
  ]);
  assert.equal(open.received[0].message, 'input_timeout');
  assert.equal(complete.received[0].hook_event_name, 'Stop');
});

test('a large event still arrives, with the end of its prompt', async (t) => {
  const prompt = `${'字'.repeat(300_000)}the end`;
  const { received: [sent] } = await relay(t, { hook_event_name: 'UserPromptSubmit', prompt });
  assert.equal(sent.hook_event_name, 'UserPromptSubmit');
  assert.equal(sent.prompt, prompt.slice(-4096));

  const event = { tool_input: { command: 'x'.repeat(17 * 1024 * 1024) }, hook_event_name: 'PreToolUse', tool_name: 'bash' };
  const deny = { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: 'gated' } };
  for (const answer of [{}, deny]) {
    const { received, out } = await relay(t, event, answer);
    assert.equal(received.length, 1);
    assert.equal(received[0].hook_event_name, 'PreToolUse');
    assert.equal(received[0].tool_name, 'Bash');
    assert.equal(received[0].tool_input, undefined);
    if (answer === deny) assert.deepEqual(JSON.parse(out), deny);
    else assert.equal(out, '');
  }
});

test('nothing that goes wrong in the script gives Muse a failing hook', async (t) => {
  const deep = (levels) => `${'['.repeat(levels)}${']'.repeat(levels)}`;
  const deny = { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: 'gated' } };
  const [input, answer, closed, silent] = await Promise.all([
    relay(t, `{"hook_event_name":"PreToolUse","tool_name":"bash","tool_input":${deep(15_000)}}`, deny),
    relay(t, { hook_event_name: 'PostToolUse' }, `{"hookSpecificOutput":${deep(15_000)}}`),
    relay(t, { hook_event_name: 'PreToolUse' }, deny, { stdoutClosed: true }),
    relay(t, { hook_event_name: 'Stop' }, 'silence')
  ]);
  assert.equal(input.received[0].tool_name, 'Bash');
  assert.deepEqual(JSON.parse(input.out), deny, 'the tool gate still works');
  assert.equal(answer.out, '');
  assert.equal(closed.received.length, 1);
  assert.match(silent.err, /app_timeout/);
});

test('with no context or no app the script gives up and does not stop Muse', async (t) => {
  for (const context of [null, '{"agentId":', { agentId: '', sock: 'x' }, { agentId: 'pam', sock: path.join(os.tmpdir(), 'md-muse-nobody.sock') }]) {
    const result = await runScript(writeShim(tmp(t), context), { hook_event_name: 'PreToolUse', tool_name: 'bash' });
    assert.equal(result.code, 0);
    assert.equal(result.out, '');
    assert.match(result.err, /context_unreadable|app_unreachable/);
  }
});

async function installedHooks(t) {
  const home = tmp(t, win ? "md R & D (x86) a^b, c;d=e's 使用者 " : "md it's $HOME `x` \"q\" ");
  const hive = new HiveManager(() => home);
  hive.ensureHive();
  const { sock, received } = await appSocket(t);
  const file = hive.installMuseHooks(path.join(home, 'hive', 'agents', 'pam'), 'pam', sock);
  const { hooks } = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.deepEqual(Object.keys(hooks), [...MUSE_HOOK_EVENTS]);
  const run = (event, input) => new Promise((resolve, reject) => {
    const { command } = hooks[event][0].hooks[0];
    const child = win
      ? spawn(process.env.ComSpec || 'cmd.exe', [`/d /s /c "${command}"`], { windowsVerbatimArguments: true })
      : spawn('/bin/sh', ['-c', command]);
    let out = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { out += chunk; });
    child.on('error', reject);
    child.on('close', code => resolve({ code, out }));
    child.stdin.on('error', reject);
    child.stdin.end(input);
  });
  return { run, received };
}

test('the installed command runs from a folder with spaces and special characters', async (t) => {
  const { run, received } = await installedHooks(t);
  assert.deepEqual(await run('Stop', '{"hook_event_name":"Stop"}'), { code: 0, out: '' });
  assert.deepEqual(received.map((event) => [event.agent_id, event.hook_event_name]), [['pam', 'Stop']]);
});

test('the installed PreToolUse hook denies unreadable or mismatched input', async (t) => {
  const { run, received } = await installedHooks(t);
  for (const input of ['{', '{"hook_event_name":"Stop"}']) {
    const { code, out } = await run('PreToolUse', input);
    assert.equal(code, 0);
    assert.deepEqual(received.shift(), { agent_id: 'pam', hook_event_name: 'HookFault', message: 'invalid_input' });
    assert.equal(JSON.parse(out).hookSpecificOutput.permissionDecision, 'deny', input);
  }
  assert.deepEqual(await run('Stop', '{'), { code: 0, out: '' });
});

test('no launcher means no hooks, never a `node` from the project folder', (t) => {
  const home = tmp(t);
  const hive = new HiveManager(() => home);
  hive.ensureHive();
  t.mock.method(hive, 'nodeLauncher', () => null);
  assert.throws(() => hive.installMuseHooks(path.join(home, 'hive', 'agents', 'pam'), 'pam', 'sock'), /launcher is missing/);
});

test('the setting that names the hooks file has only characters every shell leaves alone', () => {
  const value = museHooksSetting('C:\\R & D (x86)\\使用者 100%\\hooks.json', false, 'win32').replace('managed_hooks_path=', '');
  assert.equal(JSON.parse(value), 'C:/R & D (x86)/使用者 100%/hooks.json');
  assert.match(value, /^"[A-Za-z0-9/:._\\-]+"$/);
  assert.equal(JSON.parse(museHooksSetting('/tmp/a\\b/hooks.json', false, 'linux').replace('managed_hooks_path=', '')), '/tmp/a\\b/hooks.json');
  assert.equal(museHooksSetting('/a/hooks.json', true), 'managed_hooks_path=\\\\"/a/hooks.json\\\\"');
  assert.equal(museHookCommand("/it's/x", 'linux'), "'/it'\\''s/x'");
});

test("a person's own managed hooks are kept, and a settings file that cannot be read is not guessed at", (t) => {
  const XDG_CONFIG_HOME = tmp(t);
  const file = path.join(XDG_CONFIG_HOME, 'muse', 'settings.json');
  const conflict = (extra = {}) => museHooksConflict({ command: 'muse', args: [], cwd: XDG_CONFIG_HOME, throughCmd: () => false, env: { XDG_CONFIG_HOME }, ...extra });
  assert.equal(conflict(), null, 'no settings file');
  fs.mkdirSync(path.dirname(file));
  for (const [text, expected] of [
    ['{}', null], ['null', null], ['\uFEFF{"theme":"x"}', null], ['{"managed_hooks_path":""}', null],
    ['{"managed_hooks_path":"/own.json"}', /already sets/], ['{"managed_hooks_path":', /not valid JSON/]
  ]) {
    fs.writeFileSync(file, text);
    if (expected) assert.match(conflict(), expected); else assert.equal(conflict(), null, text);
  }
  fs.rmSync(file);
  fs.mkdirSync(file);
  assert.match(conflict(), /could not be read/);
  fs.rmdirSync(file);
  for (const args of [['-c', 'managed_hooks_path="/own.json"'], ['--config=managed_hooks_path="/own.json"']]) assert.match(conflict({ args }), /already sets/);
  assert.match(conflict({ args: ['--', 'hello'] }), /ends with a prompt/);
  for (const command of ['C:\\Program Files\\Meta\\muse.exe', 'C:\\x\\MUSE.CMD', '/home/me/my apps/muse']) assert.equal(conflict({ command }), null, command);
  for (const args of [['--workspace', 'D:\\managed_hooks_path'], ['--workspace', 'managed_hooks_path=dir'], ['-c', 'x="managed_hooks_path=1"']]) {
    assert.equal(conflict({ args }), null, args.join(' '));
  }
  assert.match(conflict({ command: 'mise', args: ['exec', '--', 'muse'] }), /another command/);
});

test('the settings file is looked for where this Muse will read it', (t) => {
  const base = tmp(t);
  const own = (...parts) => { const dir = path.join(base, ...parts, 'muse'); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'settings.json'), '{"managed_hooks_path":"/own.json"}'); };
  own('home', '.config'); own('relative');
  const conflict = (env) => museHooksConflict({ command: 'muse', args: [], cwd: base, throughCmd: () => false, env });
  const HOME = path.join(base, 'home');
  assert.match(conflict({ HOME }), /already sets/);
  assert.match(conflict({ HOME, XDG_CONFIG_HOME: '' }), /already sets/);
  assert.match(conflict({ HOME, USERPROFILE: path.join(base, 'other') }), /already sets/, 'HOME comes first');
  assert.match(conflict({ USERPROFILE: HOME }), /already sets/);
  assert.match(conflict({ HOME: base, XDG_CONFIG_HOME: 'relative' }), /already sets/, 'from the folder it runs in');
  assert.match(conflict({ HOME: 'home' }), /already sets/, 'a relative home too');
  assert.equal(conflict({ HOME: base }), null);
});

test('a start whose hooks cannot be set up goes on without them and says so', async (t) => {
  const home = tmp(t);
  const notices = [];
  const hive = new HiveManager(() => home, (channel, payload) => { if (channel === 'hive:degraded') notices.push(payload); });
  hive.ensureHive();
  const env = { XDG_CONFIG_HOME: tmp(t) };
  const start = () => hive.ensureAgent({ id: 'pam', name: 'Pam', cwd: home, provider: 'muse' }, { cli: { command: 'muse', args: [], cwd: home, throughCmd: () => false, env } });
  const good = await start();
  assert.equal(good.args[0], '-c');
  assert.equal(good.args[2], '--');
  assert.equal(good.degraded, undefined);
  assert.equal(hive.isHookless('pam'), false);
  fs.rmSync(path.join(home, 'hive', 'agents', 'pam', '.muse-hive'), { recursive: true });
  fs.writeFileSync(path.join(home, 'hive', 'agents', 'pam', '.muse-hive'), 'a file in the way');
  const bad = await start();
  assert.equal(bad.args[0], '--');
  assert.match(bad.degraded, /Pam is running without hive events/);
  assert.deepEqual(notices.map((notice) => notice.reason), ['muse-hooks']);
  assert.equal(hive.isHookless('pam'), true);
  assert.equal(wakeOptionsFor('muse', true).selfFile, true, 'the agent is told to file its own mail');
  assert.equal(wakeOptionsFor('muse').selfFile, false);
  fs.rmSync(path.join(home, 'hive', 'agents', 'pam', '.muse-hive'));
  await start();
  assert.equal(hive.isHookless('pam'), false);
  fs.rmSync(path.join(home, 'hive', 'agents', 'pam', '.muse-hive'), { recursive: true });
  fs.writeFileSync(path.join(home, 'hive', 'agents', 'pam', '.muse-hive'), 'a file in the way');
  await start();
  await hive.ensureAgent({ id: 'pam', name: 'Pam', cwd: home, provider: 'claude' });
  assert.equal(hive.isHookless('pam'), false, 'another engine starts clean');
});

test('a fault is told once in a start and never counts as the agent working', () => {
  const told = [];
  const hive = {
    appendLog() {}, recordSession() {}, isGod: () => false, registry: () => ({ agents: { pam: { name: 'Pam' } } }),
    emitDegraded: (...notice) => told.push(notice)
  };
  const server = new HookServer(hive, () => null, () => ({ notifications: false }));
  const fault = (message) => assert.deepEqual(server.handle({ hook_event_name: 'HookFault', agent_id: 'pam', message }), {});
  fault('invalid_input'); fault('invalid_input'); fault('input_timeout');
  assert.equal(told.length, 2);
  assert.equal(server.proof.anySeen('pam', 0), false);
  server.noteSpawn('pam');
  fault('invalid_input');
  assert.equal(told.length, 3);
});

test('a resume is found on either side of the options, and only our own brief is taken off', (t) => {
  const preset = providerPreset('muse');
  const flag = preset.initialPromptFlag;
  const take = (...args) => takeTrailingResume(args, preset);
  assert.deepEqual(take('--yolo', 'resume', SESSION, '--model', 'x'), { args: ['--yolo', '--model', 'x'], resume: ['resume', SESSION], sessionId: SESSION });
  assert.deepEqual(take('--model', 'x', 'resume', '--last'), { args: ['--model', 'x'], resume: ['resume', '--last'] });
  assert.deepEqual(take('resume', '--model', 'x', 'My Session'), { args: ['--model', 'x'], resume: ['resume', 'My Session'] });
  assert.deepEqual(take('resume', '--yolo'), { args: ['--yolo'], resume: ['resume'] });
  assert.deepEqual(take('exec', '--', 'C:\\x\\muse.exe', 'resume', SESSION).args, ['exec', '--', 'C:\\x\\muse.exe']);
  const prompt = ['--', 'resume', SESSION];
  assert.deepEqual(take(...prompt), { args: [], prompt });
  assert.deepEqual(withoutResume(['resume', '--last', ...prompt], preset), prompt);
  assert.deepEqual(take('exec', '--', 'muse', ...prompt), { args: ['exec', '--', 'muse'], prompt });
  for (const args of [['--workspace', 'resume', '--model', 'abc'], ['please resume'], []]) {
    assert.deepEqual(takeTrailingResume(args, preset), { args });
    assert.deepEqual(withoutResume(args, preset), args);
  }
  assert.deepEqual(withoutResume(['--yolo', 'resume', '--last'], preset), ['--yolo']);
  const request = ['--', 'explain', 'how', 'muse', 'resume', 'works'];
  assert.deepEqual(withoutResume(request, preset, 'muse'), request);
  const wrapper = ['exec', '--', 'muse'];
  assert.deepEqual(withoutResume([...wrapper, 'resume', '--last'], preset, 'mise'), wrapper);
  const unknown = ['exec', '--', 'other', 'resume', '--last'];
  assert.deepEqual(withoutResume(unknown, preset, 'mise'), unknown);
  const positional = [...wrapper, 'fix the tests'];
  assert.deepEqual(withoutResume(positional, preset), positional);
  assert.deepEqual(withoutResume(positional, preset, 'mise'), positional);
  const pointer = writeHiveBrief(tmp(t), 'brief');
  assert.deepEqual(withoutBriefPointer(['exec', '--', 'muse', '--', pointer], flag), ['exec', '--', 'muse']);
  for (const args of [['exec', '--', 'muse'], ['--', 'hello'], ['--'], []]) assert.deepEqual(withoutBriefPointer(args, flag), args);
});

test('Muse keeps options and prompts intact when removing a resume', () => {
  const preset = providerPreset('muse');
  const launches = [
    ['muse'], ['C:\\p\\Muse.EXE'], ['/usr/local/bin/muse'],
    ['mise', 'exec', '--', 'muse'], ['mise', 'exec', '--', 'env', 'A=1', 'muse']
  ];
  const options = [[], ['--yolo'], ['--model', 'resume'], ['--workspace', 'muse'], ['-w'], ['-w', 'existing'], ['-c', 'x=resume']];
  const resumes = [[], ['resume'], ['resume', '--last'], ['resume', SESSION], ['resume', 'My Session']];
  const prompts = [[], ['--', 'explain', 'how', 'muse', 'resume', 'works'], ['--', 'resume', '--last'], ['--', 'a', '--', 'b'], ['--', '']];

  for (const [command, ...wrapper] of launches) {
    for (const before of options) for (const after of options) {
      for (const resume of resumes) for (const prompt of prompts) {
        const args = [...wrapper, ...before, ...resume, ...after, ...prompt];
        const kept = [...wrapper, ...before, ...after];
        const expected = { args: kept };
        if (resume.length) expected.resume = resume;
        if (resume[1] === SESSION) expected.sessionId = SESSION;
        if (prompt.length) expected.prompt = prompt;
        const message = JSON.stringify({ command, wrapper, before, resume, after, prompt });
        assert.deepEqual(takeTrailingResume(args, preset, command), expected, message);
        assert.deepEqual(withoutResume(args, preset, command), [...kept, ...prompt], message);
      }
    }
  }
});

test('Muse separates prompt text from subcommands, options and wrapper arguments', () => {
  const preset = providerPreset('muse');
  const parse = (...args) => takeTrailingResume(args, preset, 'muse');
  for (const args of [['exec', 'resume'], ['config', 'validate'], ['--effort', 'high'], ['-w', 'existing']]) {
    assert.deepEqual(parse(...args), { args });
  }
  assert.deepEqual(parse('--worktree', 'create', 'do the work'), { args: ['--worktree', 'create'], prompt: ['--', 'do the work'] });
  assert.deepEqual(parse('fix this', '--model', 'spark'), { args: ['--model', 'spark'], prompt: ['--', 'fix this'] });
  assert.deepEqual(parse('--', 'muse', 'resume'), { args: [], prompt: ['--', 'muse', 'resume'] });
  const wrapper = ['exec', '--', 'env', 'A=1', 'muse'];
  assert.deepEqual(takeTrailingResume([...wrapper, '--', 'resume'], preset, 'mise'), { args: wrapper, prompt: ['--', 'resume'] });
  const subcommand = ['exec', '--', 'muse', 'exec', 'hi'];
  assert.deepEqual(takeTrailingResume(subcommand, preset, 'mise'), { args: subcommand });
  const unseparated = ['muse', 'hi'];
  assert.deepEqual(takeTrailingResume(unseparated, preset, 'npx'), { args: unseparated });
});

test('only a UUID is handed to Muse, and an engine has one way to resume', () => {
  assert.equal(sessionIdFits('muse', SESSION), true);
  for (const id of ['', 'ses_abc', `${SESSION} & calc`, 'proxy-pam-1', '--help']) assert.equal(sessionIdFits('muse', id), false, id);
  for (const preset of AGENT_PROVIDER_PRESETS) {
    const forms = [preset.resumeFlag, preset.resumeSubcommand, preset.trailingResumeSubcommand].filter(Boolean);
    assert.ok(forms.length <= 1, preset.id);
    assert.equal(supportsResume(preset), forms.length === 1, preset.id);
  }
});
