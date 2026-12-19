/**
 * Where a Slack reply goes, read from a request file. An agent or a script wrote
 * that file, and the channel and the thread end up in a message an agent acts on
 * and in the reply command it runs, so only the shape Slack gives them passes.
 */
export interface SlackTarget { channel: string; thread_ts: string }

const CHANNEL = /^[A-Z0-9]+$/;
const THREAD = /^\d+\.\d+$/;

/** The channel and the thread, or undefined when either is missing or is not a Slack one. */
export function slackTarget(value: unknown): SlackTarget | undefined {
  const v = (value ?? {}) as { channel?: unknown; thread_ts?: unknown };
  if (typeof v.channel !== 'string' || typeof v.thread_ts !== 'string') return undefined;
  return CHANNEL.test(v.channel) && THREAD.test(v.thread_ts) ? { channel: v.channel, thread_ts: v.thread_ts } : undefined;
}
