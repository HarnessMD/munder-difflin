import { useTranslation } from 'react-i18next';
import { type SidebarTab } from '@/store/store';
import { type AccentColorName } from '@/design/tokens';
import { Icon, type IconName } from './Icon';

// v0.3.4: the files tab is gone — the per-agent IDE button (header) opens the
// full Monaco editor + file tree, which superseded the read-only browser.
const TABS: { key: SidebarTab; labelKey: string; icon: IconName }[] = [
  { key: 'terminal', labelKey: 'sidebar.terminal', icon: 'terminal' },
  // The engine's own record of the conversation, read only.
  { key: 'history',  labelKey: 'sidebar.history',  icon: 'clock' },
  { key: 'chat', labelKey: 'sidebar.chat', icon: 'chat' },
  { key: 'git',      labelKey: 'sidebar.git',      icon: 'code' },
  { key: 'messages', labelKey: 'sidebar.messages', icon: 'bell' },
  { key: 'traces',   labelKey: 'sidebar.traces',   icon: 'web' }
];

export interface SidebarTabsProps {
  current: SidebarTab;
  accent: AccentColorName;
  onChange: (tab: SidebarTab) => void;
}

/**
 * The same tab strip as the Command Center's (CommandCenterPanel.tsx): boxed
 * buttons that WRAP onto a second row when the docked panel is narrow, and sit
 * on one row when it is wide. The old single row of equal-width tabs could not
 * shrink below its labels, so with six tabs the last ones were cut off
 * ("ME…" for messages, traces gone) in the narrow sidebar.
 */
export function SidebarTabs({ current, accent, onChange }: SidebarTabsProps) {
  const { t } = useTranslation();
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      padding: '6px 8px',
      background: 'var(--cth-cream-100)',
      borderBottom: '1px solid var(--cth-ink-700)',
      flexShrink: 0
    }}>
      {TABS.map(tab => {
        const active = current === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            style={{
              whiteSpace: 'nowrap',
              // Share spare width so each row spans the panel; never shrink
              // below the label (wrap instead).
              flex: '1 0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              padding: '4px 8px 3px',
              border: 'none',
              cursor: 'pointer',
              background: active ? `var(--cth-${accent})` : 'var(--cth-cream-200)',
              // The accent is light in both themes, so the selected label uses
              // on-accent (dark in both), as the Command Center does.
              color: active ? 'var(--cth-on-accent)' : 'var(--cth-ink-900)',
              boxShadow: active
                ? 'inset 0 0 0 1px var(--cth-ink-300)'
                : 'inset 0 0 0 1px var(--cth-ink-100)',
              fontFamily: 'var(--cth-font-ui)',
              fontSize: 13
            }}
          >
            <Icon name={tab.icon} /> {t(tab.labelKey)}
          </button>
        );
      })}
    </div>
  );
}
