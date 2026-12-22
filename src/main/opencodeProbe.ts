/**
 * Async, non-blocking probe for OpenCode 2.x `--standalone` support (#703).
 * Lives in `src/main/` (not `src/shared/`) because it uses `node:child_process`
 * and `node:fs`, and reuses `statusSpawn`/`shellCheckEnv` for Windows `.cmd` shims.
 */
import { execFile } from 'node:child_process';
import { realpathSync, statSync } from 'node:fs';
import { promisify } from 'node:util';
import { shellCheckEnv, statusSpawn } from './cliReadiness';

const execFileAsync = promisify(execFile);

const completedCache = new Map<string, boolean>();
const inflightProbes = new Map<string, Promise<boolean>>();

function cacheKeyForBinary(binPath: string): { key: string; target: string } {
  const trimmed = binPath.trim() || 'opencode';
  try {
    const real = realpathSync(trimmed);
    const mtimeMs = statSync(real).mtimeMs;
    return { key: `${real}@${mtimeMs}`, target: real };
  } catch {
    return { key: `${trimmed}@0`, target: trimmed };
  }
}

export interface StandaloneProbeDeps {
  platform?: NodeJS.Platform;
  timeoutMs?: number;
  exec?: (
    command: string,
    args: string[],
    opts: { env: Record<string, string | undefined>; timeout: number; windowsHide: boolean; encoding: 'utf8'; shell: boolean }
  ) => Promise<{ stdout: string; stderr: string }>;
}

/**
 * Detect whether `binPath` supports `--standalone` (`opencode --help` lists it).
 * - Uses `statusSpawn` + `shellCheckEnv` so Windows `.cmd`/`.bat` npm shims run via shell.
 * - Uses the caller's spawn `env` (so `PATH` for `node` matches the agent spawn).
 * - Caches only completed (exit-0) probes keyed by `realpath + mtimeMs`; timeouts
 *   and errors return `false` without caching so a transient failure or 1.x->2.x upgrade
 *   is retried on the next spawn.
 */
export async function supportsOpenCodeStandalone(
  binPath: string,
  env: Record<string, string | undefined> = process.env,
  deps: StandaloneProbeDeps = {}
): Promise<boolean> {
  const { key } = cacheKeyForBinary(binPath);
  const cached = completedCache.get(key);
  if (cached !== undefined) return cached;

  const existing = inflightProbes.get(key);
  if (existing) return existing;

  const platform = deps.platform ?? process.platform;
  const spec = statusSpawn(binPath.trim() || 'opencode', ['--help'], platform);
  if (!spec) return false;

  const runEnv = spec.shell ? shellCheckEnv(env) : env;
  const timeout = deps.timeoutMs ?? 1500;
  const runExec = deps.exec
    ?? ((cmd, args, opts) => execFileAsync(cmd, args, opts) as Promise<{ stdout: string; stderr: string }>);

  const probe = (async (): Promise<boolean> => {
    try {
      const { stdout, stderr } = await runExec(spec.command, spec.args, {
        env: runEnv,
        timeout,
        windowsHide: true,
        encoding: 'utf8',
        shell: spec.shell
      });
      const supported = /\B--standalone\b/.test(`${stdout}\n${stderr}`);
      completedCache.set(key, supported);
      return supported;
    } catch {
      // Do not cache failures/timeouts so a transient timeout or broken PATH can recover.
      return false;
    } finally {
      inflightProbes.delete(key);
    }
  })();

  inflightProbes.set(key, probe);
  return probe;
}

/** Test-only reset for `supportsOpenCodeStandalone` caches. */
export function _resetStandaloneProbeCacheForTests(): void {
  completedCache.clear();
  inflightProbes.clear();
}
