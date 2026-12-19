import type { AgentUsageSample, TelemetryEvent, TelemetrySnapshot } from './telemetry';

/**
 * Usage read from an engine's own files (Codex, Antigravity, Qwen: codexUsage.ts,
 * agyUsage.ts, qwenUsage.ts). Those engines send no OTel, so telemetry has no
 * sample for them; their newest sample is kept here and answers the usage seam
 * when telemetry has none.
 *
 * The windows learn usage only from telemetry: its cold-start snapshot and its
 * `telemetry:event` `usage` pushes, both live OTel only. So an engine sample is
 * also pushed there, and added to the snapshot, but only for an agent with no
 * live OTel sample: where it has one, that is the only one the windows see, so
 * a card never switches between two counts. The seam still asks telemetry
 * first, fallbacks included (Claude's transcript, Grok's file).
 */
export interface EngineUsageFeedOptions {
  /** Telemetry's own sample for the agent, or null (telemetry.getAgentUsage). */
  telemetryUsage: (agentId: string) => AgentUsageSample | null;
  /** Telemetry's live sample alone, from memory (telemetry.getLiveUsage): what the
   *  windows already get from telemetry. Asked on every ingest and snapshot, so it
   *  must not read files (getAgentUsage's fallbacks do, on the main thread). */
  telemetryLive: (agentId: string) => AgentUsageSample | null;
  /** Sends to the windows, as telemetry's own emit does. */
  emit: (channel: string, payload: unknown) => void;
}

export class EngineUsageFeed {
  private readonly samples = new Map<string, AgentUsageSample>();

  constructor(private readonly opts: EngineUsageFeedOptions) {}

  /** A reader's fresh sample: kept, and pushed to the windows when telemetry has none. */
  ingest(sample: AgentUsageSample): void {
    this.samples.set(sample.agentId, sample);
    if (this.opts.telemetryLive(sample.agentId)) return;
    this.opts.emit('telemetry:event', { kind: 'usage', sample } satisfies TelemetryEvent);
  }

  /** The usage seam: telemetry's sample, else this agent's engine sample. */
  getAgentUsage(agentId: string): AgentUsageSample | null {
    return this.opts.telemetryUsage(agentId) ?? this.samples.get(agentId) ?? null;
  }

  /** Telemetry's snapshot plus the engine samples of agents telemetry has none for. */
  snapshot(base: TelemetrySnapshot): TelemetrySnapshot {
    const usage = base.usage.slice();
    const listed = new Set(usage.map((s) => s.agentId));
    for (const [agentId, sample] of this.samples) {
      if (listed.has(agentId) || this.opts.telemetryLive(agentId)) continue;
      usage.push(sample);
    }
    return { ...base, usage };
  }

  forget(agentId: string): void {
    this.samples.delete(agentId);
  }
}
