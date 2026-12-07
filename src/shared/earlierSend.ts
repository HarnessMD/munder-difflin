/**
 * Unproved earlier send (ptySubmit earlierSendClear / issue #981).
 *
 * A send that ended `unconfirmed` may still sit in the input box. The next
 * send is held until there is proof the earlier text left. Hook-backed CLIs
 * prove via UserPromptSubmit / PreInvocation (or an empty readable box). A
 * CLI with no prompt hook never sends that proof; when the screen cannot be
 * read either, the hold lasted forever.
 *
 * For those engines, release after a time limit so the queue can move. The
 * trade-off: if the earlier text is still in the box, the next send can join
 * it as one prompt — better than a queue that never drains.
 */
import { bridgeOf, type AgentProvider } from './agentProvider';

/** How long an unproved earlier send may block the next one on a hookless CLI. */
export const UNPROVED_EARLIER_TIMEOUT_MS = 120_000;

/**
 * CLIs expected to report prompt-taken hooks. Hold stays until proof (or an
 * empty box). Pi is bridged but does not reliably report a prompt-taken event
 * for this gate (#981); proxy / custom / cursor / copilot never do.
 */
export function providerExpectsPromptProof(provider: AgentProvider): boolean {
  if (provider === 'claude') return true;
  const bridge = bridgeOf(provider);
  if (bridge?.kind !== 'hooks') return false;
  return bridge.shim !== 'pi';
}

export type UnprovedEarlierDecision = 'hold' | 'release-timeout';

/** Whether an unproved earlier send may be dropped so the queue continues. */
export function decideUnprovedEarlier(opts: {
  withdrawn: boolean;
  typedAt: number;
  now: number;
  expectsPromptProof: boolean;
  /** This process has already reported UserPromptSubmit / PreInvocation. */
  promptTakenSeen: boolean;
  timeoutMs?: number;
}): UnprovedEarlierDecision {
  if (opts.withdrawn) return 'hold';
  if (opts.expectsPromptProof || opts.promptTakenSeen) return 'hold';
  const limit = opts.timeoutMs ?? UNPROVED_EARLIER_TIMEOUT_MS;
  if (opts.now - opts.typedAt >= limit) return 'release-timeout';
  return 'hold';
}
