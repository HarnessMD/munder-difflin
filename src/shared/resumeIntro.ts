export const RESUME_NOTE = 'The office app restarted and resumed this session. The hive protocol given at the start of this session still applies and is in the protocol file above. This message asks nothing new. Do not reply and do not call any tool: end your turn now. Do not sleep, wait or poll; new hive mail will be typed to you when it arrives.';

// Only trust engines whose hooks report clears and compactions. Verify those
// events before adding another provider, even if it supports resume.
export const RESUME_INTRO_TRUSTED: ReadonlySet<string> = new Set(['codex']);

/** Replace only the argument supplied by the hive, never a person's own text. */
export function resumeArgs({ args, introAt, short, shorten, form, flag, sid }: {
  args: readonly string[];
  introAt: number;
  short: string;
  shorten: boolean;
  form: 'flag' | 'subcommand';
  flag: string;
  sid: string;
}): string[] {
  const next = [...args];
  if (shorten && introAt >= 0 && introAt < next.length) next[introAt] = short;
  return form === 'flag' ? [...next, flag, sid] : [flag, sid, ...next];
}
