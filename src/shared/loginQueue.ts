/** The queue rows of a sign in that expired mid session: the CLI's relogin command and the resume after it. */
export type LoginStep = 'relogin' | 'resume';

interface Row { login?: LoginStep; editing?: boolean; stuck?: unknown }

/** The queue without a relogin command still waiting. One already typed into the input box stays. */
export function withoutRelogin<T extends Row>(queue: T[]): T[] {
  return queue.filter((m) => m.login !== 'relogin' || !!m.stuck);
}

/** The queue as it is kept across a restart: a new session needs neither row. */
export function withoutLoginMessages<T extends Row>(queue: T[]): T[] {
  return queue.filter((m) => !m.login);
}

/** `msg` ahead of everything waiting, except a head a person is editing or one already in the input box. Never a
 *  second row of the same step; a resume takes a waiting relogin back, or it would reopen the sign in. */
export function addLoginMessage<T extends Row>(queue: T[], msg: T): T[] {
  const rest = msg.login === 'resume' ? withoutRelogin(queue) : queue;
  if (rest.some((m) => m.login === msg.login)) return rest;
  const at = rest[0]?.editing || rest[0]?.stuck ? 1 : 0;
  return [...rest.slice(0, at), msg, ...rest.slice(at)];
}
