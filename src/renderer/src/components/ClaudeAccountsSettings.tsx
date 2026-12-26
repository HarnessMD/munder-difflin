import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import type { AccountStatus } from '@shared/claudeAccounts';
import { accountLimitsText } from '@shared/claudeAccountLimitsText';
import { settingsKit } from './settings/classicChrome';

/**
 * The Claude accounts made in the app: add, rename, remove, and whether each is
 * signed in. An account is a folder the app owns where the `claude` CLI keeps its
 * own sign in. Agents on different accounts are separate in identity and billing,
 * not in what they can reach on this computer. Only a state and a plan name are
 * shown, never a name or an address. These actions save at once, not with the
 * page's Save: they change folders, not settings.
 */
const headStyle: CSSProperties = {
  fontFamily: 'var(--cth-font-display)', fontSize: 8, lineHeight: '12px',
  color: 'var(--cth-ink-500)', textTransform: 'uppercase', marginBottom: 2
};
const btn: CSSProperties = {
  padding: '3px 8px 1px', background: 'var(--cth-cream-100)', boxShadow: 'inset 0 0 0 1px var(--cth-ink-100)',
  fontFamily: 'var(--cth-font-ui)', fontSize: 12, color: 'var(--cth-ink-900)', cursor: 'pointer', border: 'none'
};

export function ClaudeAccountsSettings() {
  const { t } = useTranslation();
  const [accounts, setAccounts] = useState<Record<string, { label: string }>>({});
  const [rows, setRows] = useState<Record<string, string>>({});
  const [names, setNames] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Record<string, AccountStatus>>({});
  const [limits, setLimits] = useState<Awaited<ReturnType<typeof window.cth.claudeAccountLimits>>>({});
  const [adding, setAdding] = useState('');
  const [editing, setEditing] = useState<{ id: string; label: string } | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async (fresh = false) => {
    let cfg: Awaited<ReturnType<typeof window.cth.getConfig>>, reg: Awaited<ReturnType<typeof window.cth.hiveRegistry>> | null, lim: Awaited<ReturnType<typeof window.cth.claudeAccountLimits>>;
    try {
      [cfg, reg, lim] = await Promise.all([window.cth.getConfig(), window.cth.hiveRegistry().catch(() => null), window.cth.claudeAccountLimits().catch(() => ({}))]);
    } catch { return; }
    setLimits(lim);
    setAccounts(cfg.claudeAccounts ?? {});
    setRows(cfg.agentClaudeAccount ?? {});
    if (reg) setNames(Object.fromEntries(Object.entries(reg.agents).map(([id, a]) => [id, a.name])));
    for (const id of Object.keys(cfg.claudeAccounts ?? {})) {
      void window.cth.claudeAccountStatus(id, fresh).then((s) => setStatus((cur) => ({ ...cur, [id]: s }))).catch(() => undefined);
    }
  }, []);
  useEffect(() => {
    void load();
    // Another window or the agent panel changed the accounts: show it. Back from the browser after a sign in: ask again.
    const off = window.cth.onConfigChanged(() => void load());
    // At most once in 10 s: every window focus would otherwise start a `claude auth status` per account.
    let last = 0;
    const onFocus = () => { if (Date.now() - last > 10_000) { last = Date.now(); void load(true); } };
    window.addEventListener('focus', onFocus);
    return () => { off(); window.removeEventListener('focus', onFocus); };
  }, [load]);

  const say = (e: unknown) => setMessage(((e as Error).message ?? '').replace(/^.*?Error: /, ''));
  const ids = Object.keys(accounts);
  const usedBy = (id: string): Array<{ id: string; name: string }> => Object.entries(rows).filter(([, v]) => v === id).map(([agent]) => ({ id: agent, name: names[agent] ?? agent }));

  const stateText = (id: string): string => {
    const s = status[id];
    if (!s) return '…';
    if (s.state === 'signed-in') return s.plan ? t('claudeAccounts.signedInPlan', { plan: s.plan }) : t('claudeAccounts.signedIn');
    if (s.state === 'signed-out') return t('claudeAccounts.signedOut');
    if (s.state === 'other') return t('claudeAccounts.other');
    return t('claudeAccounts.unknown');
  };

  const add = async () => {
    setMessage(null);
    try { await window.cth.createClaudeAccount(adding); setAdding(''); await load(); } catch (e) { say(e); }
  };
  const rename = async () => {
    if (!editing) return;
    setMessage(null);
    try { await window.cth.renameClaudeAccount(editing.id, editing.label); setEditing(null); await load(); } catch (e) { say(e); }
  };
  // An agent's row only: it applies at the agent's next start. An archived agent, or one on another engine now, has no other way to let go of an account.
  const unbind = async (agentId: string) => {
    setMessage(null);
    try { await window.cth.setAgentClaudeAccount(agentId, null); await load(); } catch (e) { say(e); }
  };
  const remove = async (id: string) => {
    if (!window.confirm(t('claudeAccounts.removeConfirm', { name: accounts[id]?.label ?? id }))) return;
    setMessage(null);
    try {
      await window.cth.removeClaudeAccount(id);
      await load();
    } catch (e) { say(e); }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={headStyle}>{t('claudeAccounts.heading')}</div>
      <div style={{ fontSize: 12, color: 'var(--cth-ink-700)', lineHeight: '18px' }}>{t('claudeAccounts.settingsIntro')}</div>
      {ids.length === 0 && <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>{t('claudeAccounts.none')}</div>}
      {ids.map((id) => (
        <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', padding: '4px 0', borderBottom: '1px solid var(--cth-ink-100)' }}>
          {editing?.id === id ? (
            <>
              <input
                autoFocus aria-label={t('claudeAccounts.rename')} value={editing.label} maxLength={64}
                onChange={(e) => setEditing({ id, label: e.target.value })}
                onKeyDown={(e) => { if (e.key === 'Enter') void rename(); if (e.key === 'Escape') setEditing(null); }}
                style={{ ...settingsKit.input, width: 200 }}
              />
              <button type="button" style={btn} onClick={() => void rename()}>{t('claudeAccounts.save')}</button>
              <button type="button" style={btn} onClick={() => setEditing(null)}>{t('claudeAccounts.cancel')}</button>
            </>
          ) : (
            <>
              <span style={{ fontSize: 13, color: 'var(--cth-ink-900)' }}>{accounts[id].label}</span>
              <span style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>{stateText(id)}</span>
              {limits[id] && (
                <span style={{ fontSize: 12, color: 'var(--cth-ink-500)' }} title={t('claudeAccounts.limitsTitle')}>
                  {accountLimitsText(limits[id].windows)}
                </span>
              )}
              {usedBy(id).map((u) => (
                <span key={u.id} style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                  {t('claudeAccounts.usedBy', { agents: u.name })}
                  {' '}
                  <button type="button" style={btn} title={t('claudeAccounts.unbindTitle')} onClick={() => void unbind(u.id)}>{t('claudeAccounts.unbind')}</button>
                </span>
              ))}
              <span style={{ flex: 1 }} />
              <button type="button" style={btn} onClick={() => setEditing({ id, label: accounts[id].label })}>{t('claudeAccounts.rename')}</button>
              <button type="button" style={btn} onClick={() => void remove(id)}>{t('claudeAccounts.remove')}</button>
            </>
          )}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <input
          value={adding} maxLength={64} aria-label={t('claudeAccounts.namePlaceholder')} placeholder={t('claudeAccounts.namePlaceholder')}
          onChange={(e) => setAdding(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && adding.trim()) void add(); }}
          style={{ ...settingsKit.input, width: 220 }}
        />
        <button type="button" style={btn} disabled={!adding.trim()} onClick={() => void add()}>{t('claudeAccounts.add')}</button>
        <button type="button" style={btn} onClick={() => void load(true)}>{t('claudeAccounts.refresh')}</button>
      </div>
      {message && <div role="alert" style={{ fontSize: 12, color: 'var(--cth-red-700, #a33)' }}>{message}</div>}
    </div>
  );
}
