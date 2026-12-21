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
 * Hindsight under ONE document id per agent (`<agent>/memory.md`). Hindsight
 * treats a retain with an existing document id as an upsert: it deletes the
 * old document and every memory extracted from it, then extracts the new text.
 * So a hand edit ("Friday" -> "Tuesday") replaces the old fact; it is never
 * stored beside it. `sync` reads the stored copy first and does nothing when it
 * already equals the file, so running it on a timer costs one GET per agent.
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
 * background after a retain. Right after a replace, an observation built from
 * the old text can still be served for a few seconds. Wait until the bank
 * reports no operation pending or processing, so the next question sees only the edited text.
 */
async function waitForConsolidation(cfg, timeoutMs = 120_000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    // The operations list, not /stats: the stats counters lag behind it.
    const ops = await call(cfg, 'GET', '/operations');
    const busy = (ops.operations || []).some((o) => o.status === 'pending' || o.status === 'processing');
    if (!busy) return true;
    if (Date.now() > deadline) return false;
    await new Promise((r) => setTimeout(r, 2000));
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
  await waitForConsolidation(cfg);
  return 'synced';
}

/** Ask the bank a question, answered from what memory.md holds now. */
async function ask(cfg, question) {
  const out = await call(cfg, 'POST', '/reflect', { query: question, budget: 'low' });
  return out.text;
}

/** Raw facts matching a query (no model answer), for debugging a sync. */
async function recall(cfg, query) {
  const out = await call(cfg, 'POST', '/memories/recall', { query, budget: 'low', max_tokens: 2048 });
  return out.results.map((r) => r.text);
}

async function main(argv) {
  const [cmd, ...rest] = argv;
  const cfg = config();
  if (cmd === 'sync') {
    const file = rest.find((a) => !a.startsWith('--'));
    if (!file) throw new Error('usage: sync <memory.md> [--agent <id>]');
    const i = rest.indexOf('--agent');
    const agent = i >= 0 ? rest[i + 1] : path.basename(path.dirname(path.resolve(file)));
    console.log(await syncMemory(cfg, file, agent));
  } else if (cmd === 'ask') {
    if (!rest[0]) throw new Error('usage: ask "<question>"');
    console.log(await ask(cfg, rest.join(' ')));
  } else {
    throw new Error('usage: hindsight-memory.cjs sync <memory.md> | ask "<question>"');
  }
}

module.exports = { config, syncMemory, waitForConsolidation, ask, recall, documentId };

if (require.main === module) {
  main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exit(1); });
}
