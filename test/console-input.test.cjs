'use strict';

// Which submit keys a console host delivers, and the setting that overrides it (src/shared/consoleInput.ts).

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const {
  CONSOLE_INPUT_RULES,
  CSI_PASSTHROUGH_WINDOWS_BUILD,
  DEFAULT_SUBMIT_KEY_FALLBACK_MODE,
  NO_KEY_REPLACEMENTS,
  consoleInputProfileFor,
  faultKind,
  parseSubmitKeyFallbackMode,
  submitKeyPolicyFor,
  submitKeyPolicyLogEntry,
  windowsBuildOf
} = loadTs('src/shared/consoleInput.ts');
const { CLAUDE_SUBMIT_KEY, PLAIN_RETURN_KEY } = loadTs('src/shared/providerAutomation.ts');

const windowsFacts = (osRelease, usesBundledConpty = false) => ({ platform: 'win32', osRelease, usesBundledConpty });
const WINDOWS_10 = '10.0.19045';
const WINDOWS_11 = '10.0.26300';

test('windowsBuildOf reads the build of an os.release() string and nothing else', () => {
  assert.equal(windowsBuildOf(WINDOWS_10), 19045);
  assert.equal(windowsBuildOf(' 10.0.22631 '), 22631);
  assert.equal(windowsBuildOf('10.0.17763.1'), 17763);
  for (const unreadable of ['', 'abc', '10.0', '10.0.0', 'build 19045', undefined, null]) {
    assert.equal(windowsBuildOf(unreadable), null, String(unreadable));
  }
});

test('the profile of each host: only an old inbox conhost drops CSI u', () => {
  assert.deepEqual(consoleInputProfileFor({ platform: 'darwin', osRelease: '24.1.0', usesBundledConpty: false }),
    { hostKind: 'unix-pty', windowsBuild: null, csiUDelivery: 'delivered', basis: 'no-rule' });
  assert.deepEqual(consoleInputProfileFor({ platform: 'linux', osRelease: null, usesBundledConpty: false }),
    { hostKind: 'unix-pty', windowsBuild: null, csiUDelivery: 'delivered', basis: 'no-rule' });
  assert.deepEqual(consoleInputProfileFor(windowsFacts(WINDOWS_10)),
    { hostKind: 'inbox-conhost', windowsBuild: 19045, csiUDelivery: 'dropped', basis: 'rule' });
  assert.deepEqual(consoleInputProfileFor(windowsFacts(WINDOWS_11)),
    { hostKind: 'inbox-conhost', windowsBuild: 26300, csiUDelivery: 'delivered', basis: 'no-rule' });
  // node-pty's own OpenConsole: no rule is about it, so its build does not matter.
  assert.deepEqual(consoleInputProfileFor(windowsFacts(WINDOWS_10, true)),
    { hostKind: 'bundled-openconsole', windowsBuild: 19045, csiUDelivery: 'delivered', basis: 'no-rule' });
});

test('a Windows build that cannot be read is unknown, and says why', () => {
  assert.deepEqual(consoleInputProfileFor(windowsFacts('not a release')),
    { hostKind: 'inbox-conhost', windowsBuild: null, csiUDelivery: 'unknown', basis: 'build-unreadable' });
  assert.deepEqual(consoleInputProfileFor(windowsFacts(null)),
    { hostKind: 'inbox-conhost', windowsBuild: null, csiUDelivery: 'unknown', basis: 'detect-failed' });
});

test('the rule boundary is build 20348, the first with microsoft/terminal#4856', () => {
  assert.equal(CSI_PASSTHROUGH_WINDOWS_BUILD, 20348);
  assert.equal(consoleInputProfileFor(windowsFacts(`10.0.${CSI_PASSTHROUGH_WINDOWS_BUILD}`)).csiUDelivery, 'delivered');
  assert.equal(consoleInputProfileFor(windowsFacts(`10.0.${CSI_PASSTHROUGH_WINDOWS_BUILD - 1}`)).csiUDelivery, 'dropped');
  assert.ok(CONSOLE_INPUT_RULES.every((rule) => rule.reference), 'every rule names where it comes from');
});

test('rules are data: a new host behaviour is a row, not a branch', () => {
  const rules = [...CONSOLE_INPUT_RULES, { hostKind: 'bundled-openconsole', belowWindowsBuild: 18000, csiUDelivery: 'dropped', reference: 'test row' }];
  assert.equal(consoleInputProfileFor(windowsFacts('10.0.17763', true), rules).csiUDelivery, 'dropped');
  assert.equal(consoleInputProfileFor(windowsFacts(WINDOWS_10, true), rules).csiUDelivery, 'delivered');
  assert.equal(consoleInputProfileFor(windowsFacts(null, true), rules).basis, 'detect-failed');
});

test('parseSubmitKeyFallbackMode is exact, as parseGraphicsMode', () => {
  for (const mode of ['auto', 'on', 'off']) assert.equal(parseSubmitKeyFallbackMode(mode), mode);
  for (const notMode of ['yes', 'ON', ' on', 'true', '1', 1, true, null, undefined, {}, []]) {
    assert.equal(parseSubmitKeyFallbackMode(notMode), null, JSON.stringify(notMode) ?? String(notMode));
  }
});

const dropping = consoleInputProfileFor(windowsFacts(WINDOWS_10));
const delivering = consoleInputProfileFor(windowsFacts(WINDOWS_11));
const unknown = consoleInputProfileFor(windowsFacts(null));

test('auto replaces CSI u with a plain Return only where the host drops it', () => {
  const onWindows10 = submitKeyPolicyFor(dropping, undefined, undefined);
  assert.equal(onWindows10.mode, DEFAULT_SUBMIT_KEY_FALLBACK_MODE);
  assert.equal(onWindows10.modeSource, 'default');
  assert.equal(onWindows10.replaceDropped.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
  assert.equal(onWindows10.replaceDropped.size, 1);
  assert.equal(submitKeyPolicyFor(delivering, undefined, undefined).replaceDropped, NO_KEY_REPLACEMENTS);
  // Unknown is not dropped: a host we cannot read types as before.
  assert.equal(submitKeyPolicyFor(unknown, undefined, undefined).replaceDropped, NO_KEY_REPLACEMENTS);
});

test('on replaces everywhere, off nowhere; the env var wins over config', () => {
  assert.equal(submitKeyPolicyFor(delivering, 'on', undefined).replaceDropped.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
  assert.equal(submitKeyPolicyFor(dropping, 'off', undefined).replaceDropped, NO_KEY_REPLACEMENTS);
  const envWins = submitKeyPolicyFor(dropping, ' OFF ', 'on');
  assert.equal(envWins.mode, 'off');
  assert.equal(envWins.modeSource, 'env');
  const fromConfig = submitKeyPolicyFor(delivering, undefined, 'on');
  assert.equal(fromConfig.mode, 'on');
  assert.equal(fromConfig.modeSource, 'config');
  // An empty env var is not set.
  assert.equal(submitKeyPolicyFor(delivering, '  ', 'on').modeSource, 'config');
});

test('an invalid setting is ignored and said by its source and type, never its text', () => {
  const badEnv = submitKeyPolicyFor(dropping, 'yes please', 'off');
  assert.equal(badEnv.mode, 'off');
  assert.equal(badEnv.modeSource, 'config');
  assert.deepEqual(badEnv.invalidSetting, { source: 'env', valueType: 'string' });
  const badConfig = submitKeyPolicyFor(dropping, undefined, { nested: 'on' });
  assert.equal(badConfig.mode, 'auto');
  assert.deepEqual(badConfig.invalidSetting, { source: 'config', valueType: 'object' });
  assert.deepEqual(submitKeyPolicyFor(dropping, undefined, ['on']).invalidSetting, { source: 'config', valueType: 'array' });
  assert.deepEqual(submitKeyPolicyFor(dropping, undefined, null).invalidSetting, { source: 'config', valueType: 'null' });
  assert.equal(JSON.stringify(submitKeyPolicyLogEntry(badEnv)).includes('yes please'), false);
  assert.equal(submitKeyPolicyFor(dropping, undefined, undefined).invalidSetting, undefined);
});

test('the policy log line names keys, never their bytes', () => {
  const line = submitKeyPolicyLogEntry(submitKeyPolicyFor(dropping, undefined, undefined));
  assert.deepEqual(line, {
    kind: 'submit-key-policy', mode: 'auto', modeSource: 'default', hostKind: 'inbox-conhost', windowsBuild: 19045,
    csiUDelivery: 'dropped', basis: 'rule', replaces: ['csi-u→cr']
  });
  assert.deepEqual(submitKeyPolicyLogEntry(submitKeyPolicyFor(delivering, undefined, undefined)).replaces, []);
  assert.equal(/\x1b|\r/.test(JSON.stringify(line)), false);
});

// #980: every other Windows host presses CSI u first and a plain Return on every later press.

const macProfile = consoleInputProfileFor({ platform: 'darwin', osRelease: '24.1.0', usesBundledConpty: false });
const linuxProfile = consoleInputProfileFor({ platform: 'linux', osRelease: '6.8.0', usesBundledConpty: false });
const bundled = consoleInputProfileFor(windowsFacts(WINDOWS_11, true));

test('auto: a Windows 11 inbox conhost retries CSI u with a plain Return, and replaces nothing', () => {
  const policy = submitKeyPolicyFor(delivering, undefined, undefined);
  assert.equal(policy.replaceDropped, NO_KEY_REPLACEMENTS);
  assert.equal(policy.retryWith.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
  assert.equal(policy.retryWith.size, 1);
  // node-pty's own OpenConsole is Windows too: no rule covers it, so it retries the same way.
  assert.equal(submitKeyPolicyFor(bundled, undefined, undefined).retryWith.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
});

test('auto: a Windows 10 inbox conhost replaces from the first press and retries nothing', () => {
  const policy = submitKeyPolicyFor(dropping, undefined, undefined);
  assert.equal(policy.replaceDropped.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
  assert.equal(policy.retryWith, NO_KEY_REPLACEMENTS);
});

test('auto: a Windows build that cannot be read retries, as Windows 11 does', () => {
  for (const profile of [unknown, consoleInputProfileFor(windowsFacts('not a release'))]) {
    const policy = submitKeyPolicyFor(profile, undefined, undefined);
    assert.equal(policy.replaceDropped, NO_KEY_REPLACEMENTS);
    assert.equal(policy.retryWith.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
  }
});

test('auto: macOS and Linux neither replace nor retry', () => {
  for (const profile of [macProfile, linuxProfile]) {
    const policy = submitKeyPolicyFor(profile, undefined, undefined);
    assert.equal(policy.replaceDropped, NO_KEY_REPLACEMENTS);
    assert.equal(policy.retryWith, NO_KEY_REPLACEMENTS);
  }
});

test('off neither replaces nor retries anywhere; on replaces everywhere and retries nowhere', () => {
  for (const profile of [dropping, delivering, unknown, bundled, macProfile]) {
    const off = submitKeyPolicyFor(profile, 'off', undefined);
    assert.equal(off.replaceDropped, NO_KEY_REPLACEMENTS);
    assert.equal(off.retryWith, NO_KEY_REPLACEMENTS);
    const on = submitKeyPolicyFor(profile, undefined, 'on');
    assert.equal(on.replaceDropped.get(CLAUDE_SUBMIT_KEY), PLAIN_RETURN_KEY);
    assert.equal(on.retryWith, NO_KEY_REPLACEMENTS);
  }
});

test('the policy log line names the retries by key, and only where there are some', () => {
  const line = submitKeyPolicyLogEntry(submitKeyPolicyFor(delivering, undefined, undefined));
  assert.deepEqual(line, {
    kind: 'submit-key-policy', mode: 'auto', modeSource: 'default', hostKind: 'inbox-conhost', windowsBuild: 26300,
    csiUDelivery: 'delivered', basis: 'no-rule', replaces: [], retries: ['csi-u→cr']
  });
  assert.equal(/\x1b|\r/.test(JSON.stringify(line)), false);
  assert.equal('retries' in submitKeyPolicyLogEntry(submitKeyPolicyFor(macProfile, undefined, undefined)), false);
  assert.equal('retries' in submitKeyPolicyLogEntry(submitKeyPolicyFor(dropping, undefined, undefined)), false);
});

test('a config.json that cannot be read: the setting counts as unset, and the policy line says why by kind only', () => {
  for (const facts of [windowsFacts(WINDOWS_10), windowsFacts(WINDOWS_11), { platform: 'darwin', osRelease: '24.1.0', usesBundledConpty: false }]) {
    const profile = consoleInputProfileFor(facts);
    const unread = submitKeyPolicyFor(profile, undefined, undefined, 'EACCES');
    const unset = submitKeyPolicyFor(profile, undefined, undefined);
    // The keys are those of an unset setting, on every host.
    assert.deepEqual({ ...unread, configError: undefined }, { ...unset, configError: undefined });
    assert.equal(unread.modeSource, 'default');
    assert.equal(submitKeyPolicyLogEntry(unread).configError, 'EACCES');
    assert.equal('configError' in submitKeyPolicyLogEntry(unset), false);
  }
});

test('faultKind names a fault by its code, else its class, never its message', () => {
  const coded = new Error('EACCES: permission denied, open C:\\Users\\pam\\config.json');
  coded.code = 'EACCES';
  assert.equal(faultKind(coded), 'EACCES');
  assert.equal(faultKind(new SyntaxError('Unexpected token } in JSON at position 12: {"key":"sk-abc"}')), 'SyntaxError');
  for (const odd of ['a string thrown', 42, null, undefined, { code: 7 }]) assert.equal(faultKind(odd), 'error');
});
