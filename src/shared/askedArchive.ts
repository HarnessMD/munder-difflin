/**
 * The orchestrator archives a temporary worker that has no live terminal and
 * cannot finish its job after losing its session. Requests are consumed by
 * main and filed under `.done/` or `.failed/`; only `worker-*` temps are valid.
 */

export const ARCHIVE_REQUESTS_DIR = 'archive-requests';
export const ARCHIVE_REQUEST_MAX_BYTES = 64 * 1024;

const AGENT_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;

export type ParsedArchiveRequest = { ok: true; agent: string; reason: string } | { ok: false; error: string };

/** Read one request. The agent is its `agent` field, else the file's name. */
export function parseArchiveRequest(raw: unknown, fileName: string): ParsedArchiveRequest {
  const o = (raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : null) as { agent?: unknown; reason?: unknown } | null;
  if (!o) return { ok: false, error: 'The file is not a JSON object.' };
  const fromName = fileName.replace(/\.json$/i, '');
  const agent = typeof o.agent === 'string' && o.agent.trim() ? o.agent.trim() : fromName;
  if (!AGENT_ID.test(agent)) return { ok: false, error: 'Name the temp by its id in "agent".' };
  const reason = typeof o.reason === 'string' ? o.reason.replace(/\s+/g, ' ').trim().slice(0, 300) : '';
  return { ok: true, agent, reason };
}

export interface ArchiveRequestFacts {
  isGod: boolean;
  known: boolean;
  isTemp: boolean;
  live: boolean;
}

/** Why main refuses an archive request, in words the orchestrator reads. */
export function archiveRequestRefusal(facts: ArchiveRequestFacts): string | null {
  if (facts.isGod) return 'The orchestrator cannot archive itself.';
  if (!facts.known) return 'No agent on the floor has this id.';
  if (!facts.isTemp) return 'Only temporary workers can be archived by this request.';
  if (facts.live) return 'This temp still has a live terminal.';
  return null;
}
