import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { type SidebarTab } from '@/store/store';
import { type AccentColorName } from '@/design/tokens';
import { displayText } from '@/design/displayText';
import { Icon, type IconName } from './Icon';
import { keepInView, scrollWithWheel } from './keepInView';
import { useRtl } from '@/i18n/useDirection';

// v0.3.4: the files tab is gone — the per-agent IDE button (header) opens the
// full Monaco editor + file tree, which superseded the read-only browser.
const TABS: { key: SidebarTab; labelKey: string; icon: IconName }[] = [
  { key: 'terminal', labelKey: 'sidebar.terminal', icon: 'terminal' },
  // The engine's own record of the conversation, read only.
  { key: 'history',  labelKey: 'sidebar.history',  icon: 'clock' },
  { key: 'git',      labelKey: 'sidebar.git',      icon: 'code' },
  { key: 'messages', labelKey: 'sidebar.messages', icon: 'bell' },
  { key: 'traces',   labelKey: 'sidebar.traces',   icon: 'web' }
];

export interface SidebarTabsProps {
  current: SidebarTab;
  accent: AccentColorName;
  onChange: (tab: SidebarTab) => void;
}

export function SidebarTabs({ current, accent, onChange }: SidebarTabsProps) {
  const { t } = useTranslation();
  const rtl = useRtl();
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => (rowRef.current ? keepInView(rowRef.current, '[aria-current]') : undefined), [current]);
  return (
    <div ref={rowRef} className="cth-scroll-hidden" onWheel={(e) => scrollWithWheel(e.currentTarget, e, rtl)} style={{
      display: 'flex',
      overflowX: 'auto',
      overflowY: 'hidden',
      gap: 0,
      background: 'var(--cth-cream-200)',
      boxShadow: 'inset 0 -2px 0 var(--cth-ink-900)',
      flexShrink: 0
    }}>
      {TABS.map(tab => {
        const active = current === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            aria-current={active ? 'true' : undefined}
            style={{
              flex: 1,
              height: 36,
              padding: '0 10px',
              border: 'none',
              cursor: 'pointer',
              outlineOffset: -2, // the row clips anything outside it
              background: active ? 'var(--cth-cream-100)' : 'transparent',
              boxShadow: active
                ? `inset 0 -3px 0 var(--cth-${accent}), inset 1px 0 0 var(--cth-ink-900), inset -1px 0 0 var(--cth-ink-900)`
                : 'inset 0 0 0 0',
              ...displayText(10, 14),
              whiteSpace: 'nowrap',
              color: active ? 'var(--cth-ink-900)' : 'var(--cth-ink-500)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6
            }}
          >
            <Icon name={tab.icon} /> {t(tab.labelKey).toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
