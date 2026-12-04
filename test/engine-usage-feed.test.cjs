'use strict';
// The Command Center card's token count comes from telemetry alone: its
// cold-start snapshot and its `telemetry:event` `usage` pushes. Codex,
// Antigravity and Qwen send no OTel; their readers' samples answered the usage
// seam but never reached a window, so their cards showed 0 tok.
// EngineUsageFeed sends them there too, only for agents telemetry has nothing
// for, so a Claude agent's card is unchanged.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');

const { TelemetryCollector } = loadTs('src/main/telemetry.ts');
const { EngineUsageFeed } = loadTs('src/main/engineUsageFeed.ts');

function tokenBatch(agentId, sessionId, output) {
  return {
    resourceMetrics: [{
      resource: { attributes: [{ key: 'agent.id', value: { stringValue: agentId } }] },
      scopeMetrics: [{
        metrics: [{
          name: 'claude_code.token.usage',
          sum: {
            dataPoints: [{
              asInt: String(output),
              attributes: [
                { key: 'session.id', value: { stringValue: sessionId } },
                { key: 'type', value: { stringValue: 'output' } },
                { key: 'model', value: { stringValue: 'claude-sonnet-5' } }
              ]
            }]
          }
        }]
      }]
    }]
  };
}

async function postMetrics(endpoint, body) {
  const response = await fetch(`${endpoint}/v1/metrics`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  assert.equal(response.status, 200);
  await response.text();
}

function engineSample(agentId, input, output, cacheRead) {
  return { agentId, sessionId: `${agentId}-session`, ts: 1_700_000_000_000, input, output, cacheRead, cacheCreation: 0, model: 'qwen3-coder', usd: 0 };
}

/** A collector and a feed wired as main wires them: one window, one sink. */
async function wired(t) {
  const sent = [];
  const emit = (channel, payload) => sent.push({ channel, payload });
  const telemetry = new TelemetryCollector({ host: '127.0.0.1', port: 0, emit });
  await telemetry.start();
  t.after(() => telemetry.stop());
  const feed = new EngineUsageFeed({ telemetryUsage: (id) => telemetry.getAgentUsage(id), emit });
  return { telemetry, feed, sent, endpoint: telemetry.endpoint() };
}

test('live: an engine sample reaches the windows as a telemetry usage event, and answers the seam', async (t) => {
  const { feed, sent } = await wired(t);
  const s = engineSample('andy', 46701, 5771, 206974);
  feed.ingest(s);
  assert.deepEqual(sent, [{ channel: 'telemetry:event', payload: { kind: 'usage', sample: s } }]);
  assert.equal(feed.getAgentUsage('andy'), s);

  // Each fresh read is pushed again: the card follows the reader.
  const next = engineSample('andy', 50000, 6000, 210000);
  feed.ingest(next);
  assert.equal(sent.length, 2);
  assert.equal(sent[1].payload.sample, next);
  assert.equal(feed.getAgentUsage('andy'), next);
});

test('snapshot: a window that opens later gets the engine sample too, once', async (t) => {
  const { telemetry, feed, endpoint } = await wired(t);
  await postMetrics(endpoint, tokenBatch('claude-1', 'c-session', 900));
  const s = engineSample('andy', 46701, 5771, 206974);
  feed.ingest(s);

  const snap = feed.snapshot(telemetry.snapshot());
  assert.deepEqual(snap.usage.map((u) => u.agentId).sort(), ['andy', 'claude-1']);
  assert.equal(snap.usage.find((u) => u.agentId === 'andy'), s);
  assert.deepEqual(snap.spans, telemetry.snapshot().spans);

  feed.forget('andy');
  assert.deepEqual(feed.snapshot(telemetry.snapshot()).usage.map((u) => u.agentId), ['claude-1']);
  assert.equal(feed.getAgentUsage('andy'), null);
});

test('a Claude agent\'s card is unchanged: its events, snapshot and seam are telemetry\'s alone', async (t) => {
  const { telemetry, feed, sent, endpoint } = await wired(t);
  await postMetrics(endpoint, tokenBatch('claude-1', 'c-session', 900));
  const events = sent.slice();
  assert.equal(events.length, 1);
  assert.equal(events[0].payload.sample.output, 900);

  // The feed adds nothing for it: same snapshot, same seam answer.
  assert.deepEqual(feed.snapshot(telemetry.snapshot()), telemetry.snapshot());
  assert.deepEqual(feed.getAgentUsage('claude-1'), telemetry.getAgentUsage('claude-1'));

  // Even a stray engine sample under the same id is never shown: telemetry wins,
  // so the card cannot switch between two counts.
  feed.ingest(engineSample('claude-1', 1, 1, 1));
  assert.equal(sent.length, 1, 'no event for an agent telemetry has a sample for');
  assert.deepEqual(feed.snapshot(telemetry.snapshot()), telemetry.snapshot());
  assert.equal(feed.getAgentUsage('claude-1').output, 900);

  // And Claude's own pushes go on as before.
  await postMetrics(endpoint, tokenBatch('claude-1', 'c-session', 100));
  assert.equal(sent.length, 2);
  assert.equal(sent[1].payload.sample.output, 1000);
});

test('main routes all three engine readers and the snapshot through the feed', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'main', 'index.ts'), 'utf8');
  for (const name of ['CodexUsageScheduler', 'AgyUsageScheduler', 'QwenUsageScheduler']) {
    assert.match(src, new RegExp(`new ${name}\\(\\{[\\s\\S]*?ingest: \\(sample\\) => engineUsage\\.ingest\\(sample\\)`), name);
  }
  assert.doesNotMatch(src, /engineUsage\.set\(/);
  assert.match(src, /ipcMain\.handle\('telemetry:snapshot', \(\) => engineUsage\.snapshot\(telemetry\.snapshot\(\)\)\)/);
  assert.match(src, /getAgentUsage: \(agentId\) => engineUsage\.getAgentUsage\(agentId\)/);
  assert.match(src, /engineUsage\.forget\(agentId\)/);
  assert.match(src, /new EngineUsageFeed\(\{\s*telemetryUsage: \(agentId\) => telemetry\.getAgentUsage\(agentId\)/);
});
