import { useEffect, useRef, useState } from 'react';
import { useStore, selectedAgent } from '@/store/store';
import { loadModelCatalog } from '@/store/config';
import { startMockLoop, stopMockLoop } from '@/store/mockEvents';
import type { HarnessConfig } from '@/store/config';
import { DEFAULT_ORG_TRIGGER } from '@shared/triggers';
import { OfficeFloor } from '@/scene/office/OfficeFloor';
import { useHive } from '@/hooks/useHive';
import { useResolvedOrchestratorName } from '@/hooks/useResolvedOrchestratorName';
import { useOrchestratorNameSync } from '@/i18n/useOrchestratorNameSync';
import { useDirectionSync } from '@/i18n/useDirection';
import { useArabicTerminalSync } from '@/terminal/useArabicTerminalSync';
import { MemoryPanel } from '@/components/MemoryPanel';
import { AgentDetailPanel } from '@/components/AgentDetailPanel';
import { AgentStrip } from '@/components/AgentStrip';
import { AddAgentModal } from '@/components/AddAgentModal';
import { OrchestratorBooting } from '@/components/OrchestratorBooting';
import { OnboardingWizard } from '@/components/OnboardingWizard';
import { HivePicker } from '@/components/HivePicker';
import { QuitWarningModal, type ClosingTimeState } from '@/components/QuitWarningModal';
import { CompletionToast } from '@/realtime/CompletionToast';
import { UpdateToast } from '@/components/UpdateToast';
import { UpdateBadge } from '@/components/UpdateBadge';
import { useAppTheme, toggleAppTheme } from '@/design/theme';
import { SettingsModal, type Section as SettingsSection } from '@/components/SettingsModal';
import { PixelPanel } from '@/components/PixelPanel';
import { PixelButton } from '@/components/PixelButton';
import { Icon } from '@/components/Icon';
import { SidebarSplitter } from '@/components/SidebarSplitter';
import { acquireTerminal, notifyThemeChangeAll } from '@/components/terminalPool';
import { FullscreenTerminal } from '@/components/FullscreenTerminal';
import { TaskDetailOverlay } from '@/components/TaskDetailOverlay';
import { IdePanel } from '@/ide/IdePanel';
import { useHoldOptionToTalk } from '@/freeflow/holdOption';
import brandLogo from '@brand/logo.png?url';
import { DEFAULT_THEME_ID } from '@shared/themePack';
import { readViewScreenCollapsed, writeViewScreenCollapsed } from '@/components/viewScreenPreference';
import { FloorRail } from '@/components/FloorRail';
import { FloorsModal } from '@/components/FloorsModal';
import { NewFloorModal } from '@/components/NewFloorModal';
import { resetFloorAgents, seedFloorSquad } from '@/utils/floorAgents';
import type { FloorAgentPreview, FloorsSnapshot } from '@shared/floors';

// Injected at build time from package.json (see electron.vite.config.ts).
declare const __APP_VERSION__: string;

export function App() {
  // Point every {{orchestratorName}} string at the orchestrator's real, renameable name.
  useOrchestratorNameSync();
  // Mirror the document only for a user who has picked an RTL app language.
  useDirectionSync();
  // Let terminals that are ALREADY open follow a language switch too.
  useArabicTerminalSync();
  const agent = useStore(selectedAgent);
  const agents = useStore(s => s.agents);
  const agentCount = agents.length;
  const bootingOrchestratorName = useResolvedOrchestratorName();
  const addAgentOpen = useStore(s => s.addAgentOpen);
  const setAddAgentOpen = useStore(s => s.setAddAgentOpen);
  const clearPendingHires = useStore(s => s.clearPendingHires);
  const orchestratorStatus = useStore(s => s.orchestratorStatus);
  const fullscreenAgentId = useStore(s => s.fullscreenAgentId);
  const appThemeNow = useAppTheme();
  const sidebarWidth = useStore(s => s.sidebarWidth);
  const setSidebarWidth = useStore(s => s.setSidebarWidth);
  const ideOpen = useStore(s => s.ideOpen);
  const setIdeOpen = useStore(s => s.setIdeOpen);

  const [config, setConfig] = useState<HarnessConfig | null>(null);
  // Whether the user has passed the launch-time hive picker this session. Starts
  // true (skip the picker) right after a hive SWITCH — changeHome relaunches and
  // leaves a one-shot localStorage flag so we don't bounce back onto the picker for
  // the hive we just chose. Also set true on onboarding completion (below).
  const [hiveOpened, setHiveOpened] = useState<boolean>(() => {
    try {
      if (window.localStorage.getItem('cth.skipHivePickerOnce')) {
        window.localStorage.removeItem('cth.skipHivePickerOnce');
        return true;
      }
    } catch { /* localStorage unavailable — show the picker */ }
    // A secondary floor view already has its folder (chosen in New Floor); the picker is
    // for the primary floor's launch only. Showing it here put floor 1's folder up as "current".
    try {
      if (new URLSearchParams(window.location.search).has('floor') && window.cth?.harnessHomeSync?.()) return true;
    } catch { /* fall through to the picker */ }
    // When the app is resuming a multi-floor session (saved floors were reopened), the
    // primary floor resumes its workspace too instead of stopping on the picker.
    try {
      if (window.cth?.floorsResumedSync?.() && window.cth?.harnessHomeSync?.()) return true;
    } catch { /* fall through to the picker */ }
    return false;
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  /** Which tab Settings opens on. Set by a `cth:open-settings` deep link, reset
   *  to undefined (→ General) whenever the modal is opened the normal way. */
  const [settingsSection, setSettingsSection] = useState<SettingsSection | undefined>(undefined);
  const [quitWarn, setQuitWarn] = useState<{ ptyCount: number } | null>(null);
  const [closing, setClosing] = useState<ClosingTimeState | null>(null);
  const [vpWidth, setVpWidth] = useState<number>(window.innerWidth);
  const [viewScreenCollapsed, setViewScreenCollapsed] = useState(() => readViewScreenCollapsed());
  const toggleViewScreen = (): void => {
    const next = !viewScreenCollapsed;
    setViewScreenCollapsed(next);
    writeViewScreenCollapsed(next);
  };

  const [floorsModalOpen, setFloorsModalOpen] = useState(false);
  const [newFloorOpen, setNewFloorOpen] = useState(false);
  const [floorNote, setFloorNote] = useState<string | null>(null);
  const [floorsSnapshot, setFloorsSnapshot] = useState<FloorsSnapshot | null>(null);
  const lastReportedAgents = useRef('');

  // Subscribe to the shared floor list from this isolated floor renderer.
  useEffect(() => {
    let active = true;
    if (window.cth?.floors?.list) {
      window.cth.floors.list().then((snap) => {
        if (active) setFloorsSnapshot(snap);
      }).catch(() => { /* ignore */ });
    }
    const unsub = window.cth?.floors?.onChanged?.((snap) => {
      if (active) setFloorsSnapshot(snap);
    });
    return () => {
      active = false;
      unsub?.();
    };
  }, []);

  // Sync this window's live agent lineup to main for the Tower Overview and Discord Rail
  useEffect(() => {
    if (!window.cth?.floors?.reportAgents) return;
    const previews: FloorAgentPreview[] = agents.map((a) => ({
      id: a.id,
      name: a.name,
      character: a.character,
      status: a.status,
      isOrchestrator: a.isOrchestrator,
      action: a.action
    }));
    // `agents` changes on every progress tick; only tell main (which re-broadcasts to every
    // floor) when something the Tower actually shows has changed.
    const sig = JSON.stringify(previews);
    if (sig === lastReportedAgents.current) return;
    lastReportedAgents.current = sig;
    void window.cth.floors.reportAgents(previews);
  }, [agents]);

  // Hire this floor's starting squad (chosen in New Floor). Main hands it over exactly once,
  // so reloading the window never re-hires. Waits for the snapshot so the floor folder is known.
  const squadTaken = useRef(false);
  useEffect(() => {
    if (squadTaken.current || !floorsSnapshot || !window.cth?.floors?.takeSquad) return;
    const me = floorsSnapshot.floors.find((f) => f.floorNumber === floorsSnapshot.currentFloorNumber);
    const home = me?.home;
    if (!home) return;
    squadTaken.current = true;
    void window.cth.floors.takeSquad().then(async (preset) => {
      if (!preset) return;
      const res = await seedFloorSquad(preset, home);
      if (res.failures.length) setFloorNote(`Squad: hired ${res.hired}, ${res.failures.length} failed (${res.failures[0]})`);
    }).catch(() => { /* best-effort */ });
  }, [floorsSnapshot]);

  // App menu → File → New Floor opens the same flow as the rail's "+".
  useEffect(() => {
    const off = window.cth?.floors?.onNewFloorRequested?.(() => setNewFloorOpen(true));
    return () => { off?.(); };
  }, []);

  // "Reset all agents" for this floor, requested from any window's Building Tower.
  useEffect(() => {
    const off = window.cth?.floors?.onResetAgents?.(() => {
      void resetFloorAgents().then((res) => {
        setFloorNote(
          res.failures.length
            ? `Reset ${res.reset} agent${res.reset === 1 ? '' : 's'}; ${res.failures.length} failed (${res.failures[0]})`
            : `Reset ${res.reset} agent${res.reset === 1 ? '' : 's'} with fresh sessions. Memory kept.`
        );
      });
    });
    return () => { off?.(); };
  }, []);

  useEffect(() => {
    if (!floorNote) return;
    const t = setTimeout(() => setFloorNote(null), 8000);
    return () => clearTimeout(t);
  }, [floorNote]);

  // Global hotkeys for Building Tower (Ctrl+B / Cmd+B), New Floor (Ctrl+Shift+N / Cmd+Shift+N),
  // and agent switching (Ctrl+[ / Ctrl+] or Alt+Left / Alt+Right)
  useEffect(() => {
    const cycleAgent = (dir: number) => {
      const curAgents = useStore.getState().agents;
      if (curAgents.length <= 1) return;
      const curSelected = useStore.getState().selectedId;
      const curIdx = curAgents.findIndex((a) => a.id === curSelected);
      const nextIdx = (curIdx + dir + curAgents.length) % curAgents.length;
      useStore.getState().select(curAgents[nextIdx].id);
    };

    const onCycleEvent = (e: Event) => {
      const dir = (e as CustomEvent<{ dir?: number }>).detail?.dir ?? 1;
      cycleAgent(dir);
    };

    const onKey = (e: KeyboardEvent) => {
      const isMeta = e.ctrlKey || e.metaKey;
      if (isMeta && !e.shiftKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setFloorsModalOpen((v) => !v);
      } else if (isMeta && e.shiftKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setNewFloorOpen(true);
      } else if (
        (e.ctrlKey && !e.metaKey && (e.key === '[' || e.key === ']')) ||
        (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))
      ) {
        e.preventDefault();
        const dir = (e.key === ']' || e.key === 'ArrowRight') ? 1 : -1;
        cycleAgent(dir);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('cth:cycle-agent', onCycleEvent);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('cth:cycle-agent', onCycleEvent);
    };
  }, []);

  // Deep link into Settings from anywhere in the tree. Settings' open state is
  // local to App, so a nested control (e.g. "set it now" beside a disabled Talk
  // button) has no path to it without threading a prop through every layer
  // between; a window event keeps that plumbing out of the components in
  // between, matching the existing `cth:` CustomEvent convention.
  // REFRESH-MODELS: read the models file once (a file read in main, never a lookup).
  useEffect(() => { void loadModelCatalog(); }, []);
  useEffect(() => {
    const onOpenSettings = (e: Event): void => {
      const section = (e as CustomEvent<{ section?: SettingsSection }>).detail?.section;
      setSettingsSection(section);
      setSettingsOpen(true);
    };
    window.addEventListener('cth:open-settings', onOpenSettings);
    return () => window.removeEventListener('cth:open-settings', onOpenSettings);
  }, []);

  // Initial config load
  useEffect(() => {
    let cancelled = false;
    window.cth.getConfig().then(c => {
      if (cancelled) return;
      setConfig(c);
      // Mirror the Free Flow flag into the store so the composer mic button shows
      // only when enabled (Settings keeps this in sync on save).
      useStore.getState().setFreeflowEnabled(!!c.freeflowEnabled);
      // Mirror boolean key-presence ONLY (never the key value) so the composer can
      // show the voice button disabled-with-tooltip when Free Flow is on but no
      // Groq key is set (Settings keeps this in sync on save).
      useStore.getState().setHasGroqKey(!!c.groqApiKey);
      // Mirror the active office theme so OfficeFloor renders it. Settings keeps this synced.
      const floorTheme = new URLSearchParams(window.location.search).get('floorTheme');
      useStore.getState().setOfficeTheme(floorTheme ?? c.officeTheme ?? DEFAULT_THEME_ID);
      // Mirror the triggers so Settings → Connections and the Command Center's
      // Triggers tab read one list, not two copies that drift — whichever surface
      // saves calls these same setters and the other repaints. No extra IPC: main
      // deep-fills both fields on every config read (withTriggerDefaults), so
      // getConfig() already serves what listWebhooks()/getOrgTrigger() would.
      // `c` is typed as the PRELOAD's HarnessConfig, which hasn't picked the two
      // fields up yet (another lane's file); the renderer mirror type declares them.
      const withTriggers = c as HarnessConfig;
      useStore.getState().setWebhookTriggers(withTriggers.webhookTriggers ?? []);
      useStore.getState().setOrgTrigger(withTriggers.orgTrigger ?? DEFAULT_ORG_TRIGGER);
    });
    // Mirror BYOK OpenAI key presence (boolean only; the key never leaves main) so the
    // Realtime voice voice toggle can gate on it. Lives in the secret broker, not
    // config — so fetch it rather than derive from c.
    window.cth.realtimeHasOpenAiKey().then(has => {
      if (!cancelled) useStore.getState().setHasOpenAiKey(has);
    });
    return () => { cancelled = true; };
  }, []);

  // Free Flow entry point B — hold-Option (⌥) to talk. In-renderer push-to-talk
  // for whichever agent the user is viewing; gated on the flag, terminal-safe
  // (solo-hold threshold, aborts on any other key). See freeflow/holdOption.ts.
  useHoldOptionToTalk();

  // Config subscription — the copy loaded above would otherwise go stale the
  // moment anything saves a setting.
  useEffect(() => window.cth.onConfigChanged(setConfig), []);

  // Quit warning subscription
  useEffect(() => window.cth.onCloseRequested((info) => setQuitWarn(info)), []);

  // Shareable hires: a validated manifest arriving via the munderdifflin://
  // deep link (or file import) pre-fills the Add-Agent modal. Never spawns by itself.
  const enqueuePendingHires = useStore(s => s.enqueuePendingHires);
  const closeAddAgentReview = () => {
    clearPendingHires();
    setAddAgentOpen(false);
  };
  useEffect(() => {
    const unsub = window.cth.onHireImport?.((m) => {
      enqueuePendingHires([m]);
      setAddAgentOpen(true);
    });
    // Pull anything that arrived before this subscription existed (cold-start
    // deep links; packaged renderers load too fast for push-on-load).
    void window.cth.drainPendingHires?.().then((queued) => {
      if (queued && queued.length > 0) {
        enqueuePendingHires(queued);
        setAddAgentOpen(true);
      }
    });
    return unsub;
  }, [enqueuePendingHires, setAddAgentOpen]);
  useEffect(() => window.cth.onHireError?.((info) => {
    console.error('[hire] import failed:', info.error);
  }), []);

  // Closing-time progress: drives the quit dialog's "wrapping up" view. The
  // dialog stays up through the whole protocol; on 'complete' the main process
  // tears down and quits by itself moments later.
  useEffect(() => window.cth.onClosingTime?.((ev) => {
    if (ev.phase === 'cancelled') { setClosing(null); return; }
    setClosing({ phase: ev.phase, acked: ev.acked, total: ev.total });
    if (ev.phase === 'started' || ev.phase === 'progress') setQuitWarn((w) => w ?? { ptyCount: 0 });
  }), []);

  const startClosingTime = async () => {
    const res = await window.cth.startClosingTime();
    if (!res.ok) setClosing({ phase: 'error', acked: 0, total: 0, error: res.error });
  };
  const cancelClosingTime = () => {
    void window.cth.cancelClosingTime();
    setClosing(null);
  };

  // The hive: orchestrator-agent bootstrap, hook-driven avatars, idle-agent waking. Held
  // off until the user opens a hive in the launch picker (passing null no-ops the
  // hook) so the orchestrator doesn't boot against the current home while the user may be
  // about to switch to a different one.
  useHive(hiveOpened ? config : null);

  // Pre-warm a persistent terminal for every live agent so its output is
  // buffered from spawn. Switching agents then re-attaches an already-rendered
  // terminal instantly (with full history) instead of building a blank one.
  useEffect(() => {
    for (const a of agents) if (a.ptyId) acquireTerminal(a.ptyId);
  }, [agents]);

  // Synthetic demo loop — CAGED (#5B). It must never animate alongside a live
  // hive (it would fire fake envelope handoffs and step seeded agents). Run it
  // only as an explicit showcase (VITE_CTH_DEMO=1 in dev) or on a genuinely
  // empty floor, and stop it the instant the first real PTY agent appears
  // (the orchestrator always spawns, so in normal operation it effectively never runs).
  useEffect(() => {
    if (!config?.onboardingComplete) return;
    const DEMO = import.meta.env.DEV && import.meta.env.VITE_CTH_DEMO === '1';
    const evaluate = () => {
      const hasLive = useStore.getState().agents.some((a) => a.ptyId);
      if (DEMO || !hasLive) startMockLoop();
      else stopMockLoop();
    };
    evaluate();
    const unsub = useStore.subscribe(evaluate);
    return () => { unsub(); stopMockLoop(); };
  }, [config?.onboardingComplete]);

  // Reconcile restored agents against the PTYs still alive in the main process.
  // After a renderer reload (e.g. the laptop slept and Vite reloaded the page),
  // this keeps agents whose process survived and drops any that truly died.
  useEffect(() => {
    if (!config?.onboardingComplete) return;
    let cancelled = false;
    window.cth.listPtys().then((list) => {
      if (cancelled) return;
      useStore.getState().reconcileWithLivePtys(list.map((p) => p.id));
    }).catch(() => { /* ignore — keep restored agents as-is */ });
    return () => { cancelled = true; };
  }, [config?.onboardingComplete]);

  // Re-apply the persisted focus-mode preference as the roster fills in.
  //
  // Not a one-shot at store construction: at launch every restored agent still
  // carries the PREVIOUS session's PTY id, so the reconcile above prunes the lot
  // and correctly drops focus mode to null before orchestrator has respawned. The
  // preference therefore has to be re-checked once agents with live terminals
  // actually exist. `restoreFocusMode` is a no-op unless the preference is on and
  // focus mode is currently off, so re-running it on every roster change is safe
  // and pressing Esc stays sticky.
  useEffect(() => {
    if (!config?.onboardingComplete) return;
    useStore.getState().restoreFocusMode();
  }, [config?.onboardingComplete, agents]);

  // Track viewport width for splitter clamping
  useEffect(() => {
    const onResize = () => setVpWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!config) {
    return <div style={{ width: '100vw', height: '100vh', background: 'var(--cth-cream-100)' }} />;
  }

  if (!config.onboardingComplete) {
    // Just-onboarded users go straight into the hive they set up — skip the picker.
    return <OnboardingWizard onComplete={(next) => { setConfig(next); setHiveOpened(true); }} />;
  }

  // Launch-time hive picker: on reopen, let the user open their current hive,
  // switch to a recent one, or open/create another. Skipped right after onboarding
  // and right after a switch-relaunch (see hiveOpened init).
  if (!hiveOpened) {
    return <HivePicker config={config} onOpenCurrent={() => setHiveOpened(true)} />;
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      width: '100vw', height: '100vh',
      overflow: 'hidden'
    }}>
      {/* rt-12: global fixed-overlay toast for the voice orchestrator completions ("Oscar
          finished X"). Self-positions bottom-right; renders null until one arrives. */}
      <CompletionToast />
      {/* v0.3.4: background-update toast ("restart to update"); renders null until
          main's updater pushes a status. */}
      <UpdateToast />
      {/* Title bar */}
      <div
        className="cth-titlebar-drag"
        style={{
          height: 32, minHeight: 32,
          background: 'linear-gradient(180deg, var(--cth-cream-100) 0%, var(--cth-cream-200) 100%)',
          borderBottom: '1px solid var(--cth-ink-300)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 72,
          paddingRight: 8,
          gap: 6,
          userSelect: 'none'
        }}
      >
        <img
          src={brandLogo}
          alt="Agent Stage"
          style={{ height: 18, width: 'auto', display: 'block' }}
        />
        {/* Floor breadcrumb & live isolated status */}
        {floorsSnapshot && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            minWidth: 0,
            fontFamily: 'var(--cth-font-mono)',
            fontSize: 10
          }}>
            <span style={{ color: 'var(--cth-ink-300)' }}>/</span>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontWeight: 700,
              color: 'var(--cth-ink-900)'
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: (floorsSnapshot.floors.find((f) => f.floorNumber === floorsSnapshot.currentFloorNumber)?.workingCount ?? 0) > 0 ? '#10b981' : '#9ca3af'
              }} />
              Floor {floorsSnapshot.currentFloorNumber}:
            </span>
            <span style={{ color: 'var(--cth-ink-700)', fontWeight: 600 }}>
              {floorsSnapshot.floors.find((f) => f.floorNumber === floorsSnapshot.currentFloorNumber)?.displayName ?? 'Workspace'}
            </span>
            {floorsSnapshot.floors.find((f) => f.floorNumber === floorsSnapshot.currentFloorNumber)?.displayPath && (
              <span className="cth-titlebar-floor-path" style={{ color: 'var(--cth-ink-500)', fontSize: 10 }}>
                {floorsSnapshot.floors.find((f) => f.floorNumber === floorsSnapshot.currentFloorNumber)?.displayPath}
              </span>
            )}
            <span style={{
              padding: '1px 6px',
              borderRadius: 3,
              fontSize: 10,
              fontWeight: 600,
              background: '#fef3c7',
              color: '#92400e',
              border: '1px solid #fcd34d'
            }}>
              {floorsSnapshot.floors.find((f) => f.floorNumber === floorsSnapshot.currentFloorNumber)?.workingCount ?? 0} working (Isolated PTY)
            </span>
          </div>
        )}
        {/* v0.3.7: the version is no longer inert text — it doubles as the
            update control (check / download / restart to update). */}
        <UpdateBadge />
        <span style={{
          fontFamily: 'var(--cth-font-ui)',
          fontSize: 13,
          color: 'var(--cth-ink-500)'
        }}>
          {config.autoMode ? 'auto mode on' : 'auto mode off'}
        </span>
        {/* Building Tower quick-open button in Titlebar */}
        <button
          className="cth-titlebar-nodrag cth-tip"
          onClick={() => setFloorsModalOpen(true)}
          data-tip="Building Tower (Ctrl+B)"
          aria-label="Building Tower"
          style={{
            marginLeft: 'auto',
            display: 'inline-flex', alignItems: 'center', gap: 6,
            height: 26, padding: '0 8px',
            background: 'var(--cth-paper-100)',
            boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
            border: 'none', borderRadius: 2, cursor: 'pointer',
            color: 'var(--cth-ink-900)', fontSize: 11, fontWeight: 600,
            fontFamily: 'var(--cth-font-ui)'
          }}
        >
          <span style={{ fontSize: 12 }}>🏢</span> Building Tower
        </button>
        {/* STOP ALL floor-scoped button */}
        <button
          className="cth-titlebar-nodrag cth-tip"
          onClick={async () => {
            const currentWorking = floorsSnapshot?.floors.find(
              (f) => f.floorNumber === (floorsSnapshot?.currentFloorNumber ?? 1)
            )?.workingCount ?? 0;
            if (currentWorking === 0) return;
            if (window.confirm(`Stop all working agents on Floor ${floorsSnapshot?.currentFloorNumber ?? 1}?`)) {
              await window.cth?.floors?.stopAll?.();
            }
          }}
          data-tip="Stop all agents on current floor"
          aria-label="Stop all agents"
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            height: 26, padding: '0 8px',
            background: '#fee2e2',
            boxShadow: 'inset 0 0 0 1px #f87171',
            border: 'none', borderRadius: 2, cursor: 'pointer',
            color: '#991b1b', fontSize: 10, fontWeight: 700,
            fontFamily: 'var(--cth-font-mono)'
          }}
        >
          STOP ALL
        </button>
        {/* v0.3.4: theme + fullscreen live HERE (top right), not buried in the
            terminal header — and the theme darkens the whole app, terminals
            included (design/theme.ts + tokens.css dark block). */}
        <button
          className="cth-titlebar-nodrag cth-tip"
          onClick={() => {
            const next = toggleAppTheme();
            // Tell every RUNNING program the theme flipped. xterm repaints its own
            // cells, but a TUI that painted its panels with explicit colours keeps
            // them until it redraws, which left OpenCode's boxes in the old palette
            // until the agent restarted. Only programs that enabled DEC mode 2031
            // are told, and it is every pooled terminal rather than the visible one,
            // so a background agent is not stale when you switch to it.
            notifyThemeChangeAll(next === 'dark' ? 'dark' : 'light');
            // Mirror into the harness config: every agent (re)spawned from now
            // on gets the matching `theme` in its per-session Claude settings,
            // so the TUI's truecolor palette fits the terminal. Scoped to
            // harness agents — the user's global Claude theme is never touched.
            void window.cth.updateConfig({ terminalTheme: next });
          }}
          data-tip={appThemeNow === 'dark' ? 'Light theme' : 'Dark theme'}
          aria-label="Toggle dark mode"
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 28, height: 28, padding: 0,
            background: 'var(--cth-paper-100)',
            boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
            border: 'none', borderRadius: 2, cursor: 'pointer',
            color: 'var(--cth-ink-900)', fontSize: 13, lineHeight: 1
          }}
        >
          {appThemeNow === 'dark' ? '☀' : '☾'}
        </button>
        {/* v0.3.4: the IDE button moved to agent level — every agent's header
            (sidebar detail, orchestrator Command Center, fullscreen) carries it. */}
        <button
          className="cth-titlebar-nodrag cth-settings-btn cth-tip"
          onClick={() => { setSettingsSection(undefined); setSettingsOpen(true); }}
          data-tip="Settings"
          aria-label="Settings"
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 28, height: 28, padding: 0,
            background: 'var(--cth-paper-100)',
            boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
            border: 'none', borderRadius: 2, cursor: 'pointer',
            color: 'var(--cth-ink-900)'
          }}
        >
          <GearGlyph />
        </button>
        {/* Fullscreen. The title bar is chrome, not canvas, so these two use
            clean stroke icons rather than the 16x16 pixel set the rest of the UI
            is drawn in — at 16-18px a pixel-grid glyph reads as a rendering
            artifact next to the OS window controls, not as a style choice. */}
        <button
          className="cth-titlebar-nodrag cth-tip"
          onClick={() => {
            if (fullscreenAgentId) { useStore.getState().setFullscreen(null); return; }
            const all = useStore.getState().agents;
            const target = all.find((x) => x.id === useStore.getState().selectedId && x.ptyId)
              ?? all.find((x) => x.isOrchestrator && x.ptyId)
              ?? all.find((x) => x.ptyId);
            if (target) useStore.getState().setFullscreen(target.id);
          }}
          data-tip={fullscreenAgentId ? 'Exit focus mode (Esc)' : 'Focus mode'}
          aria-label="Toggle focus mode"
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 28, height: 28, padding: 0,
            background: 'var(--cth-paper-100)',
            boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
            border: 'none', borderRadius: 2, cursor: 'pointer',
            color: 'var(--cth-ink-900)'
          }}
        >
          {fullscreenAgentId ? <CollapseGlyph /> : <ExpandGlyph />}
        </button>

      </div>

      {/* Main app body with Discord-style FloorRail on the far left */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden' }}>
        <FloorRail
          snapshot={floorsSnapshot}
          onOpenTower={() => setFloorsModalOpen(true)}
          onSelectFloor={(num) => { void window.cth?.floors?.focus?.(num); }}
          onNewFloor={() => setNewFloorOpen(true)}
        />

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{
            flex: 1, minHeight: 0,
            display: 'flex',
            padding: 16,
            gap: 0
          }}>
        <div style={{
          flex: viewScreenCollapsed ? '0 0 42px' : 1,
          minHeight: 0, minWidth: 0, position: 'relative',
          overflow: 'hidden', transition: 'flex-basis 180ms ease'
        }}>
          <div id="office-view-canvas" style={{ position: 'absolute', inset: 0, display: viewScreenCollapsed ? 'none' : 'block' }}>
            <OfficeFloor isMinimized={viewScreenCollapsed} />
            <MemoryPanel />
          </div>
          {viewScreenCollapsed ? (
            <button
              type="button"
              onClick={toggleViewScreen}
              aria-label="Expand office view"
              aria-expanded={false}
              title="Expand office view"
              style={{
                width: 38, height: '100%', border: 0, borderRight: '1px solid var(--cth-ink-300)',
                background: 'var(--cth-paper-100)', color: 'var(--cth-ink-700)', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8
              }}
            >
              <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1 }}>›</span>
              <span style={{ writingMode: 'vertical-rl', fontSize: 10, letterSpacing: 1 }}>OFFICE VIEW</span>
            </button>
          ) : (
            <button
                type="button"
                onClick={toggleViewScreen}
                aria-label="Minimize office view"
                aria-expanded={true}
                aria-controls="office-view-canvas"
                title="Minimize office view"
                style={{
                  position: 'absolute', zIndex: 5, top: 8, left: 8,
                  border: '1px solid var(--cth-ink-300)', borderRadius: 2,
                  background: 'var(--cth-paper-100)', color: 'var(--cth-ink-900)',
                  padding: '4px 8px', cursor: 'pointer', font: 'inherit', fontSize: 11
                }}
              >
                Minimize view <span aria-hidden="true">‹</span>
            </button>
          )}
          {!viewScreenCollapsed && agentCount === 0 && orchestratorStatus === 'booting' && <OrchestratorBooting />}
          {!viewScreenCollapsed && agentCount === 0 && orchestratorStatus !== 'booting' && (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'none'
            }}>
              <div style={{ pointerEvents: 'auto', width: 360 }}>
                <PixelPanel variant="dialog" title="EMPTY FLOOR" noPadding>
                  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: '20px' }}>
                      No agents on the floor yet. Spawn one to see real claude output stream in here.
                    </p>
                    <PixelButton variant="primary" size="md" onClick={() => setAddAgentOpen(true)}>
                      <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                        <Icon name="plus" /> add agent
                      </span>
                    </PixelButton>
                  </div>
                </PixelPanel>
              </div>
            </div>
          )}
        </div>

        {!viewScreenCollapsed && <SidebarSplitter
          width={sidebarWidth}
          onChange={setSidebarWidth}
          viewportWidth={vpWidth}
        />}

        <div style={{
          width: viewScreenCollapsed ? undefined : sidebarWidth,
          flex: viewScreenCollapsed ? 1 : '0 0 auto',
          minWidth: 0,
          minHeight: 0, display: 'flex', flexDirection: 'column'
        }}>
          {agent ? (
            <AgentDetailPanel agent={agent} />
          ) : orchestratorStatus === 'booting' ? (
            <PixelPanel variant="default" noPadding style={{
              padding: 16, height: '100%',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center', gap: 12
            }}>
              <div style={{
                fontFamily: 'var(--cth-font-display)', fontSize: 10, lineHeight: '14px',
                color: 'var(--cth-ink-500)'
              }}>WAKING THE FLOOR</div>
              <p style={{ margin: 0, fontSize: 13, textAlign: 'center', color: 'var(--cth-ink-700)' }}>
                {bootingOrchestratorName} is clocking in.<br />
                The terminal will land here once he's seated.
              </p>
            </PixelPanel>
          ) : (
            <PixelPanel variant="default" noPadding style={{
              padding: 16, height: '100%',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center', gap: 12
            }}>
              <div style={{
                fontFamily: 'var(--cth-font-display)', fontSize: 10, lineHeight: '14px',
                color: 'var(--cth-ink-500)'
              }}>NO AGENT SELECTED</div>
              <p style={{ margin: 0, fontSize: 13, textAlign: 'center', color: 'var(--cth-ink-700)' }}>
                Spawn an agent from the strip below.<br />
                The terminal and command bar will land here.
              </p>
              <PixelButton variant="secondary" size="md" onClick={() => setAddAgentOpen(true)}>
                <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                  <Icon name="plus" /> add agent
                </span>
              </PixelButton>
            </PixelPanel>
          )}
        </div>
      </div>

      <AgentStrip config={config} />
        </div>
      </div>

      {floorsModalOpen && (
        <FloorsModal
          snapshot={floorsSnapshot}
          onClose={() => setFloorsModalOpen(false)}
          onSelectFloor={(num) => {
            setFloorsModalOpen(false);
            void window.cth?.floors?.focus?.(num);
          }}
          onNewFloor={() => setNewFloorOpen(true)}
          onCloseFloor={(num) => {
            void window.cth?.floors?.close?.(num);
          }}
          onRenameFloor={(num, name) => { void window.cth?.floors?.rename?.(num, name); }}
          onReorderFloors={(numbers) => { void window.cth?.floors?.reorder?.(numbers); }}
          onResetFloor={(num) => {
            void window.cth?.floors?.resetAgents?.(num).then((r) => {
              if (!r.ok) setFloorNote(`Could not reset Floor ${num}: ${r.error ?? 'unknown error'}`);
            });
          }}
        />
      )}

      {newFloorOpen && (
        <NewFloorModal
          onClose={() => setNewFloorOpen(false)}
          onCreate={async (opts) => {
            const res = await window.cth.floors.open(opts);
            return { ok: res.ok, error: res.error };
          }}
        />
      )}

      {floorNote && (
        <div
          role="status"
          onClick={() => setFloorNote(null)}
          style={{
            position: 'fixed', bottom: 18, left: '50%', transform: 'translateX(-50%)', zIndex: 400,
            padding: '9px 16px', borderRadius: 8, background: '#211d19', border: '1px solid #3a342d',
            color: '#e8e0d5', fontFamily: 'var(--cth-font-ui)', fontSize: 12.5, cursor: 'pointer',
            boxShadow: '0 8px 22px rgba(0,0,0,0.5)'
          }}
        >
          {floorNote}
        </div>
      )}

      {addAgentOpen && (
        <AddAgentModal
          onClose={closeAddAgentReview}
          config={config}
          onConfigChange={setConfig}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          config={config}
          initialSection={settingsSection}
          onClose={() => { setSettingsOpen(false); setSettingsSection(undefined); }}
        />
      )}

      {quitWarn && (
        <QuitWarningModal
          ptyCount={quitWarn.ptyCount}
          closing={closing}
          onCancel={() => {
            if (closing) cancelClosingTime();
            window.cth.cancelClose();
            setQuitWarn(null);
          }}
          onConfirm={async () => { await window.cth.confirmClose(); }}
          onClosingTime={startClosingTime}
        />
      )}

      {fullscreenAgentId && <FullscreenTerminal config={config} />}
      {ideOpen && <IdePanel />}
      <TaskDetailOverlay />
    </div>
  );
}

/* ── Title-bar glyphs ────────────────────────────────────────────────────────
   Stroke icons on a 16 unit box, inheriting `currentColor` so they follow the
   theme exactly as the pixel set does. Deliberately NOT added to
   components/Icon.tsx: that library is the app's pixel-art identity and is used
   at tab and card scale, where the pixel grid is the point. These three sit
   beside the OS traffic lights, which is the one place that identity reads as a
   blurry asset rather than a decision. */
function Glyph({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth={1.4}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false"
    >{children}</svg>
  );
}

/** Four outward corner brackets — enter fullscreen. */
function ExpandGlyph() {
  return (
    <Glyph>
      <path d="M6.2 3H3v3.2M9.8 3H13v3.2M6.2 13H3V9.8M9.8 13H13V9.8" />
    </Glyph>
  );
}

/** The same brackets turned inward — leave fullscreen. */
function CollapseGlyph() {
  return (
    <Glyph>
      <path d="M3 6.2h3.2V3M13 6.2H9.8V3M3 9.8h3.2V13M13 9.8H9.8V13" />
    </Glyph>
  );
}

/** A wrench. The previous glyph was a hub with eight radiating spokes, which at
 *  18px is indistinguishable from a sun — sitting immediately beside a theme
 *  toggle whose light-mode icon IS a sun. A tool shape carries "settings"
 *  without competing with its neighbour. Drawn on a 24 box for curve headroom
 *  and rendered at 16. */
function GearGlyph() {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false"
    >
      <path d="M15.5 3.5a5 5 0 0 0-6.1 6.1l-5.6 5.6a2.3 2.3 0 1 0 3.2 3.2l5.6-5.6a5 5 0 0 0 6.1-6.1l-3 3-2.2-.6-.6-2.2z" />
    </svg>
  );
}
