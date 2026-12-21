#!/usr/bin/env node
'use strict';

/**
 * hindsight-memory: an optional, off-by-default bridge from an agent's
 * memory.md to a Hindsight memory bank. CLI-only and dependency-free (Node's
 * built-in fetch), in the same spirit as md-memory.
 *
 *   node tools/hindsight-memory.cjs sync <path/to/memory.md> [--agent <id>]
 *   node tools/hindsight-memory.cjs ask  "<question>"
 *
 * memory.md stays the source of truth. `sync` sends the whole file to
 * Hindsight under ONE document id per agent (`<agent>/memory.md`). When the
 * file changed, it deletes the old document (and any observation still derived
 * from its facts), then sends the new text, so a hand edit ("Friday" ->
 * "Tuesday") replaces the old fact; it is never stored beside it. `sync` reads
 * the stored copy first and does nothing when it already equals the file, so
 * running it on a timer costs one GET per agent.
 *
 * Environment (the key is read from the environment and is never printed):
 *   HINDSIGHT_API_KEY   required
 *   HINDSIGHT_API_URL   default https://api.hindsight.ai
 *   HINDSIGHT_BANK      default munder-difflin
 */

const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_URL = 'https://api.hindsight.ai';
const DEFAULT_BANK = 'munder-difflin';

function config(env = process.env) {
  const apiKey = env.HINDSIGHT_API_KEY;
  if (!apiKey) throw new Error('HINDSIGHT_API_KEY is not set');
  return {
    apiKey,
    apiUrl: (env.HINDSIGHT_API_URL || DEFAULT_URL).replace(/\/+$/, ''),
    bank: env.HINDSIGHT_BANK || DEFAULT_BANK
  };
}

async function call(cfg, method, route, body) {
  const url = `${cfg.apiUrl}/v1/default/banks/${encodeURIComponent(cfg.bank)}${route}`;
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${cfg.apiKey}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (res.status === 404 && method === 'GET') return null;
  if (!res.ok) throw new Error(`Hindsight ${method} ${route} -> ${res.status} ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

/** The document id for one agent's memory file. Stable, so a re-sync replaces. */
function documentId(agentId) {
  return `${agentId}/memory.md`;
}

/**
 * Hindsight rewrites its observations (the consolidated summaries) in the
 * background after a retain. Wait until every fact extracted from the document
 * has been consolidated and no operation is pending or processing. The facts'
 * own `consolidated_at` is what to check: the operations list alone can look
 * idle before the consolidation job has been queued. Without this, a question
 * asked right after an edit can be answered from an observation of the old text.
 */
async function waitForConsolidation(cfg, documentId, timeoutMs = 120_000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const list = await call(cfg, 'GET', `/memories/list?document_id=${encodeURIComponent(documentId)}&limit=500`);
    const facts = ((list && list.items) || []).filter((m) => m.fact_type !== 'observation');
    const pending = facts.some((m) => !m.consolidated_at && !m.consolidation_failed_at);
    // The operations list, not /stats: the stats counters lag behind it.
    const ops = await call(cfg, 'GET', '/operations');
    const busy = ((ops && ops.operations) || []).some((o) => o.status === 'pending' || o.status === 'processing');
    if (!pending && !busy) return true;
    if (Date.now() > deadline) return false;
    await new Promise((r) => setTimeout(r, 1500));
  }
}

/** Ids of the facts (not observations) currently extracted from a document. */
async function factIds(cfg, documentId) {
  const list = await call(cfg, 'GET', `/memories/list?document_id=${encodeURIComponent(documentId)}&limit=500`);
  return ((list && list.items) || []).filter((m) => m.fact_type !== 'observation').map((m) => m.id);
}

/**
 * Deleting a document deletes its facts, but Hindsight does not always delete
 * the observation it had already consolidated from them: a stale "deployments
 * occur on Fridays" can stay in the bank, orphaned, and be served next to the
 * new fact. Delete any observation still derived from the old fact ids (a
 * no-op when none is left). A server without this endpoint skips it.
 */
async function dropOrphanObservations(cfg, oldFactIds) {
  for (const id of oldFactIds) {
    try { await call(cfg, 'DELETE', `/memories/${encodeURIComponent(id)}/observations`); }
    catch (e) { if (!/ -> (404|405) /.test(e.message)) throw e; }
  }
}

/**
 * Bring Hindsight in step with one memory.md. Returns 'unchanged' or 'synced'.
 * An empty file is not sent: there is nothing to extract.
 */
async function syncMemory(cfg, memoryFile, agentId) {
  const text = fs.readFileSync(memoryFile, 'utf8');
  if (!text.trim()) return 'unchanged';
  const id = documentId(agentId);
  const stored = await call(cfg, 'GET', `/documents/${encodeURIComponent(id)}`);
  if (stored && stored.original_text === text) return 'unchanged';
  if (stored) {
    // Remove the old text and everything derived from it first, so the new
    // text is consolidated into a bank that no longer holds the old fact.
    const oldFacts = await factIds(cfg, id);
    await waitForConsolidation(cfg, id);
    await call(cfg, 'DELETE', `/documents/${encodeURIComponent(id)}`);
    await dropOrphanObservations(cfg, oldFacts);
  }
  await call(cfg, 'POST', '/memories', {
    items: [{
      content: text,
      document_id: id,
      context: `The long-term memory notes of the agent "${agentId}" (memory.md). Later edits to this file replace earlier text.`,
      tags: [`agent:${agentId}`],
      update_mode: 'replace',
      timestamp: 'unset'
    }],
    async: false
  });
  if (!(await waitForConsolidation(cfg, id))) {
    console.error('warning: Hindsight had not finished consolidating after 120 s; an answer may still reflect older text');
  }
  return 'synced';
}

/** Ask the bank a question, answered from what memory.md holds now. */
async function ask(cfg, question) {
  const out = await call(cfg, 'POST', '/reflect', { query: question, budget: 'low' });
  return out.text || '(Hindsight returned no answer)';
}

/** Raw facts matching a query (no model answer), for debugging a sync. */
async function recall(cfg, query) {
  const out = await call(cfg, 'POST', '/memories/recall', { query, budget: 'low', max_tokens: 2048 });
  return ((out && out.results) || []).map((r) => r.text);
}

async function main(argv) {
  const [cmd, ...rest] = argv;
  const cfg = config();
  if (cmd === 'sync') {
    const i = rest.indexOf('--agent');
    const file = rest.find((a, n) => !a.startsWith('--') && (i < 0 || n !== i + 1));
    if (!file) throw new Error('usage: sync <memory.md> [--agent <id>]');
    if (i >= 0 && !rest[i + 1]) throw new Error('--agent needs an id');
    const agent = i >= 0 ? rest[i + 1] : path.basename(path.dirname(path.resolve(file)));
    console.log(await syncMemory(cfg, file, agent));
  } else if (cmd === 'ask') {
    if (!rest[0]) throw new Error('usage: ask "<question>"');
    console.log(await ask(cfg, rest.join(' ')));
  } else {
    throw new Error('usage: hindsight-memory.cjs sync <memory.md> | ask "<question>"');
  }
}

module.exports = { config, syncMemory, waitForConsolidation, ask, recall, documentId, needsProxyRestart };

/**
 * An agent often runs in a sandbox that only reaches the network through
 * HTTP(S)_PROXY. curl honours those variables, Node's fetch does not unless
 * NODE_USE_ENV_PROXY=1 is set before Node starts (Node 22.21 and later). So the
 * command line starts itself once more with that set when a proxy is configured.
 */
function needsProxyRestart(env = process.env) {
  if (env.NODE_USE_ENV_PROXY) return false;
  return Boolean(env.HTTPS_PROXY || env.https_proxy || env.HTTP_PROXY || env.http_proxy);
}

if (require.main === module) {
  if (needsProxyRestart()) {
    const again = require('node:child_process').spawnSync(process.execPath, [__filename, ...process.argv.slice(2)], {
      stdio: 'inherit',
      env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' }
    });
    process.exit(again.status === null ? 1 : again.status);
  }
  main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exit(1); });
}
