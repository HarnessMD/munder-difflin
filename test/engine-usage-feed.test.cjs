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
  const feed = new EngineUsageFeed({ telemetryUsage: (id) => telemetry.getAgentUsage(id), telemetryLive: (id) => telemetry.getLiveUsage(id), emit });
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
  assert.match(src, /new EngineUsageFeed\(\{\s*telemetryUsage: \(agentId\) => telemetry\.getAgentUsage\(agentId\),\s*telemetryLive: \(agentId\) => telemetry\.getLiveUsage\(agentId\)/);
});

test('telemetry that arrives after an engine sample takes over, and forget leaves nothing behind', async (t) => {
  const { telemetry, feed, sent, endpoint } = await wired(t);
  const s = engineSample('q1', 2426, 174, 15872);
  feed.ingest(s);
  assert.equal(sent.length, 1, 'the engine sample is shown while telemetry has none');

  // Telemetry for the same agent arrives later: the card switches to it once.
  await postMetrics(endpoint, tokenBatch('q1', 'otel-session', 900));
  assert.equal(sent.length, 2);
  assert.equal(sent[1].payload.sample.output, 900);

  // Later engine samples are kept but never shown, so the card cannot switch back.
  feed.ingest(engineSample('q1', 5000, 300, 20000));
  assert.equal(sent.length, 2, 'no event once telemetry has a sample');
  assert.deepEqual(feed.snapshot(telemetry.snapshot()).usage.map((u) => [u.agentId, u.output]), [['q1', 900]]);
  assert.equal(feed.getAgentUsage('q1').output, 900);

  // Teardown forgets both, in main's order: nothing is left for the snapshot or the seam.
  telemetry.forgetAgent('q1');
  feed.forget('q1');
  assert.deepEqual(feed.snapshot(telemetry.snapshot()).usage, []);
  assert.equal(feed.getAgentUsage('q1'), null);
});

test('the fleet rate never goes negative when an engine session starts again from zero', () => {
  const { tokensPerMinute } = loadTs('src/renderer/src/hooks/useTelemetry.ts');
  // Andy's card was at 18.5K; after /clear the new session's first sample is 500.
  assert.equal(tokensPerMinute({ firstTs: 0, firstTotal: 18472, lastTs: 120_000, lastTotal: 500 }), 0);
  // A growing total keeps its rate: 2,000 tokens over one minute.
  assert.equal(tokensPerMinute({ firstTs: 0, firstTotal: 1000, lastTs: 60_000, lastTotal: 3000 }), 2000);
  // Two pushes in the same instant still divide by at least one second.
  assert.equal(tokensPerMinute({ firstTs: 5, firstTotal: 0, lastTs: 5, lastTotal: 10 }), 600);

  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'renderer', 'src', 'hooks', 'useTelemetry.ts'), 'utf8');
  assert.match(src, /const perMin = tokensPerMinute\(r\);/, 'the fleet hook uses the clamped rate');
});

test('after an engine session restarts from zero, the fleet rate is the new session\'s at once', () => {
  const { foldRate, tokensPerMinute } = loadTs('src/renderer/src/hooks/useTelemetry.ts');
  let r = foldRate(undefined, 18472, 0);
  r = foldRate(r, 20472, 60_000);
  assert.equal(tokensPerMinute(r), 2000);
  // /clear: the new session's first sample is 500, then 2,500 a minute later.
  r = foldRate(r, 500, 120_000);
  r = foldRate(r, 2500, 180_000);
  assert.equal(tokensPerMinute(r), 2000, 'the new session\'s own rate, not 0 until it passes 18.5K');
  // A growing total (Claude's) keeps its first push as the baseline.
  let c = foldRate(undefined, 1000, 0);
  c = foldRate(c, 2000, 60_000);
  c = foldRate(c, 4000, 120_000);
  assert.equal(c.firstTs, 0);
  assert.equal(tokensPerMinute(c), 1500);
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'renderer', 'src', 'hooks', 'useTelemetry.ts'), 'utf8');
  assert.match(src, /const r = foldRate\(before, totalTokens\(s\), s\.ts, s\.runStart\);/, 'the fleet hook folds through foldRate, with the run');
});

test('a resumed Qwen run that starts above the old total starts the fleet rate afresh', () => {
  const { foldRate, tokensPerMinute } = loadTs('src/renderer/src/hooks/useTelemetry.ts');
  let r = foldRate(undefined, 10000, 0, 1000);
  r = foldRate(r, 11000, 60_000, 1000);
  assert.equal(tokensPerMinute(r), 1000);
  // Restart & Continue: the resumed run (new runStart) has already used 12k at its first push.
  r = foldRate(r, 12000, 120_000, 2000);
  assert.equal(r.deltas.at(-1), 12000, 'the sparkline shows the new run\'s tokens, not 12k less 11k');
  r = foldRate(r, 14000, 180_000, 2000);
  assert.equal(tokensPerMinute(r), 2000, 'the new run\'s own rate, not averaged across the gap');
  // A drop with no runStart (Codex, agy) still restarts, and its first push counts in full too.
  let c = foldRate(undefined, 5000, 0);
  c = foldRate(c, 300, 60_000);
  assert.equal(c.deltas.at(-1), 300);
  assert.equal(c.firstTotal, 300);
  // Claude: no runStart, a growing total: one rate from its first push.
  let k = foldRate(undefined, 1000, 0);
  k = foldRate(k, 3000, 60_000);
  k = foldRate(k, 5000, 120_000);
  assert.equal(k.firstTs, 0);
  assert.deepEqual(k.deltas, [2000, 2000]);
  assert.equal(tokensPerMinute(k), 2000);
});

test('ingest and snapshot never reach telemetry\'s file fallbacks; the seam still does', async (t) => {
  // getAgentUsage falls back to Grok's usage.json and Claude's transcript (synchronous reads
  // on the main thread) for an agent with no live OTel: every engine agent.
  let lookups = 0;
  const sent = [];
  const emit = (channel, payload) => sent.push({ channel, payload });
  const telemetry = new TelemetryCollector({
    host: '127.0.0.1', port: 0, emit,
    resolveCwd: () => { lookups++; return null; },
    resolveSessionId: () => { lookups++; return undefined; }
  });
  await telemetry.start();
  t.after(() => telemetry.stop());
  const feed = new EngineUsageFeed({ telemetryUsage: (id) => telemetry.getAgentUsage(id), telemetryLive: (id) => telemetry.getLiveUsage(id), emit });
  for (let i = 0; i < 5; i++) feed.ingest(engineSample('codex-1', 100 + i, 10, 0));
  feed.snapshot(telemetry.snapshot());
  assert.equal(lookups, 0, 'a hook burst does no file reads');
  assert.equal(sent.length, 5, 'and every sample still reaches the windows');
  // The seam is unchanged: telemetry first, fallbacks included, then the engine sample.
  assert.equal(feed.getAgentUsage('codex-1').input, 104);
  assert.ok(lookups > 0, 'the seam still asks the fallbacks');
});
