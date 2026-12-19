export type HookClass = 'needsHuman' | 'idle' | null;

const CLAUDE_BLOCKING_NOTIFICATION_TYPES: ReadonlySet<string> = new Set([
  'permission_prompt',
  'elicitation_dialog',
  'elicitation_url_dialog',
  'agent_needs_input'
]);

const CLAUDE_IDLE_NOTIFICATION_TYPES: ReadonlySet<string> = new Set([
  'idle_prompt'
]);

/** A notification type from before Claude's typed notifications, still passed
 *  through unchanged by engine shims such as Grok's. It only means "toast";
 *  classification falls back to the message as for any unknown type. */
const LEGACY_IDLE_TOAST_TYPES: ReadonlySet<string> = new Set([
  'idle'
]);

/** Whole words only: "approved" or "confirmed" in an idle report must not open
 *  an ask, because nothing closes one on an idle agent. */
const HITL_MESSAGE_MARKERS = /\b(?:permissions?|approve|approvals?|confirm|confirmations?|needs your)\b/;

function normalizeString(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

/** Classify Notification hooks consistently for the renderer, WorkerWake and hookProof/ptySubmit.
 *  Known Claude notification types are authoritative. Legacy and unknown
 *  types fall back to message markers, where a HITL signal wins over generic
 *  idle wording. Untrusted runtime field shapes safely normalize to empty. */
export function classifyHook(
  event: unknown,
  message?: unknown,
  notificationType?: unknown
): HookClass {
  if (event !== 'Notification') return null;

  const type = normalizeString(notificationType);
  if (CLAUDE_BLOCKING_NOTIFICATION_TYPES.has(type)) return 'needsHuman';
  if (CLAUDE_IDLE_NOTIFICATION_TYPES.has(type)) return 'idle';

  const msg = normalizeString(message);
  return HITL_MESSAGE_MARKERS.test(msg) ? 'needsHuman' : 'idle';
}

/** Whether a Notification is the "done, waiting for you" idle prompt that
 *  earns a desktop toast. Not every non-HITL notification qualifies: an
 *  auth_success or an empty message classifies as idle but is no reason to
 *  ping the person. A known Claude type decides; without one, the idle
 *  wording counts only when the message is not a HITL prompt, which surfaces
 *  natively in the agent's own session instead. */
export function isIdleWaitNotification(
  event: unknown,
  message?: unknown,
  notificationType?: unknown
): boolean {
  if (event !== 'Notification') return false;

  const type = normalizeString(notificationType);
  if (CLAUDE_IDLE_NOTIFICATION_TYPES.has(type) || LEGACY_IDLE_TOAST_TYPES.has(type)) return true;
  if (CLAUDE_BLOCKING_NOTIFICATION_TYPES.has(type)) return false;

  return classifyHook(event, message, type) === 'idle'
    && normalizeString(message).includes('waiting for your input');
}
