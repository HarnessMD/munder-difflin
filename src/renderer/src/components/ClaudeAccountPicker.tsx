import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { AccountStatus } from '@shared/claudeAccounts';
import type { HarnessConfig } from '@/store/config';

/**
 * Which Claude account a new Claude agent runs as: the default (whoever the
 * `claude` CLI is signed in as on this computer), an account made in the app, or a
 * new one. A new account has no login yet: the agent shows the CLI's own sign in
 * when it starts. Only a state and a plan name are shown, never a name or an address.
 */
export function ClaudeAccountPicker({ accounts, value, onChange, onConfig, accent, disabled }: {
  accounts: Record<string, { label: string }> | undefined;
  /** The account id, or '' for the default account. */
  value: string;
  onChange: (id: string) => void;
  onConfig: (config: HarnessConfig) => void;
  accent: string;
  disabled?: boolean;
}) {
  const { t: tr } = useTranslation();
  const [status, setStatus] = useState<Record<string, AccountStatus>>({});
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ids = Object.keys(accounts ?? {});

  useEffect(() => {
    let live = true;
    const ask = (fresh: boolean) => {
      for (const id of ids) {
        void window.cth.claudeAccountStatus(id, fresh).then((s) => { if (live) setStatus((cur) => ({ ...cur, [id]: s })); }).catch(() => undefined);
      }
    };
    ask(false);
    // Back from the browser after a sign in: ask again, not from what was kept.
    // At most once in 10 s: every window focus would otherwise start a `claude auth status` per account.
    let last = 0;
    const onFocus = () => { if (Date.now() - last > 10_000) { last = Date.now(); ask(true); } };
    window.addEventListener('focus', onFocus);
    return () => { live = false; window.removeEventListener('focus', onFocus); };
    // The list is what changes; the main process keeps a status for a minute.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join('|')]);

  const chip = (active: boolean): React.CSSProperties => ({
    padding: '3px 8px 1px',
    background: active ? `var(--cth-${accent}-light)` : 'var(--cth-cream-100)',
    boxShadow: active ? 'inset 0 0 0 1.5px var(--cth-ink-500)' : 'inset 0 0 0 1px var(--cth-ink-100)',
    fontFamily: 'var(--cth-font-ui)', fontSize: 12,
    color: 'var(--cth-ink-900)', cursor: disabled ? 'default' : 'pointer', border: 'none', opacity: disabled ? 0.6 : 1
  });

  const stateText = (id: string): string => {
    const s = status[id];
    if (!s) return '';
    if (s.state === 'signed-in') return s.plan ? tr('claudeAccounts.signedInPlan', { plan: s.plan }) : tr('claudeAccounts.signedIn');
    if (s.state === 'signed-out') return tr('claudeAccounts.signedOut');
    if (s.state === 'other') return tr('claudeAccounts.other');
    return '';
  };

  const create = async () => {
    setBusy(true); setError(null);
    try {
      const made = await window.cth.createClaudeAccount(label);
      onConfig(made.config);
      onChange(made.id);
      setStatus((cur) => ({ ...cur, [made.id]: { state: 'signed-out', plan: null } }));
      setAdding(false); setLabel('');
    } catch (e) {
      // Electron wraps a thrown error as "Error invoking remote method ...: Error: <message>".
      setError(((e as Error).message ?? '').replace(/^.*?Error: /, '') || tr('claudeAccounts.createFailed'));
    } finally {
      setBusy(false);
    }
  };

  const selected = value && accounts && Object.hasOwn(accounts, value) ? value : '';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <button type="button" aria-pressed={selected === ''} disabled={disabled} style={chip(selected === '')} onClick={() => onChange('')} title={tr('claudeAccounts.defaultTitle')}>
          {tr('claudeAccounts.default')}
        </button>
        {ids.map((id) => (
          <button key={id} type="button" aria-pressed={selected === id} disabled={disabled} style={chip(selected === id)} onClick={() => onChange(id)}>
            {accounts?.[id]?.label}
            {stateText(id) && <span style={{ color: 'var(--cth-ink-500)' }}>{` · ${stateText(id)}`}</span>}
          </button>
        ))}
        {!adding && (
          <button type="button" disabled={disabled} style={chip(false)} onClick={() => { setAdding(true); setError(null); }}>
            {tr('claudeAccounts.new')}
          </button>
        )}
      </div>
      {adding && (
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <input
            autoFocus
            aria-label={tr('claudeAccounts.namePlaceholder')}
            value={label}
            maxLength={64}
            placeholder={tr('claudeAccounts.namePlaceholder')}
            onChange={(e) => setLabel(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && label.trim() && !busy) { e.preventDefault(); void create(); } }}
            style={{ flex: 1, padding: '4px 8px 2px', background: 'var(--cth-paper-100)', border: 'none', boxShadow: 'inset 0 0 0 1px var(--cth-ink-100)', fontFamily: 'var(--cth-font-ui)', fontSize: 13, color: 'var(--cth-ink-900)', outline: 'none' }}
          />
          <button type="button" disabled={busy || !label.trim()} style={chip(true)} onClick={() => void create()}>{tr('claudeAccounts.create')}</button>
          <button type="button" disabled={busy} style={chip(false)} onClick={() => { setAdding(false); setLabel(''); setError(null); }}>{tr('claudeAccounts.cancel')}</button>
        </div>
      )}
      {error && <div role="alert" style={{ fontSize: 12, color: 'var(--cth-red-700, #a33)' }}>{error}</div>}
      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)', lineHeight: '16px' }}>
        {selected && status[selected]?.state === 'signed-out'
          ? tr('claudeAccounts.signedOutNote')
          : selected && status[selected]?.state === 'other'
            ? tr('claudeAccounts.otherNote')
            : tr('claudeAccounts.note')}
      </div>
    </div>
  );
}
