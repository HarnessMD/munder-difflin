import { useEffect, useRef, useState } from 'react';

/**
 * Renderer-side consumers of the live telemetry stream (#7B).
 *
 * The main-process collector (telemetry.ts) pushes normalized, PII-free events
 * on `telemetry:event` and breaker state on `control:breakerState`. These hooks
 * subscribe + backfill from the cold-start snapshot, and shape the data for the
 * fleet grid (`useFleetTelemetry`) and the per-agent span waterfall
 * (`useAgentSpans`).
 *
 * Types mirror the LOCKED contract in src/main/telemetry.ts + src/preload (kept
 * in sync by hand, matching the codebase's local-redeclare pattern).
 */

export interface AgentUsageSample {
  agentId: string;
  sessionId: string;
  ts: number;
  input: number;
  output: number;
  cacheRead: number;
  cacheCreation: number;
  model: string;
  usd: number;
  /** When the engine's count began (Qwen: its session's started_at); a new one is a new count. */
  runStart?: number;
}

export interface ToolSpan {
  agentId: string;
  sessionId: string;
  ts: number;
  tool: string;
  success: boolean;
  durationMs: number;
  decision?: 'accept' | 'reject';
  error?: string;
}

export interface BreakerState {
  agentId: string;
  level: 'healthy' | 'steering' | 'constrained' | 'stopped';
  reason: string;
  ts: number;
}

type TelemetryEvent =
  | { kind: 'usage'; sample: AgentUsageSample }
  | { kind: 'tool_result'; span: ToolSpan }
  | { kind: 'api_error'; agentId: string; sessionId: string; ts: number; error: string };

/** Total tokens across all kinds — the sparkline/velocity basis. */
export function totalTokens(s: AgentUsageSample): number {
  return s.input + s.output + s.cacheRead + s.cacheCreation;
}

/** How many tokens were fresh vs served from cache, as a 0–1 cache fraction. */
export function cacheFraction(s: AgentUsageSample): number {
  const total = totalTokens(s);
  return total > 0 ? s.cacheRead / total : 0;
}

/** Per-agent rolling token deltas (for the sparkline) plus a simple tokens/min. */
export interface Rate {
  deltas: number[]; // most recent first-N token deltas between pushes
  firstTs: number;
  firstTotal: number;
  lastTs: number;
  lastTotal: number;
  /** The runStart of the count this rate follows (none for Claude). */
  runStart?: number;
}

const SPARK_LEN = 14;

/** An agent's rate state after one more push. An engine's sample (Codex,
 *  Antigravity, Qwen) is per session, so after /clear or /resume its total
 *  starts again from zero: a new count starts the rate afresh from this push,
 *  so the new session's rate shows at once, and this push's tokens are all the
 *  new count's. A new count is a total below the last one, or a new runStart
 *  (a resumed Qwen session counts from its new start, and its first total can
 *  be above the old run's). Claude's total only grows and has no runStart, so
 *  its rate is unchanged. */
export function foldRate(r: Rate | undefined, total: number, ts: number, runStart?: number): Rate {
  if (!r) return { deltas: [], firstTs: ts, firstTotal: total, lastTs: ts, lastTotal: total, runStart };
  const restarted = total < r.lastTotal || runStart !== r.runStart;
  const delta = restarted ? total : total - r.lastTotal;
  return {
    deltas: [...r.deltas, delta].slice(-SPARK_LEN),
    firstTs: restarted ? ts : r.firstTs,
    firstTotal: restarted ? total : r.firstTotal,
    lastTs: ts,
    lastTotal: total,
    runStart
  };
}

/** An agent's tokens/min since its rate began. Never below 0. */
export function tokensPerMinute(r: Pick<Rate, 'firstTs' | 'firstTotal' | 'lastTs' | 'lastTotal'>): number {
  const minutes = Math.max(1 / 60, (r.lastTs - r.firstTs) / 60000);
  return Math.max(0, (r.lastTotal - r.firstTotal) / minutes);
}

export interface FleetTelemetry {
  samples: Record<string, AgentUsageSample>;
  /** sparkline series (token deltas between pushes), oldest→newest, per agent */
  spark: Record<string, number[]>;
  /** tokens/min, derived per agent */
  rate: Record<string, number>;
  /** last tool name seen per agent */
  lastTool: Record<string, string>;
  /** latest breaker state per agent (drives the cost-meter color + ⚠) */
  breakers: Record<string, BreakerState>;
}

/**
 * Subscribe to the whole fleet's live telemetry. One instance (the fleet grid).
 * Backfills from the snapshot on mount, then folds in live pushes.
 */
export function useFleetTelemetry(): FleetTelemetry {
  const [samples, setSamples] = useState<Record<string, AgentUsageSample>>({});
  const [spark, setSpark] = useState<Record<string, number[]>>({});
  const [rate, setRate] = useState<Record<string, number>>({});
  const [lastTool, setLastTool] = useState<Record<string, string>>({});
  const [breakers, setBreakers] = useState<Record<string, BreakerState>>({});
  const rates = useRef<Record<string, Rate>>({});

  useEffect(() => {
    let alive = true;

    const foldUsage = (s: AgentUsageSample): void => {
      setSamples((prev) => ({ ...prev, [s.agentId]: s }));
      const before = rates.current[s.agentId];
      const r = foldRate(before, totalTokens(s), s.ts, s.runStart);
      rates.current[s.agentId] = r;
      if (before) {
        const perMin = tokensPerMinute(r);
        setSpark((prev) => ({ ...prev, [s.agentId]: r.deltas }));
        setRate((prev) => ({ ...prev, [s.agentId]: perMin }));
      }
    };

    // Backfill from the snapshot (we missed the pushes before mount).
    window.cth.telemetrySnapshot?.().then((snap) => {
      if (!alive || !snap) return;
      for (const s of snap.usage ?? []) foldUsage(s as AgentUsageSample);
      const tools: Record<string, string> = {};
      for (const [id, spans] of Object.entries(snap.spans ?? {})) {
        const arr = spans as ToolSpan[];
        if (arr.length) tools[id] = arr[arr.length - 1].tool;
      }
      setLastTool((prev) => ({ ...tools, ...prev }));
    }).catch(() => { /* collector not up — empty grid */ });

    const offEvent = window.cth.onTelemetryEvent?.((e: TelemetryEvent) => {
      if (e.kind === 'usage') foldUsage(e.sample);
      else if (e.kind === 'tool_result') setLastTool((prev) => ({ ...prev, [e.span.agentId]: e.span.tool }));
    });
    const offBreaker = window.cth.onBreakerState?.((s: BreakerState) => {
      setBreakers((prev) => ({ ...prev, [s.agentId]: s }));
    });

    return () => { alive = false; offEvent?.(); offBreaker?.(); };
  }, []);

  return { samples, spark, rate, lastTool, breakers };
}

/**
 * Subscribe to ONE agent's tool spans for the waterfall. Backfills from the
 * collector on mount/agent-change, then appends live `tool_result` pushes.
 */
export function useAgentSpans(agentId: string): ToolSpan[] {
  const [spans, setSpans] = useState<ToolSpan[]>([]);

  useEffect(() => {
    let alive = true;
    setSpans([]);
    window.cth.telemetrySpans?.(agentId).then((s) => {
      if (alive && Array.isArray(s)) setSpans(s as ToolSpan[]);
    }).catch(() => { /* none yet */ });

    const off = window.cth.onTelemetryEvent?.((e: TelemetryEvent) => {
      if (e.kind === 'tool_result' && e.span.agentId === agentId) {
        setSpans((prev) => [...prev, e.span].slice(-200));
      } else if (e.kind === 'api_error' && e.agentId === agentId) {
        setSpans((prev) => [...prev, {
          agentId, sessionId: e.sessionId, ts: e.ts, tool: 'api_error',
          success: false, durationMs: 0, error: e.error
        }].slice(-200));
      }
    });
    return () => { alive = false; off?.(); };
  }, [agentId]);

  return spans;
}
