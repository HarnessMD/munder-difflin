'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { HiveManager } = loadTs('src/main/hive.ts');
const { CircuitBreaker } = loadTs('src/main/breaker.ts');

const AGENT = 'opencode-bridge-test';

/** The plugin as the app writes it for an OpenCode agent. */
async function installedPlugin(t) {
  const hiveHome = fs.mkdtempSync(path.join(os.tmpdir(), 'md opencode bridge-'));
  t.after(() => removeHive(hiveHome));
  const hive = new HiveManager(() => hiveHome);
  const injection = await hive.ensureAgent({ id: AGENT, name: 'OpenCode Bridge Test', provider: 'opencode', cwd: hiveHome });
  const home = injection.env.OPENCODE_CONFIG_DIR;
  assert.ok(home, 'OpenCode config directory should be injected');
  return fs.readFileSync(path.join(home, 'plugins', 'hive-bridge.js'), 'utf8');
}

/** Load the ESM plugin in a VM with a fake socket; returns its hooks and the frames it sent. */
async function loadPlugin(source) {
  const frames = [];
  const net = {
    createConnection(_address, onConnect) {
      process.nextTick(onConnect);
      return { end(data) { frames.push(JSON.parse(String(data).trim())); }, on() { return this; } };
    }
  };
  const mod = { exports: {} };
  const script = source
    .replace("import { createConnection } from 'node:net';", "const { createConnection } = require('node:net');")
    .replace('export const HiveBridge', 'const HiveBridge')
    .replace('export default HiveBridge;', 'module.exports = HiveBridge;');
  vm.runInNewContext(script, {
    module: mod,
    require: (request) => { assert.equal(request, 'node:net'); return net; },
    process: { env: { AGENT_ID: AGENT, HIVE_SOCK: '/tmp/unused.sock' } },
    Buffer
  }, { filename: 'hive-bridge.js', timeout: 1000 });
  const hooks = await mod.exports();
  return { frames, hooks, flush: () => new Promise((resolve) => setImmediate(resolve)) };
}

/** Finish these tool calls in OpenCode's shape, then ask the breaker for its verdict. */
async function verdictAfter(source, calls) {
  const plugin = await loadPlugin(source);
  for (const [i, { tool, args }] of calls.entries()) {
    await plugin.hooks['tool.execute.after'](
      { tool, sessionID: 'ses_1', callID: `call_${i}`, args },
      { title: tool, output: 'ok', metadata: {} }
    );
  }
  await plugin.flush();
  const breaker = new CircuitBreaker(() => ({
    enabled: true, hardStop: false, repeatedToolLimit: 8, errorStormLimit: 5, tokenVelocityPerMin: 60_000
  }));
  for (const f of plugin.frames) breaker.recordToolUse(f.agent_id, f.tool_name, f.tool_input);
  const { state } = breaker.tick([{ agentId: AGENT, sample: null, progressing: true }], Date.now())[0];
  return { frames: plugin.frames, state };
}

test('OpenCode bridge tells the breaker which call ran', async (t) => {
  const source = await installedPlugin(t);

  await t.test('eight reads of different files stay healthy', async () => {
    const calls = Array.from({ length: 8 }, (_, i) => ({ tool: 'read', args: { filePath: `/work/file-${i}.md` } }));
    const { frames, state } = await verdictAfter(source, calls);
    assert.equal(frames.length, 8);
    assert.equal(state.level, 'healthy', state.reason);
  });

  await t.test('eight reads of the same file still trip the loop check', async () => {
    const calls = Array.from({ length: 8 }, () => ({ tool: 'read', args: { filePath: '/work/same.md' } }));
    const { state } = await verdictAfter(source, calls);
    assert.equal(state.level, 'steering');
    assert.match(state.reason, /looping/);
  });

  await t.test('a very large write still arrives, under the frame limit', async () => {
    const { frames } = await verdictAfter(source, [{ tool: 'write', args: { filePath: '/work/big', content: 'x'.repeat(400 * 1024) } }]);
    assert.equal(frames.length, 1);
    assert.equal(frames[0].tool_name, 'write');
    assert.ok(Buffer.byteLength(JSON.stringify(frames[0])) < 256 * 1024);
  });
});
