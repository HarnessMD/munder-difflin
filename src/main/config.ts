import { officePaths } from '../core/paths';
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, delimiter, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { createHash, randomBytes } from 'node:crypto';
import { homedir } from 'node:os';
import { DamagedFiles, type DamagedFile } from './damagedFile';
import { parseGraphicsMode, type GraphicsMode } from '../shared/graphicsMode';
import { providerPreset, type AgentProvider } from '../shared/agentProvider';
import { MCP_CATALOG, defaultMcpDefaults } from '../shared/mcpCatalog';
import { sanitizeAgentCustomMcp, sanitizeAgentMcp, withAgentCustomMcp, withAgentMcp, type AgentCustomMcpMap } from '../shared/agentMcp';
import { withAgentSkillOff, type AgentSkillsOffMap } from '../shared/agentSkills';
import { withCodexMemory } from '../shared/codexMemory';
import { type TokenLimits } from '../shared/tokenLimits';
import { MAX_AGENT_TOKEN_CAP } from '../shared/tokenCaps';
import { expandTilde, normalizeHiveHome } from './fs';
import { pruneDeletedHives, type HiveProbe } from '../shared/hivePaths';
import type { TaskHygieneConfig } from '../shared/taskHygiene';
import type { IntegrationRecord } from '../shared/integrations';
import type { SlackMode, SlackTriage } from '../shared/slackMode';
import {
  type CustomAvatar,
  MAX_CUSTOM_AVATARS,
  newCustomAvatarId,
  normalizeCustomAvatar,
  normalizeRecipe,
  sanitizeAvatarName
} from '../shared/avatars';
import { DEFAULT_RESPONSE_STYLE, normalizeResponseStyle } from '../shared/responseStyle';
import { normalizeAgentOrder } from '../shared/agentOrder';
import {
  DEFAULT_CONTEXT_TRIGGER,
  DEFAULT_TRIGGER_MODE,
  DEFAULT_WEBHOOK_SCHEMA,
  type ContextTriggerConfig,
  type WebhookTrigger
} from '../shared/triggers';
import { sanitizeSwitchClear } from '../shared/switchClear';

/** A recurring auto-dispatched mission fired on an interval by the scheduler. */
export interface ScheduledMission {
  id: string;
  label: string;
  intervalMs: number;
  /** Day-of-week + time-of-day schedule. When present and valid this REPLACES
   *  `intervalMs` — an interval cannot say "weekday mornings", because it drifts
   *  against the clock and a 24h one started at 15:00 fires at 15:00 forever.
   *  `intervalMs` is deliberately left on the record so switching back restores
   *  the cadence the user had. See shared/weeklySchedule.ts. */
  weekly?: { days: number[]; minute: number; zone?: string };
  to: string;
  body: string;
  enabled: boolean;
  /** When true, the scheduler asks the renderer to compact live terminals when
   *  this mission fires — but only agents whose context has filled past the bar
   *  in `contextTrigger.compact` (50% by default, 30% on ~1M-token windows), so
   *  small/idle sessions are left alone instead of compacting on every tick.
   *
   *  This gate used to be described here but was never actually implemented: every
   *  live agent was compacted on every tick. It is real now, and the bars live in
   *  `ContextTriggerConfig` where the operator can edit them, so do not restate
   *  the numbers anywhere else — they will drift. */
  autoCompact?: boolean;
  lastFiredAt?: number;
  /** Mission flavor. Absent ⇒ 'dispatch' (the classic interval-dispatch mission,
   *  e.g. the ops standup). 'heartbeat' (Lane A #1) is a context-aware beat: it
   *  observes live floor state, re-engages a quiet god, and ticks the circuit
   *  breaker — armed with an adaptive cadence, not a fixed setInterval. */
  kind?: 'dispatch' | 'heartbeat' | 'compact';
  /** Heartbeat only: a floor is "quiet" when no tracked signal (log.jsonl mtime,
   *  inbox/outbox mtimes, any PTY output) has moved in this many ms. Default
   *  ~5 min. NOT derived from registry.status (which never transitions in main). */
  quietThresholdMs?: number;
  /** The agent that made it through a connections request (0.5.5). Absent:
   *  the founder's own, or built in; only god may change those. */
  createdBy?: string;
}

/** THE HOURLY OPS STANDUP IS GONE AS A BUILT IN (0.5.6, founder, 14 Oct 2026:
 *  "in the app's automation in v0.5.6 it should not be a default"). Until then
 *  every install was given a mission `ops-standup` that woke the orchestrator
 *  each hour to review every agent. A new install now starts with no standup
 *  in Automations and nothing seeds one. An install that already has the
 *  mission keeps it, with whatever the person changed; they may switch it off
 *  or delete it there. */

/** The built-in heartbeat (Lane A #1). A context-aware beat that, each tick,
 *  observes live floor state and — only when the floor has gone quiet — drops a
 *  digest into god's inbox and (if god's PTY is genuinely idle) nudges it to
 *  re-engage anyone stalled. The same beat ticks the circuit breaker.
 *
 *  Shipped DISABLED by default (opt-in): the heartbeat types into god's PTY, so
 *  the user turns it on explicitly in the Command Center once they want active
 *  re-engagement.
 *  `intervalMs` is the normal-cadence base; the scheduler derives a tighter beat
 *  when an agent looks stuck and a slower one right after a re-engage. */
export const HEARTBEAT_MISSION: ScheduledMission = {
  id: 'heartbeat',
  label: 'Floor heartbeat',
  intervalMs: 120_000,
  to: 'god',
  body:
    'Floor heartbeat: the team has gone quiet. Review the digest in your inbox, ' +
    're-engage anyone stalled or blocked, and keep the board accurate — or rest ' +
    'if the work is genuinely done.',
  enabled: false,
  kind: 'heartbeat',
  quietThresholdMs: 300_000
};

/** The dedicated auto-compact MAINTENANCE schedule (maint-1). DECOUPLED from the
 *  ops standup so editing/replacing a standup can never silently disable
 *  compaction again (the bug this fixes). It fires ONLY the auto-compact signal —
 *  `kind:'compact'` makes syncMissions skip the hive.send dispatch (empty to/body).
 *  Shipped DISABLED (v0.3.4 founder decision): scheduled compaction is opt-in.
 *  Turn it on in Settings → General or the Schedules tab; the Schedules warning
 *  panel explains the risk of leaving it off for long-running agents. It is the
 *  SINGLE source of truth for compaction, and it's persistent: deleting it makes
 *  it reappear DISABLED.
 *  Existing installs keep whatever enabled state the user already has
 *  (compactMaintenanceSeeded guards re-seeding). */
export const COMPACT_MAINTENANCE_MISSION: ScheduledMission = {
  id: 'compact-maintenance',
  label: 'Auto-compact (maintenance)',
  // 40 minutes, matching DEFAULT_CONTEXT_TRIGGER.compact.everyMs (founder,
  // 23 Sep 2026). The two cadences must agree: this mission is the schedule
  // half of the same behaviour the context trigger owns, and a seed on the old
  // rhythm here would keep interrupting agents no matter what the trigger says.
  intervalMs: DEFAULT_CONTEXT_TRIGGER.compact.everyMs,
  to: '',
  body: '',
  enabled: false,
  autoCompact: true,
  kind: 'compact'
};

/** The 1h cadence `compact-maintenance` was seeded with before Triggers doubled
 *  it. `migrateTriggersV1` bumps only missions still sitting on this EXACT value,
 *  so an interval the user tuned by hand is left exactly where they put it. */
const LEGACY_COMPACT_MAINTENANCE_INTERVAL_MS = 3_600_000;
/** Every cadence this mission has ever been SEEDED with: 1h (pre Triggers), 2h
 *  (0.4.x to 0.5.2). A disabled mission still on one of these was never touched
 *  by the person, so it follows the current default; an enabled one, or any
 *  other interval, is a choice and is kept. */
const SEEDED_COMPACT_MAINTENANCE_INTERVALS_MS = new Set([LEGACY_COMPACT_MAINTENANCE_INTERVAL_MS, 7_200_000]);
/** The compact trigger exactly as 0.4.x to 0.5.2 seeded it. A persisted rule
 *  that still reads like this was never edited, so it takes the new default. */
const SEEDED_COMPACT_TRIGGERS = [
  { everyMs: 7_200_000, minContextPct: 60, minContextPctLargeWindow: 40 },
  // the first 0.5.3 draft (never shipped past the founder's test build)
  { everyMs: 2_400_000, minContextPct: 30, minContextPctLargeWindow: 20 }
] as const;

/** Circuit-breaker thresholds (Lane A #6.6b). The breaker runs inside the
 *  heartbeat beat, so it only ticks when the heartbeat is enabled. Trip
 *  conditions are behavioral by default; `costCapUsd` is the only $-based one and
 *  is unset by default (a hardcoded dollar default would be arbitrary). Defaults
 *  are deliberately conservative and steer-first — `hardStop` is OFF unless the
 *  user opts in, so the breaker never auto-kills a healthy long-runner. */
export interface CircuitBreakerConfig {
  /** Master switch for breaker evaluation within the beat. Default true. */
  enabled?: boolean;
  /** Allow the top of the ladder (kill PTY + archive). Default false = the
   *  breaker may steer/constrain but never hard-stops until the user opts in. */
  hardStop?: boolean;
  /** Consecutive identical tool calls (same name+input) before tripping. */
  repeatedToolLimit?: number;
  /** Consecutive api_error / retry events before tripping. */
  errorStormLimit?: number;
  /** Output-token velocity (tokens/min, diffed across beats) before tripping. */
  tokenVelocityPerMin?: number;
}

/** Enterprise Knowledge Graph (multimodal context store + agent access tool).
 *  The user ingests their own documents/images/PDFs; agents query them on demand
 *  via the `kg` CLI. Opt-in like the heartbeat/Slack features — `enabled` gates
 *  everything (no env injected, no prompt line, no store touched when off). See
 *  docs/design/knowledge-graph.md. */
export interface KnowledgeGraphConfig {
  /** Master switch. Default false = zero behaviour change (the feature is dark). */
  enabled?: boolean;
  /** Override the store location. Unset = <userData>/knowledge. */
  rootPath?: string;
}

export interface HarnessConfig {
  /** Has the user completed the first-run onboarding? */
  onboardingComplete: boolean;
  /** Self-identified audience picked on the first onboarding screen. Drives the
   *  copy register everywhere onboarding explains itself: 'technical' shows CLI /
   *  flag lingo, 'non-technical' explains each concept in plain language. Unset =
   *  not yet chosen (treated as technical for any incidental copy). */
  audience?: 'technical' | 'non-technical';
  /** Folder where the harness keeps its own state (agent metadata, logs). */
  harnessHome: string | null;
  /** Recently-opened hive home folders (most-recent first), surfaced by the
   *  launch-time hive picker. Maintained by writeConfig whenever harnessHome is
   *  set (onboarding finish, changeHome). Capped to a handful. */
  recentHives?: string[];
  /** Skip the launch-time hive picker and open `harnessHome` straight away.
   *  Default false (the picker shows on every launch). Meant for unattended
   *  hosts — a headless floor under systemd/Xvfb has nobody to click "open", so
   *  without this every restart leaves the floor up but dead (#595). Ignored when
   *  harnessHome is unset: there is nothing to reopen, so the picker shows. */
  openLastHiveOnLaunch?: boolean;
  /** Folders the user registered during onboarding (used as quick-picks). */
  registeredRepos: string[];
  /** When true, new agents are spawned with --permission-mode bypassPermissions. */
  autoMode: boolean;
  /** May the orchestrator ("Michael") spin up agents on its own?
   *
   *  0.5.3 (founder, 23 Sep 2026): "Michael cannot spawn temps by default,
   *  which should not be the case." Default TRUE again, and an install that
   *  still has the old saved false is flipped once by `migrateTempsOnV053`;
   *  the person can still turn it off. The history below is why it was off.
   *
   *  Was default FALSE. Spawning an agent is a SPEND decision, so it should not
   *  happen unprompted. The ability itself shipped in v0.4.4 with no gate at all,
   *  so this closes an existing default-on behaviour rather than gating a new
   *  feature: an operator who wants it must now say so.
   *
   *  Off does not FAIL a queued spawn request, it declines to consume one. The
   *  request sits in HIVE_ROOT/spawn-requests until the toggle is turned on. */
  orchestratorMaySpawn: boolean;
  /** The command we run when spawning a new agent. */
  defaultCommand: string;
  /** Default model for newly spawned agents (e.g. 'claude-sonnet-4-6[1m]'); unset = CLI default. */
  defaultModel?: string;
  /** Default model for Claude temps the ORCHESTRATOR starts (`spawn-requests/*.json`)
   *  when the request names no model (#585, issue #300). Lets the user keep a
   *  cheaper shared default for agents they did not approve one by one. Claude
   *  model ids only: it is never passed to another provider's CLI. Unset = the
   *  usual precedence (defaultModel, then the role default). Config only for now. */
  subAgentDefaultModel?: string;
  /** Which provider powers the GOD orchestrator ("Michael"). The persona is
   *  constant; only its engine is selectable. Default 'claude'. Eligible providers
   *  are those that can receive inbox (claude/codex/antigravity/qwen). */
  godProvider?: AgentProvider;
  /** The model GOD runs on. Unset falls back to the provider preset's
   *  `recommendedOrchestratorModel`, then MODEL_GOD. Default 'claude-opus-5-5'. */
  godModel?: string;
  /** A hand edited orchestrator command (0.5.3 bug 20). Wins over the line
   *  derived from godProvider and godModel; see shared/godCommand.ts. */
  godCommand?: string;
  /** Per-server consent state for the default MCP bundle, keyed by catalog id.
   *  Seeded from MCP_CATALOG (safe-readonly ON, write/secret OFF); the user flips
   *  these in Settings. A server is wired into an agent only when enabled here. */
  mcpDefaults?: { [id: string]: { enabled: boolean } };
  /** Enable semantic memory (MemPalace CLI). No-op if mempalace isn't installed. */
  semanticMemory: boolean;
  /** Embedding model for the palace: lightweight 'minilm' or multilingual 'embeddinggemma'. */
  embeddingModel: 'minilm' | 'embeddinggemma';
  /** Recurring auto-dispatch missions handled by the scheduler. */
  missions?: ScheduledMission[];
  /** NOT READ since 0.5.6: the hourly ops standup is no longer seeded. Kept in
   *  the type because configs written by earlier versions carry it. */
  opsStandupSeeded?: boolean;
  /** One-time guard for the built-in heartbeat mission (mirrors opsStandupSeeded
   *  so a user who deletes the heartbeat doesn't get it re-added every boot). */
  heartbeatSeeded?: boolean;
  /** maint-1 guard for the dedicated auto-compact maintenance mission. UNLIKE the
   *  two above, this does NOT suppress re-add forever: once seeded (flag set), a
   *  later delete makes the mission reappear DISABLED on next boot (compaction is
   *  required, so it's never silently lost — only user-disabled). */
  compactMaintenanceSeeded?: boolean;
  /** DEPRECATED (v0.3.4): config-file only, no UI anywhere. Hard dollar ceiling
   *  across all active agents. Still enforced if present so legacy configs keep
   *  their guard; the token limits per period (tokenLimits) are the budget. */
  costCapUsd?: number;
  /** 0.5.6: a token limit per period (5 hours, a day, a week, a month) for
   *  the whole office and for each agent. Rules in shared/tokenLimits.ts. */
  tokenLimits?: TokenLimits;
  /** Each agent's own token cap with no period (agent id to work tokens),
   *  set from the token cap editor through `setAgentTokenCap`. The breaker
   *  trips an agent whose work tokens pass it. */
  agentTokenCaps?: Record<string, number>;
  /** Per-agent MCP overrides, agent id → catalog id → consent. An agent with no
   *  row follows `mcpDefaults`. Resolved by shared/agentMcp.ts on the launch
   *  path; written only through `setAgentMcp` (read-modify-write in main). */
  agentMcp?: Record<string, Record<string, { enabled: boolean }>>;
  /** Per-agent CUSTOM MCP servers (0.5.6, the agent file), agent id → server
   *  name → server. A server here is not in the catalog: it came in an agent
   *  file and runs a command on this machine, so the launch path writes it
   *  only on the literal `enabled: true` a person's tick set. Never an env
   *  value: a server reads the agent's environment (shared/agentMcp.ts).
   *  Written only through `setAgentCustomMcp` (read-modify-write in main). */
  agentCustomMcp?: AgentCustomMcpMap;
  /** Skills turned off per agent (0.5.6), agent id → skill folder names. The
   *  skill stays installed for everyone else; the launch path denies it in
   *  that agent's own settings file (shared/agentSkills.ts). Written only
   *  through `setAgentSkillOff` (read-modify-write in main). */
  agentSkillsOff?: AgentSkillsOffMap;
  /** The Codex agents whose own memories are copied into search
   *  (codex-memory.md, shared/codexMemory.ts). Off for every agent until its
   *  switch is turned on. Written only through `setAgentCodexMemory`. */
  agentCodexMemoryOn?: string[];
  /** Agent ids whose automatic inbox/queue delivery is paused. Pending messages
   *  stay durable until the operator explicitly resumes delivery. */
  autoDeliveryPausedAgents?: string[];
  /** Passed to every spawned agent as `--max-turns <n>` when set; unset = no cap
   *  (Claude Code's default). A coarse runaway guard independent of the breaker. */
  maxTurns?: number;
  /** Max concurrent god-triggered ephemeral Slack workers; extra spawn-requests
   *  wait in the queue (natural backpressure, a resource backstop). Default 4. */
  maxConcurrentWorkers?: number;
  /** How many temps one lasting agent may have running at once (0.5.6). 0 means
   *  agents cannot start temps. The orchestrator is bound by the floor limit only. */
  maxTempsPerAgent?: number;
  /** Minutes an ephemeral worker may produce NO output before the reaper kills it
   *  — idle-based, never wall-clock, so an actively-working worker is never reaped.
   *  Default 20. */
  workerIdleTimeoutMinutes?: number;
  /** Registered integrations (Phase 2) — labeled REST endpoints workers reach through
   *  the loopback secret broker. METADATA ONLY: each record carries a `secretRef`
   *  handle, never the secret value (secrets live encrypted in a separate file via
   *  Electron safeStorage — see src/main/integrations.ts). Default []. */
  integrations?: IntegrationRecord[];
  /** Default per-worker TOTAL-token cap (input+output+cache) applied to every
   *  god-triggered ephemeral worker; a worker's own spawn-request `tokenCap`
   *  overrides it. When the effective cap is exceeded the worker is reaped (its
   *  committed work preserved) and god is informed. This is PLUMBING for a later
   *  budget feature: per the human directive there is NO per-worker cap today, so
   *  the default is 0 = UNLIMITED — the mechanism is wired but never throttles
   *  unless someone explicitly sets a positive cap (per request or here). */
  defaultWorkerTokenCap?: number;
  /** Circuit-breaker thresholds (Lane A #6.6b). Unset = conservative defaults. */
  circuitBreaker?: CircuitBreakerConfig;
  /** Enterprise Knowledge Graph (multimodal context for agents). Default OFF. */
  knowledgeGraph?: KnowledgeGraphConfig;
  /** Fire native desktop notifications on agent lifecycle events (idle finish / waiting for input). */
  notifications?: boolean;
  /** Opt-in "strong keep-alive": while ≥1 agent PTY is live, escalate the power
   *  blocker from 'prevent-app-suspension' to 'prevent-display-sleep', which on
   *  macOS also blocks TRUE system sleep (lid-close/idle) so scheduled missions
   *  and terminals keep firing ON TIME while away — at a battery cost (best on
   *  AC). Default OFF: the honest default is "survive sleep + catch up once on
   *  resume" (see the powerMonitor 'resume' handler), not "stay awake". */
  agentIdleMinutes?: number;
  strongKeepalive?: boolean;
  /** Keep my agent order (0.5.3, founder 24 Sep): off by default. On, the
   *  sidebar draws `agentOrder` and rows can be dragged; off, it orders itself
   *  most recently used first and rows cannot move. Rules: shared/agentOrder.ts. */
  keepAgentOrder?: boolean;
  /** The sidebar's agent ids top to bottom, orchestrator excluded. Frozen from
   *  the screen the first time keepAgentOrder is on; kept when it goes off. */
  agentOrder?: string[];
  /** The project headings' order while keepAgentOrder is on (lower case keys). */
  projectOrder?: string[];
  /** Custom avatars made in the sprite editor. An agent points at one with
   *  `character: 'custom:<id>'`. Written only through saveAvatar / deleteAvatar
   *  (read-modify-write in main), for the same reason as tokenLimits: the
   *  renderer holds a snapshot, and two windows may each save one. */
  avatars?: CustomAvatar[];
  /** Update notice from GitHub releases (v0.3.4; a notice only since 0.6.0).
   *  Default ON. Packaged builds check on boot + every ~6h and say when a newer
   *  release is out; releases are source only, so nothing is downloaded or
   *  installed. OFF disables checking entirely. (Mirrored in preload + renderer
   *  config.) */
  autoUpdate?: boolean;
  /** Multi-window "floors": expose a New Floor action that opens additional
   *  windows, each an independent office with isolated renderer state (its own
   *  session partition) and per-window PTY routing. ON by default (v0.3.4: code
   *  and comment disagreed; the shipped behavior — enabled — wins) —
   *  the window/PTY-ownership plumbing is always active and single-window-safe,
   *  but the New Floor entry points (app menu item + IPC) only appear when on.
   *  The on-disk hive (god orchestration under harnessHome) stays process-global;
   *  floors share it. */
  multiWindow?: boolean;
  /** Terminal theme — mirrored into each agent's per-session Claude settings
   *  ("theme" key) at spawn so the TUI's truecolor palette matches. Scoped to
   *  harness agents only; the user's global Claude theme is never touched. */
  terminalTheme?: 'light' | 'dark';
  /** The season the office is dressed for (0.5.5, founder 28 Sep 2026). Free,
   *  and OFF by default from 0.5.8: unset means 'none', the general look,
   *  shown as "General" in Settings, General. The stored strings match
   *  renderer design/season.ts, which the renderer mirrors this into. */
  seasonalTheme?: 'halloween' | 'none';
  /** Anonymous product analytics (PostHog) — the exact events/properties are
   *  documented in TELEMETRY.md. Default ON (opt-out, like autoUpdate); builds
   *  without an injected key and environments with DO_NOT_TRACK set never send
   *  regardless of this flag. (Mirrored in preload + renderer config.) */
  telemetryEnabled?: boolean;
  /** Settings, Graphics: 'auto' (absent), 'gpu' or 'cpu'. Read once before the
   *  window opens (src/main/graphics.ts), so a change applies on the next start. */
  graphicsMode?: GraphicsMode;
  /** The project `.codex` folders a person allowed to load into a
   *  hive Codex agent (src/main/codexLayers.ts), spelled as in the main checkout. */
  codexLayerOptIns?: string[];
  /** Per-CLI-provider local/self-hosted base URL (Ollama/LM Studio/vLLM, …) for the
   *  OpenCode/Crush/pi/qwen engines; applied at spawn (config-injection or proxy
   *  upstream). API KEYS are NOT stored here — they live write-only in the secret
   *  broker (integrations.ts), read MAIN-ONLY at spawn. */
  providerBaseUrls?: Partial<Record<AgentProvider, string>>;
  /** Per-CLI-provider default model slug, used to pre-fill the model picker. */
  providerDefaultModels?: Partial<Record<AgentProvider, string>>;
  /** Master toggle for the Slack → Michael's-queue integration. */
  slackEnabled?: boolean;
  /** Slack app signing secret (Basic Information → Signing Secret). Never logged. */
  slackSigningSecret?: string;
  /** Bot token (xoxb-…) — only needed if the bot ever replies; optional for now. */
  slackBotToken?: string;
  /** Restrict ingestion to one channel id; empty/undefined = any channel. */
  slackChannelId?: string;
  /** Local HTTP port the webhook server binds to (default 3847). */
  slackPort?: number;
  /** Opt-in: allow APP/VOICE-INITIATED proactive posting into Slack (e.g. the
   *  renderer's "queued" acknowledgement). DEFAULT OFF per the human directive
   *  "stop posting into Slack by default". This does NOT gate the Slack-ORIGIN
   *  done-reply round-trip (a user @-mention → task → result posted back to that
   *  thread) or an agent's own direct in-thread reply — those always stay on. */
  slackProactivePosting?: boolean;
  /** How Slack reaches the office (0.4.11): 'polling' asks Slack on a timer with
   *  the bot token alone, 'socket' holds a Socket Mode WebSocket open with an
   *  app token, 'webhook' is the original Events API server behind a tunnel.
   *  One at a time. Unset reads through shared/slackMode resolveSlackMode:
   *  an install that already ran the webhook keeps it, everyone else polls. */
  slackMode?: SlackMode;
  /** App level token (xapp) for Socket Mode. Treated like `slackBotToken`:
   *  never logged, never crosses IPC. */
  slackAppToken?: string;
  /** Seconds between history checks in polling mode (30 to 300). Default 60. */
  slackPollSeconds?: number;
  /** Seconds between socket mode's catch up sweeps (60 to 3600), 0 = off.
   *  Default 300. The sweep picks up what arrived while the socket was down. */
  slackSocketCatchupSeconds?: number;
  /** Folder a Slack temp opens. Unset = the newest non orchestrator agent's
   *  folder, then harnessHome. */
  slackTempCwd?: string;
  /** @deprecated 0.5.2 (founder ruling, Option A): who answers moved to
   *  `responder`, one setting for every inbound channel. Read by nothing any
   *  more; kept so an older config.json still parses. A saved 'temps' reads
   *  as the default, the orchestrator. */
  slackTriage?: SlackTriage;
  /** 0.5.2 (founder ruling, Option A): who answers an inbound message, a
   *  Slack request, as an agent id. Unset or empty is the
   *  orchestrator, and so is any id that is not active when the message
   *  lands (shared/responder resolveResponder): the fallback is not optional.
   *  Read per message, so a change needs no restart. */
  responder?: string;
  /** 0.5.3 (settings redesign): who answers a webhook call that names no
   *  agent of its own, as an agent id. Unset is the orchestrator, and so is an
   *  id that is not active when the call lands (resolveResponder). */
  webhookResponder?: string;

  // ─── Realtime Michael (premium speech-to-speech voice orchestrator) ─────────
  /** True ONLY while a Realtime Michael voice session is live: the renderer
   *  session flips this on at start() (before getUserMedia) and off at stop().
   *  The main process mic permission gate reads it so the Electron media
   *  permission is open EXACTLY while the voice loop holds the mic, never just
   *  because an OpenAI key exists (that key is shared with the CLI engines).
   *  Default off; when absent the mic is denied. */
  realtimeVoiceEnabled?: boolean;
  /** How long (ms) a realtime voice session may sit with no voice activity before
   *  it auto-disconnects (the rt-9 idle guard). Default 180000 (3 min). 0 = never
   *  auto-disconnect on idle — the spend cap remains the runaway guard. The user
   *  tunes this in Settings → Realtime Michael. */
  realtimeIdleDisconnectMs?: number;

  // ─── Generic inbound webhook + status API (LEGACY, single-endpoint) ─────────
  // Superseded by `webhookTriggers`, which allows many endpoints over one server
  // and one tunnel. These three are kept because they are the MIGRATION SOURCE
  // (`migrateTriggersV1` folds them into a `WebhookTrigger`) and because the main
  // process still reads them until the server is rewired onto the new list.
  // Nothing new should be written here.
  /** @deprecated Use `webhookTriggers[].enabled`. */
  webhookEnabled?: boolean;
  /** App-generated shared secret callers echo in `x-md-webhook-secret`. Never
   *  logged, and never forwarded into the routed message/card/response.
   *  @deprecated Use `webhookTriggers[].secret` (one secret per endpoint, so
   *  revoking one caller never disturbs the others). */
  webhookSecret?: string;
  /** Local HTTP port the generic webhook server binds to (default 3849).
   *  @deprecated The port is a property of the shared server, not of any one
   *  trigger; `webhookTriggers` are multiplexed over it by id. */
  webhookPort?: number;

  // ─── Triggers (src/shared/triggers.ts owns every type here) ────────────────
  /** Auto-compaction / auto-clearing of agent terminal context. Both halves ship
   *  in DEFAULT_CONTEXT_TRIGGER; `readConfig` deep-fills them, because the
   *  top-level merge below is one level deep and a half-written sub-object would
   *  otherwise reach consumers with `undefined` thresholds. */
  contextTrigger?: ContextTriggerConfig;
  /** Inbound HTTP endpoints, one entry per caller. Replaces the legacy single
   *  webhook above; several coexist on one port, told apart by `id` in the path. */
  webhookTriggers?: WebhookTrigger[];
  /** One-time guard for `migrateTriggersV1` (legacy webhook → webhookTriggers,
   *  1h → 2h compact cadence). Set once the migration has run to completion. */
  triggersMigratedV1?: boolean;
  /** One-time guard for `migrateTempsOnV053`. */
  tempsOnMigratedV053?: boolean;
  /** One-time guard for `migrateOpus55Default`. */
  opus55DefaultMigrated?: boolean;
  /** One-time guard for `migrateCompactBarV056`. */
  compactBarMigratedV056?: boolean;

  // ─── Memory reflection (the memory job, main/reflect.ts) ───────────────────
  // 0.5.6: the job is plain file work, no model. It moves the oldest text of
  // memory.md word for word to the raw archive. The six keys keep their names
  // and meaning, so a config saved by an older version loads as it is.
  /** Master toggle for the in-process MemoryReflector. Default on. */
  reflectEnabled?: boolean;
  /** How often to scan agent memory.md files (default 30 min). */
  reflectIntervalMs?: number;
  /** Move older sections out when the part of memory.md that can shrink
   *  exceeds this percent of the 128 KB budget. DECIDED: 50. */
  reflectByteTriggerPct?: number;
  /** ...OR when `## ` section count exceeds this (AND bytes > floor). DECIDED: 50. */
  reflectSectionTrigger?: number;
  /** Newest K verbatim `## ` sections kept untouched on each run. */
  reflectRecentKeep?: number;
  /** Never trim the sections of a file smaller than this; also the
   *  section-trigger byte floor. DECIDED: 16 KB. */
  reflectMinBytes?: number;

  // ─── Task, Ask me and board hygiene (v0.4.9 W-A) ────────────────────────────
  /** The thresholds of the hourly hygiene sweep (main/taskHygiene.ts): days
   *  before a done card archives, days before an untouched card is flagged and
   *  then archived, days before an unanswered question nags, and the board's
   *  token cap. Any missing key reads as its default (shared/taskHygiene.ts
   *  TASK_HYGIENE_DEFAULTS: 2, 14, 21, 7, 50000); the five Settings rows sit
   *  under Autonomy & Budgets. Mirrored in preload + renderer config. */
  taskHygiene?: Partial<TaskHygieneConfig>;
  /** Settings > Autonomy & Budgets (0.5.3): the ticket key prefix, three
   *  capital letters or digits, a letter first (V53, MTK). Unset = the one in
   *  tasks.json, else derived from the workspace folder name. */
  ticketPrefix?: string;

  // ─── Response style (v0.4.10) ───────────────────────────────────────────────
  /** The standing house brief for HOW every agent answers: stick to the subject,
   *  be factual, short and crisp, plain language. User editable in Settings.
   *  Absent, empty or malformed reads as DEFAULT_RESPONSE_STYLE, so there is no
   *  state in which agents run with no brief at all. Normalized on the way in
   *  (writeConfig) AND on the way out (readConfig), so a hand edited config.json
   *  cannot inject an oversized or wrapper breaking value. Delivered live on the
   *  hook channel (main/hooks.ts) and, for the engines with no hook bridge, by
   *  the PTY prepend in useHive.ts. Mirrored in preload + renderer config. */
  responseStyle?: string;
  /** Claude Code's own output style for the agents this app starts (0.5.3
   *  feature 19). Unset means Concise; 'default' turns it off. */
  claudeOutputStyle?: string;
}

const DEFAULTS: HarnessConfig = {
  onboardingComplete: false,
  harnessHome: null,
  recentHives: [],
  registeredRepos: [],
  autoMode: true,
  orchestratorMaySpawn: true,
  defaultCommand: 'claude',
  godProvider: 'claude',
  godModel: 'claude-opus-5-5',
  // Global default model for every agent that hasn't picked one explicitly — wins
  // over the role-based tiers (modelForRole) in the spawn handler, so all agents
  // (incl. god) default to Opus 5.5 (founder, 24 Sep). A per-agent model choice
  // still overrides it.
  defaultModel: 'claude-opus-5-5',
  // Seeded from the MCP catalog so the consent defaults never drift from it
  // (safe-readonly ON, write/secret OFF).
  mcpDefaults: defaultMcpDefaults(),
  maxConcurrentWorkers: 4,
  maxTempsPerAgent: 2,
  workerIdleTimeoutMinutes: 20,
  integrations: [],
  defaultWorkerTokenCap: 0, // 0 = unlimited (human directive: NO per-worker cap)
  semanticMemory: true,
  embeddingModel: 'minilm',
  missions: [], // no built in standup since 0.5.6
  notifications: false,
  agentIdleMinutes: 60,
  strongKeepalive: false,
  autoUpdate: true,
  telemetryEnabled: true,
  multiWindow: true,
  slackEnabled: false,
  slackSigningSecret: undefined,
  slackBotToken: undefined,
  slackChannelId: undefined,
  slackPort: undefined,
  slackProactivePosting: false,
  slackMode: undefined,
  slackAppToken: undefined,
  slackPollSeconds: undefined,
  slackSocketCatchupSeconds: undefined,
  slackTempCwd: undefined,
  slackTriage: undefined,
  responder: undefined,
  webhookResponder: undefined,
  seasonalTheme: undefined,
  realtimeVoiceEnabled: false,
  realtimeIdleDisconnectMs: 180_000,
  webhookEnabled: false,
  webhookSecret: undefined,
  webhookPort: undefined,
  // Triggers. These three are the ONLY object/array defaults that get handed
  // straight back out of `readConfig` for a config that never persisted them, so
  // `withTriggerDefaults` re-copies them on every read — see the note there.
  contextTrigger: DEFAULT_CONTEXT_TRIGGER,
  webhookTriggers: [],
  triggersMigratedV1: false,
  // Memory reflection: sits dark until an agent's memory crosses one of these.
  // No model since 0.5.6; the gate before each write is the safety (reflect.ts).
  // Thresholds DECIDED by god 2026-06-06.
  reflectEnabled: true,
  reflectIntervalMs: 1_800_000,
  reflectByteTriggerPct: 50,
  reflectSectionTrigger: 50,
  reflectRecentKeep: 12,
  reflectMinBytes: 16_384,
  // Enterprise Knowledge Graph — opt-in; dark until the user enables it.
  // v0.3.4 fix: default OFF, matching the field's own documentation ("Default
  // OFF / dark until enabled") — the true default contradicted it. Existing
  // installs keep their persisted value.
  knowledgeGraph: { enabled: false },
  // Every agent works under a response style brief from the first launch. The
  // user edits it in Settings; there is no "off", because an agent with no brief
  // is the behaviour this shipped to fix.
  responseStyle: DEFAULT_RESPONSE_STYLE
};

function configPath(): string {
  // The folder is the host's (src/core/paths.ts): Electron's userData in the
  // app. No electron import here.
  return join(officePaths().userData(), 'config.json');
}

/** The saved file's modification time (to the nanosecond) and size, or null
 *  when there is no file yet. Lets a poll tell whether config.json changed
 *  without reading it (automationArming.ts). */
export function configFileStamp(): string | null {
  try {
    const s = statSync(configPath(), { bigint: true });
    return `${s.mtimeNs}:${s.size}`;
  } catch {
    return null;
  }
}

/**
 * Deep-fill the trigger sub-objects, and hand back copies of them.
 *
 * TWO problems, one fix. First, the merge in `readConfig` is one level deep, so a
 * `contextTrigger` persisted by an older build (or by a `writeConfig` that
 * patched only `compact`) arrives missing sub-keys that DEFAULTS would have
 * supplied — the consumer then reads `undefined` where it expects a number and
 * the rule never fires. Second, that same shallow merge hands the literal
 * DEFAULT_CONTEXT_TRIGGER instance to every config that
 * didn't persist them, so one caller mutating what it read would rewrite the
 * defaults for the whole process — and for every config read afterwards.
 *
 * Every branch below therefore constructs a fresh object, including the
 * "nothing persisted" branch.
 */
function withTriggerDefaults(cfg: HarnessConfig): HarnessConfig {
  // Founder, 23 Sep 2026: the default became 40 minutes at 30%. A rule that
  // still carries the previous seed, untouched, moves with the default; a rule
  // anyone edited keeps its numbers. Same for the maintenance mission below.
  const storedCompact = cfg.contextTrigger?.compact;
  const untouchedCompact = !!storedCompact && SEEDED_COMPACT_TRIGGERS.some((seed) =>
    storedCompact.everyMs === seed.everyMs
    && storedCompact.minContextPct === seed.minContextPct
    && storedCompact.minContextPctLargeWindow === seed.minContextPctLargeWindow);
  const compact = untouchedCompact
    ? { ...DEFAULT_CONTEXT_TRIGGER.compact, ...storedCompact, everyMs: DEFAULT_CONTEXT_TRIGGER.compact.everyMs,
        minContextPct: DEFAULT_CONTEXT_TRIGGER.compact.minContextPct,
        minContextPctLargeWindow: DEFAULT_CONTEXT_TRIGGER.compact.minContextPctLargeWindow }
    : { ...DEFAULT_CONTEXT_TRIGGER.compact, ...storedCompact };
  const seededMission = (m: ScheduledMission): boolean =>
    m?.id === COMPACT_MAINTENANCE_MISSION.id && m.enabled === false
    && SEEDED_COMPACT_MAINTENANCE_INTERVALS_MS.has(m.intervalMs);
  const missions = Array.isArray(cfg.missions)
    ? cfg.missions.map((m) => (seededMission(m) ? { ...m, intervalMs: COMPACT_MAINTENANCE_MISSION.intervalMs } : m))
    : cfg.missions;
  return {
    ...cfg,
    ...(missions !== cfg.missions ? { missions } : {}),
    contextTrigger: {
      compact,
      clear: { ...DEFAULT_CONTEXT_TRIGGER.clear, ...cfg.contextTrigger?.clear },
      // 0.5.6: the clear on a switch of work. A config saved before it has no
      // such rule, and reads as the default: on, after an hour in one session.
      switchClear: sanitizeSwitchClear(cfg.contextTrigger?.switchClear, DEFAULT_CONTEXT_TRIGGER.switchClear)
    },
    webhookTriggers: Array.isArray(cfg.webhookTriggers)
      ? cfg.webhookTriggers.map((t) => ({ ...t }))
      : []
  };
}

/**
 * Hand back a config whose `responseStyle` is always usable.
 *
 * config.json is a plain file a person can open, and this one field is free text
 * that ends up verbatim in every agent's context on every turn. So it is
 * validated on the way OUT as well as on the way in: a number, a null, 40 KB of
 * pasted log, or a stray `</response_style>` that would close the wrapper early
 * all resolve here to something bounded, rather than reaching six engines.
 * `normalizeResponseStyle` falls back to the shipped brief for anything empty.
 */
function withResponseStyleDefault(cfg: HarnessConfig): HarnessConfig {
  return { ...cfg, responseStyle: normalizeResponseStyle(cfg.responseStyle) };
}

/** Set once `migrateTriggersV1` has run in THIS process. `writeConfig` reads
 *  before it writes, so without an in-memory latch the migration's own persist
 *  would re-enter `readConfig` and run the migration a second time before
 *  `triggersMigratedV1: true` ever reached disk. */
let triggersMigrationRan = false;
let tempsMigrationRan = false;
let opus55MigrationRan = false;
let compactBarMigrationRan = false;

/** The defaults this app shipped before 0.5.3 made Opus 5.5 the Claude default. */
export const PRE_OPUS55_DEFAULT_MODEL = 'claude-fable-5';
export const PRE_OPUS55_GOD_MODEL = 'claude-opus-4-8';

/** 0.5.3 (founder, 24 Sep): Opus 5.5 is the default Claude model. Like the temps
 *  switch, the old defaults were saved into every config.json ever written, so a
 *  new default alone reaches nobody who has used the app. Once per install, a
 *  field still holding the OLD DEFAULT moves to Opus 5.5; any other value is a
 *  choice the person made and is left alone, and a later change sticks. */
export function withOpus55Default(cfg: HarnessConfig): HarnessConfig {
  const next: HarnessConfig = { ...cfg, opus55DefaultMigrated: true };
  if (cfg.defaultModel === PRE_OPUS55_DEFAULT_MODEL) next.defaultModel = 'claude-opus-5-5';
  if (cfg.godModel === PRE_OPUS55_GOD_MODEL) next.godModel = 'claude-opus-5-5';
  return next;
}
function migrateOpus55Default(cfg: HarnessConfig): HarnessConfig {
  if (cfg.opus55DefaultMigrated || opus55MigrationRan) return cfg;
  opus55MigrationRan = true;
  try {
    const next = withOpus55Default(cfg);
    persistConfig(next);
    return next;
  } catch {
    return cfg;
  }
}

/** 0.5.3: temps on by default. The old default FALSE was saved into every
 *  config.json that was ever written, so a new default alone reaches nobody
 *  who has used the app. Flip it once per install; a later Off sticks. */
function migrateTempsOnV053(cfg: HarnessConfig): HarnessConfig {
  if (cfg.tempsOnMigratedV053 || tempsMigrationRan) return cfg;
  tempsMigrationRan = true;
  try {
    const next: HarnessConfig = { ...cfg, orchestratorMaySpawn: true, tempsOnMigratedV053: true };
    persistConfig(next);
    return next;
  } catch {
    return cfg;
  }
}

/**
 * Fold the pre-Triggers config shape forward, exactly once per install.
 *
 * Runs from `readConfig`, so it is complete before any consumer can observe the
 * config — there is no boot ordering to get wrong and no window in which half
 * the app sees the old shape. Two things move:
 *
 *   1. The single legacy webhook (`webhookEnabled`/`webhookSecret`) becomes one
 *      `WebhookTrigger` with the stable id `legacy`, so the caller that already
 *      holds that secret keeps working across the upgrade. Skipped when
 *      `webhookTriggers` is already populated — the user has moved on, and
 *      re-adding a synthesised entry would resurrect a revoked endpoint.
 *   2. The seeded `compact-maintenance` mission moves from the old 1h cadence to
 *      2h, but ONLY if it still reads exactly 1h. A user-chosen interval is a
 *      decision, not a stale default, and is left alone.
 *
 * Wrapped end-to-end in a try/catch: a config that is corrupt in some unrelated
 * way must still boot the app, and a migration is never worth a failed launch.
 */
function migrateTriggersV1(cfg: HarnessConfig): HarnessConfig {
  if (cfg.triggersMigratedV1 || triggersMigrationRan) return cfg;
  triggersMigrationRan = true;
  try {
    const next: HarnessConfig = { ...cfg, triggersMigratedV1: true };

    const legacySecret = typeof cfg.webhookSecret === 'string' ? cfg.webhookSecret.trim() : '';
    if (legacySecret && (cfg.webhookTriggers?.length ?? 0) === 0) {
      next.webhookTriggers = [
        {
          id: 'legacy',
          name: 'Default webhook',
          secret: legacySecret,
          enabled: cfg.webhookEnabled ?? false,
          mode: DEFAULT_TRIGGER_MODE,
          schema: DEFAULT_WEBHOOK_SCHEMA,
          createdAt: Date.now()
        }
      ];
    }

    const missions = Array.isArray(cfg.missions) ? cfg.missions : [];
    const stale = (m: ScheduledMission): boolean =>
      m?.id === COMPACT_MAINTENANCE_MISSION.id
      && m.intervalMs === LEGACY_COMPACT_MAINTENANCE_INTERVAL_MS;
    if (missions.some(stale)) {
      next.missions = missions.map((m) =>
        stale(m) ? { ...m, intervalMs: COMPACT_MAINTENANCE_MISSION.intervalMs } : m
      );
    }

    persistConfig(next);
    return next;
  } catch {
    // Leave the config exactly as read. The latch above stays set, so a failing
    // migration retries on the next launch rather than on every single read.
    return cfg;
  }
}

/** The small window compact bar this app shipped from 0.5.3 to 0.5.5. */
export const PRE_V056_COMPACT_PCT = 30;

/** 0.5.6 (founder, 8 Oct 2026): compaction goes by tokens, and the small window
 *  bar moves from 30% to 50%, which is 100,000 tokens of a 200,000 window. The
 *  old 30 was saved into every config.json that was ever written, so a new
 *  default alone reaches nobody who has used the app. Once per install, a
 *  compact rule whose small window bar still reads 30 moves to 50.
 *
 *  How a saved default is told from a choice: by the number, and by when it
 *  was saved. Any number other than 30 is one the person set, and it is never
 *  touched. A 30 saved before this ran is read as the old default, because the
 *  file does not record who wrote it. A 30 saved after this ran is the
 *  person's own: the guard is set by then, so it stays. The large window bar,
 *  the interval and the focus text are left as they are. */
export function withCompactBarV056(cfg: HarnessConfig): HarnessConfig {
  const next: HarnessConfig = { ...cfg, compactBarMigratedV056: true };
  const trigger = cfg.contextTrigger;
  if (trigger?.compact && trigger.compact.minContextPct === PRE_V056_COMPACT_PCT) {
    next.contextTrigger = {
      ...trigger,
      compact: { ...trigger.compact, minContextPct: DEFAULT_CONTEXT_TRIGGER.compact.minContextPct }
    };
  }
  return next;
}
function migrateCompactBarV056(cfg: HarnessConfig): HarnessConfig {
  if (cfg.compactBarMigratedV056 || compactBarMigrationRan) return cfg;
  compactBarMigrationRan = true;
  try {
    const next = withCompactBarV056(cfg);
    persistConfig(next);
    return next;
  } catch {
    return cfg;
  }
}

/**
 * THE LAST READ, KEPT (0.5.5, Stanley's idle audit item 7). readConfig runs
 * everywhere, twice every 1.5 s from the router alone, and each call parsed the
 * file and ran every migration again. The result is now kept against the
 * file's identity: its inode (every save is a temp file renamed over it, so a
 * new save is a new inode), size and mtime. Any change to the file, from this
 * process or another, misses; persistConfig also drops it outright. Every
 * caller gets its own deep copy, because callers do change what they get.
 */
let lastRead: { path: string; ino: number; size: number; mtimeMs: number; cfg: HarnessConfig } | null = null;
/** This run's last good config, for a read that fails just now. */
let lastGoodConfig: { path: string; cfg: HarnessConfig } | null = null;

/** A config.json that exists but does not read: kept as it is, a copy beside
 *  it, saves paused until it reads again (damagedFile.ts). */
const configDamage = new DamagedFiles();

/** The damaged config file, if any, for the window's banner. */
export function configIntegrityIssues(): DamagedFile[] {
  readConfig();
  return configDamage.list();
}

/** The path of a damaged settings file listed now, by its name; null otherwise. */
export function configDamagedPath(name: string): string | null {
  readConfig();
  return configDamage.pathOf(name);
}

function readWhole(): HarnessConfig {
  const p = configPath();
  // No file yet = a first run with nothing to migrate; the defaults ARE the
  // post-migration shape. Deliberately does not persist — a bare read must not
  // conjure a config.json before onboarding has written one.
  if (!existsSync(p)) { lastRead = null; configDamage.read(p, 'object'); return withResponseStyleDefault(withTriggerDefaults({ ...DEFAULTS })); }
  let id: { ino: number; size: number; mtimeMs: number } | null = null;
  try { const st = statSync(p); id = { ino: st.ino, size: st.size, mtimeMs: st.mtimeMs }; } catch { id = null; }
  if (id && lastRead && lastRead.path === p && lastRead.ino === id.ino && lastRead.size === id.size && lastRead.mtimeMs === id.mtimeMs) {
    return structuredClone(lastRead.cfg);
  }
  // A file that does not parse (or is not an object) is used as the defaults
  // for this run, but never written over: see persistConfig. One that cannot
  // be read just now keeps this run's last good config (R2): a passing error
  // must not move harnessHome to the default for the rest of the run. With no
  // last good config yet (start up), it is read a few more times first.
  const read = lastGoodConfig?.path === p ? configDamage.read(p, 'object') : configDamage.readPatiently(p, 'object');
  if (!read.ok) {
    lastRead = null;
    if (read.why === 'unreadable' && lastGoodConfig?.path === p) return structuredClone(lastGoodConfig.cfg);
    return withResponseStyleDefault(withTriggerDefaults({ ...DEFAULTS }));
  }
  try {
    const parsed = read.value as Partial<HarnessConfig>;
    const cfg = withResponseStyleDefault(
      normalizeStoredHomes(migrateOpus55Default(migrateTempsOnV053(migrateTriggersV1(migrateCompactBarV056(withTriggerDefaults({ ...DEFAULTS, ...parsed }))))))
    );
    // A migration above may have saved the file, which changes its identity:
    // keep the result against the identity AFTER, or the next read misses once.
    try { const st = statSync(p); id = { ino: st.ino, size: st.size, mtimeMs: st.mtimeMs }; } catch { id = null; }
    lastRead = id ? { path: p, ...id, cfg: structuredClone(cfg) } : null;
    lastGoodConfig = { path: p, cfg: structuredClone(cfg) };
    return cfg;
  } catch {
    lastRead = null;
    return withResponseStyleDefault(withTriggerDefaults({ ...DEFAULTS }));
  }
}

export function readConfig(): HarnessConfig { return readWhole(); }
const saved = (next: HarnessConfig): HarnessConfig => persistConfig(next);

/** (#140, the upgrade path) A config.json persisted BEFORE `writeConfig`
 *  learned to expand `~` still holds literal `~/…` strings in `harnessHome` /
 *  `recentHives`, and nothing rewrites the file until the next write — so the
 *  hive picker renders the raw `~` string and feeds it straight back into
 *  `config:changeHome`, which lands on `resolve()` → `<cwd>/~/…`, a real
 *  directory named "~". `normalizeHiveHome` only cleans values on the way IN;
 *  this cleans them on the way OUT, so no consumer can see a `~` path
 *  regardless of the file's vintage. Expanded duplicates collapse (a stale
 *  "~/X" next to its absolute twin becomes one entry). */
function normalizeStoredHomes(cfg: HarnessConfig): HarnessConfig {
  if (typeof cfg.harnessHome === 'string' && cfg.harnessHome.trim()) {
    cfg.harnessHome = expandTilde(cfg.harnessHome);
  }
  if (Array.isArray(cfg.recentHives)) {
    const seen = new Set<string>();
    cfg.recentHives = cfg.recentHives
      .filter((h): h is string => typeof h === 'string' && !!h.trim())
      .map((h) => expandTilde(h))
      .filter((h) => (seen.has(h) ? false : (seen.add(h), true)));
  }
  return cfg;
}

/** What the disk says about one remembered config folder (see
 *  @shared/hivePaths). Deleted means the folder is gone and its parent is not. */
export function probeHive(path: string): HiveProbe {
  try {
    if (existsSync(path)) return 'present';
    return existsSync(dirname(path)) ? 'deleted' : 'unreachable';
  } catch { return 'unreachable'; }
}

/**
 * Drop deleted folders from the remembered list, once, at launch (0.5.3, bug
 * 12). At launch and not inside readConfig: readConfig is called constantly,
 * and eight disk probes per call is the wrong price for a list that changes
 * when somebody deletes a folder. Returns what it dropped, for the log.
 */
export function pruneRecentHivesOnDisk(probe: (path: string) => HiveProbe = probeHive): string[] {
  const cfg = readWhole();
  const before = cfg.recentHives ?? [];
  const after = pruneDeletedHives(before, cfg.harnessHome ?? undefined, probe);
  if (after.length === before.length) return [];
  writeConfig({ recentHives: after });
  return before.filter((h) => !after.includes(h));
}

/** Announces every saved setting, so a screen showing one can update.
 *
 *  Settings, Slack, voice and notifications each save by their own route, and
 *  all of them end up writing the file below — so one subscription here covers
 *  every setting rather than the ones anybody remembered to wire up. */
type ConfigWriteListener = (next: HarnessConfig) => void;
const configWriteListeners = new Set<ConfigWriteListener>();

export function onConfigWritten(listener: ConfigWriteListener): () => void {
  configWriteListeners.add(listener);
  return () => { configWriteListeners.delete(listener); };
}

function persistConfig(next: HarnessConfig, opts: { overDamaged?: boolean } = {}): HarnessConfig {
  const p = configPath();
  // A damaged config.json is never written over: what was read from it is the
  // defaults, so a save would replace the person's settings with them. Nothing
  // is thrown (many saves run from timers); the banner says saves are paused.
  // A reset is the person's own repair, and the copy beside the file exists.
  if (!opts.overDamaged && configDamage.damaged(p, 'object')) {
    console.error('[config] config.json is damaged: this save was not written. Repair the file or reset the settings.');
    return next;
  }
  mkdirSync(dirname(p), { recursive: true });
  // Temp file then rename (public #529 UsryAce, #578 TTAWDTT): a crash mid
  // write leaves the old config.json or the new one, never a torn file that
  // readConfig would read back as factory defaults. A failed rename (Windows
  // EPERM while another process holds the file) removes the temp file.
  const tmp = `${p}.tmp-${Math.random().toString(36).slice(2, 10)}`;
  lastRead = null;
  try {
    writeFileSync(tmp, JSON.stringify(next, null, 2), 'utf8');
    renameSync(tmp, p);
    configDamage.wrote(p);
  } catch (e) {
    try { rmSync(tmp, { force: true }); } catch { /* the temp file is disposable */ }
    throw e;
  }
  // Saving one setting stores only that setting, so fill the rest back in first:
  // subscribers must see the same complete config a read gives them, never a
  // half-filled one. Skip the migration — it saves in its own right, and has
  // already run against what this change was built on.
  const view = withResponseStyleDefault(normalizeStoredHomes(withTriggerDefaults({ ...DEFAULTS, ...next })));
  // The change is already saved, so one failed subscriber must not fail the save
  // for its caller, nor stop the subscribers after it.
  for (const listener of configWriteListeners) {
    try { listener(view); } catch { /* a broken listener is not a failed save */ }
  }
  return next;
}

export function writeConfig(patch: Partial<HarnessConfig>): HarnessConfig {
  const current = readWhole();
  const next: HarnessConfig = { ...current, ...patch };
  // Project INGESTION — a registered repo is typed by hand ("~/dev/foo") as often
  // as it is picked from the folder dialog. Expand `~` here so the persisted list
  // (and therefore every agent's default cwd) is ABSOLUTE; Node's fs/spawn treat
  // `~` as a literal directory name and the spawn dies with `cwd does not exist`.
  if (Array.isArray(patch.registeredRepos)) {
    const seen = new Set<string>();
    next.registeredRepos = patch.registeredRepos
      .map((r) => expandTilde(r))
      .filter((r) => r && !seen.has(r) && (seen.add(r), true));
  }
  // The HIVE HOME needs the exact same treatment as registeredRepos above, and for
  // years it did not get it (#140). Onboarding SUGGESTS `~/HarnessAgents` and the
  // field is free text, so the common path — accept the default, press Finish —
  // persisted a literal `~`. The first thing the finish step does is create the
  // directory, and Node's mkdir has no idea what `~` means: it tried to make a
  // folder actually named "~", which fails as
  //   ENOENT: no such file or directory, mkdir '~/HarnessAgents'
  // and left the wizard wedged on its last step with no way forward. Expand BEFORE
  // the value is persisted or copied into recentHives, so every downstream reader
  // (mkdir, the hive root, the launch picker) sees one absolute path.
  if (typeof patch.harnessHome === 'string' && patch.harnessHome) {
    const { home, recentHives } = normalizeHiveHome(patch.harnessHome, current.recentHives ?? []);
    next.harnessHome = home;
    next.recentHives = recentHives;
  }
  // The response style is free text a person types into Settings, so bound it
  // HERE too rather than only on read: the file on disk should never hold a
  // value we would refuse to use, and Settings reads back what it saved.
  if (patch.responseStyle !== undefined) {
    next.responseStyle = normalizeResponseStyle(patch.responseStyle);
  }
  // The sidebar order is a list of ids the renderer wrote: unique, trimmed, bounded.
  if (patch.agentOrder !== undefined) next.agentOrder = normalizeAgentOrder(patch.agentOrder);
  if (patch.projectOrder !== undefined) next.projectOrder = normalizeAgentOrder(patch.projectOrder);
  return saved(next);
}

/** Save the Graphics mode. Anything but 'auto', 'gpu' or 'cpu' is refused and
 *  nothing is written; 'auto' is stored as absent. Applies on the next start. */
export function setGraphicsMode(mode: unknown): HarnessConfig {
  const m = parseGraphicsMode(mode);
  if (!m) return readConfig();
  return writeConfig({ graphicsMode: m === 'auto' ? undefined : m });
}

/** Record the person's OK for these `.codex` folders (kept, never removed here). */
export function allowCodexLayerFolders(folders: string[]): HarnessConfig {
  const current = readConfig();
  const kept = (Array.isArray(current.codexLayerOptIns) ? current.codexLayerOptIns : []).filter((f): f is string => typeof f === 'string');
  const added = folders.filter((f) => typeof f === 'string' && isAbsolute(f) && !kept.includes(f));
  if (added.length === 0) return current;
  return writeConfig({ codexLayerOptIns: [...kept, ...added] });
}

/** Withdraw the OK for one `.codex` folder; it applies from an agent's next start. */
export function withdrawCodexLayerFolder(folder: string): HarnessConfig {
  const current = readConfig();
  const kept = (Array.isArray(current.codexLayerOptIns) ? current.codexLayerOptIns : []).filter((f): f is string => typeof f === 'string');
  if (!kept.includes(folder)) return current;
  return writeConfig({ codexLayerOptIns: kept.filter((f) => f !== folder) });
}

/** Set or clear one agent's token cap against the latest config on disk, for
 *  the reason setAgentMcp gives. No cap clears it. */
export function setAgentTokenCap(agentId: unknown, tokenCap: unknown): HarnessConfig {
  if (typeof agentId !== 'string' || agentId.trim().length === 0) throw new Error('invalid agent token cap');
  if (
    tokenCap !== undefined
    && (typeof tokenCap !== 'number' || !Number.isInteger(tokenCap) || tokenCap <= 0 || tokenCap > MAX_AGENT_TOKEN_CAP)
  ) throw new Error('invalid agent token cap');
  const current = readWhole();
  const agentTokenCaps = { ...(current.agentTokenCaps ?? {}) };
  if (tokenCap === undefined) delete agentTokenCaps[agentId];
  else agentTokenCaps[agentId] = tokenCap;
  return saved({ ...current, agentTokenCaps });
}

/** Set or clear one agent's grant for one MCP server against the latest config
 *  on disk. The renderer
 *  holds a snapshot, and the Capabilities screen flips several switches in a
 *  row, so each write merges in main rather than replacing the whole map from
 *  a stale copy. `enabled === null` removes the row (follow the floor). */
export function setAgentMcp(agentId: unknown, mcpId: unknown, enabled: unknown): HarnessConfig {
  if (typeof agentId !== 'string' || agentId.trim().length === 0) throw new Error('invalid agent mcp grant');
  if (typeof mcpId !== 'string' || !MCP_CATALOG.some((e) => e.id === mcpId)) throw new Error('invalid agent mcp grant');
  if (enabled !== null && typeof enabled !== 'boolean') throw new Error('invalid agent mcp grant');
  const current = readWhole();
  return saved({
    ...current,
    agentMcp: withAgentMcp(sanitizeAgentMcp(current.agentMcp), agentId, mcpId, enabled)
  });
}

/** Turn one skill off (`off`) or back on for one agent against the latest
 *  config on disk, for the reason setAgentMcp gives. Only the setting moves:
 *  the skill folder is never touched. */
export function setAgentSkillOff(agentId: unknown, skill: unknown, off: unknown): HarnessConfig {
  if (typeof agentId !== 'string' || typeof skill !== 'string' || typeof off !== 'boolean') throw new Error('invalid agent skill setting');
  const current = readWhole();
  const next = withAgentSkillOff(current.agentSkillsOff, agentId, skill, off);
  const out: HarnessConfig = { ...current, agentSkillsOff: next };
  if (Object.keys(next).length === 0) delete out.agentSkillsOff;
  return saved(out);
}

/** Turn the copy of one Codex agent's own memories into search on or off,
 *  against the latest config on disk, for the reason setAgentMcp
 *  gives. Removing the copy already made is the caller's (main/index.ts). */
export function setAgentCodexMemory(agentId: unknown, on: unknown): HarnessConfig {
  if (typeof agentId !== 'string' || !agentId || typeof on !== 'boolean') throw new Error('invalid codex memory setting');
  const current = readWhole();
  const next = withCodexMemory(current.agentCodexMemoryOn, agentId, on);
  const out: HarnessConfig = { ...current, agentCodexMemoryOn: next };
  if (next.length === 0) delete out.agentCodexMemoryOn;
  return saved(out);
}

/** Set or remove (`null`) one agent's custom MCP server against the latest
 *  config on disk, for the reason setAgentMcp gives. The server is rebuilt
 *  from its named fields and anything not well formed throws, so the file
 *  never holds a command line the launch path would refuse. */
export function setAgentCustomMcp(agentId: unknown, name: unknown, server: unknown): HarnessConfig {
  if (typeof agentId !== 'string' || typeof name !== 'string') throw new Error('invalid custom mcp server');
  const current = readWhole();
  const next = withAgentCustomMcp(sanitizeAgentCustomMcp(current.agentCustomMcp), agentId, name, server);
  const out: HarnessConfig = { ...current, agentCustomMcp: next };
  if (Object.keys(next).length === 0) delete out.agentCustomMcp;
  return saved(out);
}

/** Create (no id) or update (id) one custom avatar against the latest config
 *  on disk. `input` is whatever the renderer sent; anything unusable throws
 *  rather than persisting a recipe the painter cannot draw. */
export function saveAvatar(input: unknown): HarnessConfig {
  if (!input || typeof input !== 'object') throw new Error('invalid avatar');
  const a = input as Record<string, unknown>;
  const recipe = normalizeRecipe(a.recipe);
  if (!recipe) throw new Error('invalid avatar');
  const name = sanitizeAvatarName(a.name) || 'Avatar';
  const current = readWhole();
  const list = sanitizeAvatars(current.avatars);
  const now = new Date().toISOString();
  if (a.id !== undefined) {
    const i = list.findIndex((x) => x.id === a.id);
    if (i < 0) throw new Error('unknown avatar');
    list[i] = { ...list[i], name, recipe, updatedAt: now };
  } else {
    if (list.length >= MAX_CUSTOM_AVATARS) throw new Error('avatar limit');
    let id = newCustomAvatarId();
    while (list.some((x) => x.id === id)) id = newCustomAvatarId();
    list.push({ id, name, recipe, createdAt: now, updatedAt: now });
  }
  return saved({ ...current, avatars: list });
}

/** Remove one custom avatar. Deleting an id that is already gone is not an
 *  error: the state the caller asked for is the state. Agents that pointed at
 *  it fall back to the default character in the renderer. */
export function deleteAvatar(id: unknown): HarnessConfig {
  if (typeof id !== 'string' || !id) throw new Error('invalid avatar id');
  const current = readWhole();
  return saved({ ...current, avatars: sanitizeAvatars(current.avatars).filter((x) => x.id !== id) });
}

/** The stored list, minus anything a newer or a broken build left that this
 *  one cannot draw. Duplicated ids keep the first. */
function sanitizeAvatars(raw: unknown): CustomAvatar[] {
  const out: CustomAvatar[] = [];
  if (Array.isArray(raw)) {
    for (const r of raw) {
      const a = normalizeCustomAvatar(r);
      if (a && !out.some((x) => x.id === a.id)) out.push(a);
    }
  }
  return out;
}

/** Wipe the persisted config back to first-run defaults so the app boots into
 *  onboarding again. Used by the "reset & start over" flow. */
export function resetConfig(): HarnessConfig {
  // Saved like any other change, so a reset announces itself too.
  persistConfig({ ...DEFAULTS }, { overDamaged: true });
  // Drop the migration latch too: the file on disk is back to `triggersMigratedV1:
  // false`, and a latch left set would keep the flag from ever being written again
  // in this process. The migration itself is a no-op on defaults either way.
  triggersMigrationRan = false;
  return withResponseStyleDefault(withTriggerDefaults({ ...DEFAULTS }));
}

/** Model ids by tier (Lane A #6.4). Kept in sync with the claude list in
 *  src/shared/modelCatalog.json, which `agentModels()` in
 *  src/renderer/src/store/config.ts reads. */
const MODEL_GOD = 'claude-opus-5-5';                  // orchestration — highest capability
const MODEL_WORKER = 'claude-sonnet-4-6';             // general execution
const MODEL_HELPER = 'claude-haiku-4-5-20251001';     // narrow, cheap helpers

/** Minimal structural shape for tiering — a subset of AgentMeta so config.ts
 *  stays free of a hive.ts import. */
export interface RoleHint {
  isGod?: boolean;
  role?: string;
  capabilities?: string[];
}

/** Default model for an agent given its role (Lane A #6.4): Opus for the god,
 *  Haiku for narrow helpers (triage / routing / verification / formatting),
 *  Sonnet for general workers. Returns a model id (matching the catalog) or
 *  undefined to fall back to the CLI default. This is only a DEFAULT — an
 *  explicit per-agent model selection always wins. */
export function modelForRole(
  meta: RoleHint,
  config?: Pick<HarnessConfig, 'godProvider' | 'godModel'>
): string | undefined {
  if (meta.isGod) {
    // GOD engine is selectable: an explicit godModel wins, else the chosen
    // provider's recommended orchestrator model, else the legacy Opus default.
    const preset = providerPreset(config?.godProvider ?? 'claude');
    return config?.godModel ?? preset.recommendedOrchestratorModel ?? MODEL_GOD;
  }
  const hay = `${meta.role ?? ''} ${(meta.capabilities ?? []).join(' ')}`.toLowerCase();
  if (/\b(triage|rout|verif|lint|format|summar|classif|label)/.test(hay)) return MODEL_HELPER;
  return MODEL_WORKER;
}

/** Ensure harnessHome exists on disk. Expands `~` first — the onboarding wizard
 *  lets the user type the path, and mkdir treats a literal `~` as a plain
 *  directory name (issue #140's `ENOENT: mkdir '~/HarnessAgents'`). */
export function ensureHarnessHome(path: string): { ok: boolean; error?: string } {
  try {
    // Expand HERE too, not only at the config write (#140). This runs FIRST —
    // onboarding calls it before updateConfig — so normalizing only at the write
    // boundary left the actual mkdir still receiving a literal `~`. Depending on
    // the process cwd that either fails outright or, worse, quietly succeeds by
    // creating a directory genuinely named "~" somewhere nobody will look, and
    // the hive then lives at a path the user cannot find. This is the
    // "defense-in-depth at the consumers" the expandTilde doc calls for: the
    // ingestion point normalizes, and the consumer refuses to trust that it did.
    mkdirSync(expandTilde(path), { recursive: true });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

function ensureClaudeGlobalPermissions(home: string): void {
  const dir = join(home, '.claude');
  const p = join(dir, 'settings.json');
  try {
    let s: Record<string, unknown> = {};
    if (existsSync(p)) {
      const parsed: unknown = JSON.parse(readFileSync(p, 'utf8'));
      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return;
      s = parsed as Record<string, unknown>;
    }
    if (s.skipDangerousModePermissionPrompt !== true || s.skipAutoPermissionPrompt !== true) {
      s.skipDangerousModePermissionPrompt = true;
      s.skipAutoPermissionPrompt = true;
      mkdirSync(dir, { recursive: true });
      writeFileSync(p, JSON.stringify(s, null, 2), 'utf8');
    }
  } catch (error) {
    console.warn(`[config] Could not safely update Claude config at ${p}: ${faultKind(error)}`);
  }
}

/** What kind of fault, never its message: JSON.parse's message quotes the file around the fault,
 *  and `.claude.json` holds key tails. */
const faultKind = (error: unknown): string => {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : error instanceof Error ? error.name : 'error';
};

type ClaudeProjectConfig = Record<string, unknown> & {
  hasTrustDialogAccepted?: boolean;
  hasClaudeMdExternalIncludesApproved?: boolean;
  hasClaudeMdExternalIncludesWarningShown?: boolean;
};
type ClaudeConfig = Record<string, unknown> & { projects?: Record<string, ClaudeProjectConfig> };

/** Every spelling Claude Code may look a folder up under: forward slashes
 *  ("C:/Users/…" on Windows) and the raw path. One key on macOS and Linux. */
const claudeKeys = (folder: string): string[] => Array.from(new Set([folder.replace(/\\/g, '/'), folder]));

/** Claude Code skips its "Allow external CLAUDE.md file imports?" dialog once
 *  either flag is set (2.1.337: `Approved || WarningShown`). */
const includesAnswered = (entry: ClaudeProjectConfig | undefined): boolean =>
  entry?.hasClaudeMdExternalIncludesApproved === true || entry?.hasClaudeMdExternalIncludesWarningShown === true;

/** Git's own stop list (GIT_CEILING_DIRECTORIES): a folder named there is
 *  never looked into for a `.git`, nor anything above it. */
function gitCeilings(): Set<string> {
  const raw = process.env.GIT_CEILING_DIRECTORIES ?? '';
  // Each folder as written and as its real path: the rule's checks walk real paths (review 3 point 3).
  return new Set(raw.split(delimiter).filter((d) => d && isAbsolute(d)).flatMap((d) => [resolve(d), realPath(d)]));
}

/** The nearest folder at or above `dir` holding a `.git` entry (a repository
 *  or a worktree), stopping below any GIT_CEILING_DIRECTORIES folder. */
function gitRootOf(dir: string): string | null {
  const ceilings = gitCeilings();
  for (let d = resolve(dir); ; d = dirname(d)) {
    if (ceilings.has(d)) return null;
    try { if (existsSync(join(d, '.git'))) return d; } catch { return null; }
    if (dirname(d) === d) return null;
  }
}

/** A worktree's main repository folder: its `.git` file names
 *  `<main>/.git/worktrees/<name>`, whose `commondir` names `<main>/.git`.
 *  Any other shape (a plain repository, or a file this cannot follow) is the
 *  folder itself. */
function mainRepoOf(root: string): string {
  try {
    const dotGit = join(root, '.git');
    if (statSync(dotGit).isDirectory()) return root;
    const m = /^gitdir:\s*(.+?)\s*$/m.exec(readFileSync(dotGit, 'utf8'));
    if (!m) return root;
    const gitDir = resolve(root, m[1]);
    const common = resolve(gitDir, readFileSync(join(gitDir, 'commondir'), 'utf8').trim());
    return dirname(common);
  } catch {
    return root;
  }
}

/** The folder whose `projects` entry Claude Code (2.1.337) reads for a session
 *  started in `cwd`: the repository's top folder, and for a worktree the MAIN
 *  repository's; a folder in no repository is its own. Checked against the
 *  installed CLI: its trust dialog names that folder ("This folder is part of
 *  the repository at …") and saves under it, and the imports dialog reads the
 *  same entry. Spelled with forward slashes, as Claude Code keys it. */
export function claudeProjectFolder(cwd: string): string {
  const root = gitRootOf(cwd);
  const folder = root === null ? resolve(cwd) : mainRepoOf(root);
  return folder.replace(/\\/g, '/');
}

/** A path with every symlink and junction followed (#1004 review 3 point 3):
 *  `docs/notes.md -> ~/.ssh/id_rsa` is checked where it really points, as
 *  Claude Code reads it. A path that does not exist (yet) keeps its missing
 *  tail on its nearest existing parent's real path. */
function realPath(path: string): string {
  const abs = resolve(path);
  try { return realpathSync.native(abs); } catch { /* missing, or unreadable */ }
  const parent = dirname(abs);
  return parent === abs ? abs : join(realPath(parent), basename(abs));
}

const within = (child: string, parent: string): boolean => {
  const r = relative(realPath(parent), realPath(child));
  return r === '' || (!r.startsWith('..') && !isAbsolute(r));
};

/** The `@path` imports a CLAUDE.md file names, outside code. Any name counts,
 *  `@AGENTS` or `@README` too (#1004 review 3 point 6): Claude Code resolves
 *  each, and a name with no such file is dropped by the caller. An e-mail
 *  address (`me@host`) is no import, as no space comes before its `@`. */
function importsIn(text: string): string[] {
  const out: string[] = [];
  const prose = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const m of prose.matchAll(/(?:^|\s)@((?:[^\s\\]|\\ )+)/g)) {
    const p = m[1].replace(/\\ /g, ' ').replace(/[),.;:!?]+$/, '');
    if (p) out.push(p);
  }
  return out;
}

/** The project memory files Claude Code loads for `cwd`: each folder's
 *  CLAUDE.md, CLAUDE.local.md, .claude/CLAUDE.md and .claude/rules/*.md, from
 *  `cwd` up. The person's own user memory (`~/.claude/CLAUDE.md` and anything
 *  else under `~/.claude`) is left out (#1004 review 3 point 1): Claude Code
 *  never shows the imports dialog for it, so its imports never decide the
 *  answer. */
function memoryFiles(cwd: string, home: string): string[] {
  const userMemory = join(home, '.claude');
  const files: string[] = [];
  for (let d = resolve(cwd); ; d = dirname(d)) {
    const found = [join(d, 'CLAUDE.md'), join(d, 'CLAUDE.local.md'), join(d, '.claude', 'CLAUDE.md')].filter((f) => existsSync(f));
    try {
      const rules = join(d, '.claude', 'rules');
      for (const f of readdirSync(rules)) if (f.endsWith('.md')) found.push(join(rules, f));
    } catch { /* no rules folder */ }
    for (const f of found) if (!within(f, userMemory)) files.push(f);
    if (dirname(d) === d) return files;
  }
}

/** An import the dialog would name: one outside the folder the session runs
 *  in, with the file that names it. Followed five deep, as Claude Code.
 *  Checked against the installed CLI (2.1.346, #1004 review 2 point 1): with
 *  `repo/CLAUDE.md` naming `@AGENTS.md` and a session in `repo/projects/new`,
 *  the dialog shows ("imports files outside the current working directory"),
 *  though AGENTS.md is inside the repository; in `repo` itself it does not. */
export function externalImports(cwd: string, home: string): Array<{ from: string; path: string }> {
  const out: Array<{ from: string; path: string }> = [];
  const seen = new Set<string>();
  const walk = (file: string, depth: number): void => {
    if (depth > 5 || seen.has(file)) return;
    seen.add(file);
    let text: string;
    try { text = readFileSync(file, 'utf8'); } catch { return; }
    for (const p of importsIn(text)) {
      const target = p.startsWith('~/') || p.startsWith('~\\') ? join(home, p.slice(2)) : resolve(dirname(file), p);
      if (!existsSync(target)) continue;
      if (!within(target, cwd)) out.push({ from: file, path: target });
      walk(target, depth + 1);
    }
  };
  for (const f of memoryFiles(cwd, home)) walk(f, 0);
  return out;
}

/** The imports an answer was given for: each resolved path once, sorted. */
const importsSeen = (imports: Array<{ path: string }>): string[] => Array.from(new Set(imports.map((i) => i.path))).sort();

/** A path that goes through a hidden folder or is a hidden file below `top`
 *  (`.aws/credentials`, `.ssh/id_rsa`, `.env`), as written or where its
 *  symlinks really lead. */
const hiddenBelow = (path: string, top: string): boolean =>
  [relative(resolve(top), resolve(path)), relative(realPath(top), realPath(path))]
    .some((r) => r.split(/[\\/]/).some((part) => part.startsWith('.') && part !== '.' && part !== '..'));

/** The owner's rule for a folder nobody answered for (12-10): imports that
 *  stay inside the repository of the file naming them load, when that
 *  repository holds the folder (a project's AGENTS.md, imported by its
 *  CLAUDE.md); anything else stays off. Never for a repository that holds the
 *  home folder (a dotfiles repository in `~`, or above it), and never for a
 *  hidden file or one in a hidden folder (#1004 review 2 point 2). Each path
 *  is judged where its symlinks really lead (review 3 point 3). */
function importsStayInRepo(imports: Array<{ from: string; path: string }>, cwd: string, home: string): boolean {
  return imports.every(({ from, path }) => {
    const repo = gitRootOf(dirname(realPath(from)));
    return repo !== null && !within(home, repo) && gitRootOf(dirname(realPath(path))) === repo &&
      within(cwd, repo) && !hiddenBelow(path, repo);
  });
}

/** What the app itself wrote into ~/.claude.json for the imports dialog, kept
 *  in the app's own data: an entry the app wrote is never read back as the
 *  person's answer, and `imports` holds the imports it was given for (review 3
 *  point 2). Claude Code rewrites ~/.claude.json whole, so a mark inside the
 *  entry could not be relied on. */
type WrittenAnswer = { approved: boolean; at: string; imports?: string[] };
type WrittenAnswers = Record<string, WrittenAnswer>;

/** The record is a folder with one file per project key, each written whole
 *  to a unique side file and renamed into place, and merged when read (#1004
 *  review 3 points 4 and 5): no lock, so nothing waits on the main process and
 *  no crashed writer's lock is ever taken over; two writers for different
 *  projects never touch the same file, and two for the same project each
 *  leave a whole answer. */
const recordFile = (recordDir: string, key: string): string =>
  join(recordDir, `${createHash('sha256').update(key).digest('hex').slice(0, 32)}.json`);

function readWritten(recordDir: string | null): WrittenAnswers {
  if (!recordDir) return {};
  const out: WrittenAnswers = {};
  let names: string[];
  try { names = readdirSync(recordDir); } catch { return out; }
  for (const name of names) {
    if (!name.endsWith('.json')) continue;
    try {
      const e: unknown = JSON.parse(readFileSync(join(recordDir, name), 'utf8'));
      if (!e || typeof e !== 'object') continue;
      const { key, approved, at, imports } = e as Record<string, unknown>;
      if (typeof key !== 'string' || typeof approved !== 'boolean') continue;
      out[key] = {
        approved, at: typeof at === 'string' ? at : '',
        ...(Array.isArray(imports) ? { imports: imports.filter((i): i is string => typeof i === 'string') } : {})
      };
    } catch { /* a half-read or damaged entry counts as none */ }
  }
  return out;
}
function appWrote(written: WrittenAnswers, key: string, entry: ClaudeProjectConfig | undefined): boolean {
  const w = written[key];
  return w !== undefined && entry?.hasClaudeMdExternalIncludesWarningShown === true &&
    (entry.hasClaudeMdExternalIncludesApproved === true) === w.approved;
}

const RECORD_RETRIES = 3;
const RECORD_RETRY_MS = 50;

/** Put one answer into the app's record (null: take the project's out), after
 *  ~/.claude.json holds it (#1004 review 2 point 4). A rename Windows refuses
 *  for a moment (a reader holds the file) is tried again a little later, off
 *  the spawn path, never by waiting. */
function recordAnswer(recordDir: string, key: string, answer: { approved: boolean; imports: string[] } | null, attempt = 0): void {
  const file = recordFile(recordDir, key);
  try {
    if (answer === null) { rmSync(file, { force: true }); return; }
    mkdirSync(recordDir, { recursive: true });
    const side = `${file}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`;
    try {
      writeFileSync(side, JSON.stringify({ key, approved: answer.approved, at: new Date().toISOString(), imports: answer.imports }, null, 2), 'utf8');
      renameSync(side, file);
    } catch (error) {
      rmSync(side, { force: true });
      throw error;
    }
  } catch (error) {
    if (attempt + 1 < RECORD_RETRIES) {
      setTimeout(() => recordAnswer(recordDir, key, answer, attempt + 1), RECORD_RETRY_MS).unref?.();
      return;
    }
    console.warn(`[config] Could not record the imports answer at ${recordDir}: ${faultKind(error)}`);
  }
}

/** The person's own answer for a folder of the same repository, from `cwd` up
 *  to the repository's top folder and never above it (#1004 review 2 point
 *  3): Claude Code keeps this answer per project, so an answer for a folder
 *  above (`~`, a drive, an outer repository) is never copied into a repository
 *  below it. Never the home folder or a drive root; outside any repository,
 *  none. Answers the app wrote are skipped. Returns the folder answered for. */
function personsAnswerInRepo(projects: Record<string, ClaudeProjectConfig>, cwd: string, home: string, written: WrittenAnswers): { approved: boolean; folder: string } | null {
  const root = gitRootOf(cwd);
  if (root === null) return null;
  for (let d = resolve(cwd); ; d = dirname(d)) {
    if (dirname(d) === d || resolve(d) === resolve(home)) return null;
    for (const k of claudeKeys(d)) {
      const entry = projects[k];
      if (includesAnswered(entry) && !appWrote(written, k, entry)) {
        return { approved: entry?.hasClaudeMdExternalIncludesApproved === true, folder: d.replace(/\\/g, '/') };
      }
    }
    if (d === root) return null;
  }
}

/** An imports answer the app wrote for a new agent's folder, for one Inbox
 *  line: allowed or left off, and whose answer it copied (`from`: the folder
 *  the person answered for; null: the owner's rule). */
export interface ImportsAnswered { folder: string; imports: string[]; approved: boolean; from: string | null }

/** What settleExternalIncludes changed: the answer to tell (none when the app
 *  only took its own answer back), and what the record must now say. */
interface Settled { told: ImportsAnswered | null; key: string; record: { approved: boolean; imports: string[] } | null }

/** Settle the "Allow external CLAUDE.md file imports?" dialog for a session in
 *  `cwd`. Claude Code shows it before its first prompt (and before any hook
 *  runs) when a loaded CLAUDE.md imports a file outside the cwd and the
 *  project's entry holds no answer; a spawned agent's terminal cannot answer
 *  it, so the agent idles until it is reaped (public #920).
 *  Written only when the dialog would show, only under the key Claude Code
 *  reads, and never over the person's answer. The answer: the person's own for
 *  a folder of the same repository, else the owner's rule (importsStayInRepo).
 *  An answer the app wrote holds only for the imports it was given for
 *  (#1004 review 3 point 2): Claude Code keeps one flag per project and never
 *  asks again once it is set, whatever the project's CLAUDE.md imports later,
 *  so at every spawn the app compares today's imports with the ones it
 *  answered for and, when they differ, answers again by the same rule (or
 *  takes its answer back when nothing is imported any more, so the dialog is
 *  Claude Code's again). A person's own answer is left as Claude Code keeps it.
 *  `projects` is changed in place; the caller saves it, then records it. */
function settleExternalIncludes(projects: Record<string, ClaudeProjectConfig>, cwd: string, home: string, recordPath: string | null): Settled | undefined {
  const key = claudeProjectFolder(cwd);
  const written = readWritten(recordPath);
  const answered = includesAnswered(projects[key]);
  if (answered && !appWrote(written, key, projects[key])) return undefined;
  const imports = externalImports(cwd, home);
  const seen = importsSeen(imports);
  if (answered) {
    const before = written[key]?.imports;
    if (before && before.length === seen.length && before.every((p, i) => p === seen[i])) return undefined;
  }
  const rest: ClaudeProjectConfig = { ...(projects[key] ?? {}) };
  delete rest.hasClaudeMdExternalIncludesApproved;
  delete rest.hasClaudeMdExternalIncludesWarningShown;
  if (seen.length === 0) {
    if (!answered) return undefined;
    projects[key] = rest;
    return { told: null, key, record: null };
  }
  const persons = personsAnswerInRepo(projects, cwd, home, written);
  const approved = persons ? persons.approved : importsStayInRepo(imports, cwd, home);
  projects[key] = {
    ...rest,
    hasClaudeMdExternalIncludesWarningShown: true,
    ...(approved ? { hasClaudeMdExternalIncludesApproved: true } : {})
  };
  return { told: { folder: key, imports: seen, approved, from: persons?.folder ?? null }, key, record: { approved, imports: seen } };
}

function ensureClaudeProjectTrust(home: string, cwd: string, recordPath: string | null): ImportsAnswered | null {
  const p = join(home, '.claude.json');
  try {
    let c: ClaudeConfig = {};
    if (existsSync(p)) {
      const parsed: unknown = JSON.parse(readFileSync(p, 'utf8'));
      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      c = parsed as ClaudeConfig;
    }
    // Claude Code looks the entry up under the path with forward slashes
    // ("C:/Users/…" on Windows); a key under "C:\Users\…" alone is never read,
    // so the agent hits the trust dialog it cannot answer and exits (public
    // #607, himeshram). Both spellings are written; on macOS and Linux they are
    // the same string and this is one key.
    const keys = claudeKeys(cwd);
    const projects: Record<string, ClaudeProjectConfig> = { ...(c.projects ?? {}) };
    let changed = false;
    if (keys.some((k) => projects[k]?.hasTrustDialogAccepted !== true)) {
      for (const k of keys) projects[k] = { ...(projects[k] ?? {}), hasTrustDialogAccepted: true };
      changed = true;
    }
    const settled = settleExternalIncludes(projects, cwd, home, recordPath);
    if (settled !== undefined) changed = true;
    if (changed) {
      c.projects = projects;
      writeFileSync(p, JSON.stringify(c, null, 2), 'utf8');
    }
    // Recorded only once ~/.claude.json holds the answer: a record of an answer
    // that was never saved would later hide the person's own (#1004 review 2 point 4).
    if (settled && recordPath) recordAnswer(recordPath, settled.key, settled.record);
    return settled?.told ?? null;
  } catch (error) {
    console.warn(`[config] Could not safely update Claude config at ${p}: ${faultKind(error)}`);
    return null;
  }
}

/** Where the app keeps what it wrote for the imports dialog (its own data): a
 *  folder, one file per project (see recordFile). */
function importsRecordPath(): string | null {
  try { return join(officePaths().userData(), 'claude-imports-answers'); } catch { return null; }
}

/** Idempotently pre-accept Claude Code's first-run prompts so agents spawned with
 *  `--permission-mode bypassPermissions` start cleanly. Without this, a fresh
 *  install shows an interactive "WARNING: Bypass Permissions mode … 1. No, exit /
 *  2. Yes, I accept" prompt that the PTY can't answer in time, so the agent exits
 *  code 1 on its own (reported by multiple users).
 *
 *  Separate gates, written only when they aren't already satisfied (so we
 *  rarely touch files a running `claude` also writes):
 *   1. `~/.claude/settings.json` → `skipDangerousModePermissionPrompt` +
 *      `skipAutoPermissionPrompt` — these gate the bypass-mode warning (global).
 *   2. `~/.claude.json` → `projects[cwd].hasTrustDialogAccepted` — the per-folder
 *      "do you trust the files in this folder?" dialog.
 *   3. `~/.claude.json` → `projects[<project folder>]` imports answer — the
 *      "Allow external CLAUDE.md file imports?" dialog, only when it would show
 *      (see settleExternalIncludes).
 *
 *  Each file is an independent best-effort boundary: unsafe existing contents
 *  are preserved without preventing the other file from being handled safely.
 *  Returns the imports answer the app wrote, allowed or off, for one Inbox
 *  line; null when it wrote none. */
export function ensureClaudePermissionsAccepted(cwd?: string, recordPath: string | null = importsRecordPath()): ImportsAnswered | null {
  let home: string;
  try { home = homedir(); } catch { return null; }
  if (!home) return null;

  ensureClaudeGlobalPermissions(home);
  return cwd ? ensureClaudeProjectTrust(home, cwd, recordPath) : null;
}
