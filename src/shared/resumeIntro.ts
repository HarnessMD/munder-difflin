/**
 * A resumed session is not sent the full hive intro again.
 *
 * A non-Claude engine gets the hive intro (hive.ts injectedPrompt, about 8 KB)
 * as its first prompt. On a restart the app resumes the same session and used
 * to pass that intro again, so every restart added one more full copy. An
 * engine that keeps user messages through a compaction (Codex does) then reads
 * every copy again on each turn, and the cost grows with each restart. The session
 * already holds the intro from its start, and the engine hooks add the short
 * identity (core/agentIdentity.ts) at every session start, so a resume now carries
 * only the intro's first two lines (who, where, the protocol file) and one
 * line saying nothing new is asked. A launch prompt is still sent, so the
 * launch turn the queue waits for (ptySubmit codexLaunchOpen) still happens.
 */

/** The end of the intro's first line, hive.ts injectedPrompt. */
export const HIVE_INTRO_TAIL = ', an autonomous agent in a collaborating office of AI agents.';

export const RESUME_NOTE = 'The office app restarted and resumed this session. The hive protocol given at the start of this session still applies and is in the protocol file above. This message asks nothing new: do not reply to it; wait for hive mail.';

/** Is this argument the full hive intro? */
export function isHiveIntro(arg: string): boolean {
  const first = arg.split(/\r?\n/, 1)[0];
  return arg.startsWith('You are "') && first.endsWith(HIVE_INTRO_TAIL) && arg.includes('\n') && !arg.endsWith(RESUME_NOTE);
}

/** The short prompt that stands in for the intro on a resume. */
export function resumePrompt(intro: string): string {
  return [...intro.split(/\r?\n/, 2), RESUME_NOTE].join('\n');
}

/** The launch arguments with the full intro, wherever it sits, swapped for the
 *  short resume prompt. Every other argument is kept as it is. */
export function withResumeIntro(args: readonly string[]): string[] {
  return args.map((a) => (isHiveIntro(a) ? resumePrompt(a) : a));
}
