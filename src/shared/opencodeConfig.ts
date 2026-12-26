/**
 * Pure helpers for OpenCode model delivery (`OPENCODE_CONFIG_CONTENT`), `--model`
 * / `-m` stripping, BYOK key scoping, and `--standalone` argv construction (#703).
 */

/** Normalize `provider/model` slugs by lowercasing the provider prefix (if present).
 *  Returns undefined for bare model ids without a `provider/` prefix. */
export function normalizeProviderScopedModel(model: string | undefined | null): string | undefined {
  if (typeof model !== 'string') return undefined;
  const trimmed = model.trim();
  const slash = trimmed.indexOf('/');
  if (slash <= 0 || slash >= trimmed.length - 1 || /\s/.test(trimmed)) return undefined;
  return `${trimmed.slice(0, slash).toLowerCase()}/${trimmed.slice(slash + 1)}`;
}

/** First non-flag positional token before `--`, used to detect `opencode mini` / `opencode run`. */
export function firstOpenCodeSubcommand(args: readonly string[]): string | undefined {
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--') return undefined;
    if (a === '--model' || a === '-m' || a === '--prompt' || a === '-p' || a === '--session' || a === '-s' || a === '--server' || a === '--log-level') {
      i++;
      continue;
    }
    if (a.startsWith('-')) continue;
    return a;
  }
  return undefined;
}

/** True when `args` already carries `--model`, `--model=`, `-m`, or `-m=` before `--`. */
export function hasModelFlag(args: readonly string[]): boolean {
  for (const a of args) {
    if (a === '--') break;
    if (a === '--model' || a === '-m' || a.startsWith('--model=') || a.startsWith('-m=')) return true;
  }
  return false;
}

/**
 * Strip `--model <val>`, `--model=<val>`, `-m <val>`, `-m=<val>` from `opencode`
 * argv unless a documented subcommand that accepts `--model`/`-m` (`mini` or `run`)
 * is active. Returns the sanitized argv and the last stripped model value (if any).
 */
export function stripOpenCodeModelFlags(args: readonly string[]): { args: string[]; model?: string; subcommand?: string } {
  const subcommand = firstOpenCodeSubcommand(args);
  if (subcommand === 'mini' || subcommand === 'run') {
    return { args: [...args], subcommand };
  }
  const kept: string[] = [];
  let model: string | undefined;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--') {
      kept.push(...args.slice(i));
      break;
    }
    if (a === '--model' || a === '-m') {
      const next = args[i + 1];
      if (next !== undefined && !next.startsWith('-')) {
        model = next.trim() || model;
        i++;
      }
      continue;
    }
    if (a.startsWith('--model=') || a.startsWith('-m=')) {
      const eq = a.indexOf('=');
      const v = a.slice(eq + 1).trim();
      if (v) model = v;
      continue;
    }
    kept.push(a);
  }
  return { args: kept, model, subcommand };
}

const PREFIX_BACKEND: Record<string, string> = {
  anthropic: 'anthropic',
  openai: 'openai',
  google: 'google',
  gemini: 'google',
  groq: 'groq',
  openrouter: 'openrouter'
};

/** Extract `--model` / `-m` value from `args` (if present before `--`). */
function readModelFlagFromArgs(args: readonly string[]): string {
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--') break;
    if (a === '--model' || a === '-m') return (args[i + 1] ?? '').trim();
    if (a.startsWith('--model=') || a.startsWith('-m=')) return a.slice(a.indexOf('=') + 1).trim();
  }
  return '';
}

/**
 * Build BYOK key env vars and (for `opencode`) `OPENCODE_CONFIG_CONTENT`.
 * Moves `--model` / `-m` from `opencode` argv into `OPENCODE_CONFIG_CONTENT`
 * (preserving `mini`/`run`), normalizes provider prefix case, and filters bare ids.
 */
export function buildByokAndOpenCodeEnv(opts: {
  provider: string;
  args?: readonly string[];
  model?: string;
  autoMode?: boolean;
  providerBaseUrl?: string;
  backendKeyEnv: Record<string, string>;
  getKey: (backend: string) => string | undefined;
}): { args: string[]; env: Record<string, string>; subcommand?: string } {
  const rawArgs = opts.args ?? [];
  const stripped = opts.provider === 'opencode' ? stripOpenCodeModelFlags(rawArgs) : { args: [...rawArgs] };

  // Hand-edited `--model`/`-m` on the command line (including `stripped.model` or
  // `opencode mini --model x`) wins over any fallback `opts.model`.
  const argModel = readModelFlagFromArgs(stripped.args);
  const modelSlug = (argModel || stripped.model || opts.model || '').trim();
  const prefix = modelSlug.includes('/') ? modelSlug.split('/')[0].toLowerCase() : '';
  const scoped = PREFIX_BACKEND[prefix];
  const backends = scoped ? [scoped] : Object.keys(opts.backendKeyEnv);

  const env: Record<string, string> = {};
  for (const backend of backends) {
    const key = opts.getKey(backend);
    if (!key) continue;
    env[opts.backendKeyEnv[backend]] = key;
    if (backend === 'google') env.GOOGLE_GENERATIVE_AI_API_KEY = key;
  }
  env.HIVE_AUTO_APPROVE = opts.autoMode ? '1' : '0';

  if (opts.provider === 'opencode') {
    const oc: Record<string, unknown> = { autoupdate: false };
    if (opts.autoMode) oc.permission = { edit: 'allow', bash: 'allow', webfetch: 'allow' };
    // Never write a bare model id (no `provider/` prefix) into OPENCODE_CONFIG_CONTENT.
    const configModel = normalizeProviderScopedModel(modelSlug);
    if (configModel) oc.model = configModel;
    if (opts.providerBaseUrl) {
      const localModel = (prefix === 'local' && configModel ? configModel.slice(6) : '') || 'local';
      oc.provider = {
        local: {
          npm: '@ai-sdk/openai-compatible',
          name: 'Local (self-hosted)',
          options: { baseURL: opts.providerBaseUrl },
          models: { [localModel]: { name: localModel } }
        }
      };
    }
    env.OPENCODE_CONFIG_CONTENT = JSON.stringify(oc);
  }

  return { args: stripped.args, env, subcommand: stripped.subcommand };
}

/** Add `--standalone` for 2.x interactive `opencode` unless `mini`, `run`, `--server`, or `--standalone` is already present. */
export function withOpenCodeStandaloneArg(args: readonly string[], supported: boolean, subcommand?: string): string[] {
  if (!supported || subcommand === 'mini' || subcommand === 'run') return [...args];
  for (const a of args) {
    if (a === '--standalone' || a === '--server' || a.startsWith('--server=')) return [...args];
  }
  return ['--standalone', ...args];
}
