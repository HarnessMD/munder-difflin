import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isTempAgentId } from '@shared/tempAgent';

/**
 * The account an existing Claude agent runs as. A change restarts the agent in a
 * new session: its earlier sessions are in the folder of the account it had, and
 * the other account's CLI cannot open them. The person confirms that first.
 */
export function AgentAccountRow({ agentId, agentName, disabled, onSwitch }: {
  agentId: string;
  agentName: string;
  disabled?: boolean;
  /** Restart the agent without resuming; called after the new account is saved. */
  onSwitch: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const [accounts, setAccounts] = useState<Record<string, { label: string }>>({});
  const [row, setRow] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    const take = (c: { claudeAccounts?: Record<string, { label: string }>; agentClaudeAccount?: Record<string, string> }) => {
      if (!live) return;
      setAccounts(c.claudeAccounts ?? {});
      setRow(c.agentClaudeAccount && Object.hasOwn(c.agentClaudeAccount, agentId) ? c.agentClaudeAccount[agentId] : '');
    };
    void window.cth.getConfig().then(take).catch(() => undefined);
    // An account made or removed in Settings shows here without reopening the panel.
    const off = window.cth.onConfigChanged(take);
    return () => { live = false; off(); };
  }, [agentId]);

  const ids = Object.keys(accounts);
  // A temporary agent runs on the account of the agent it was made for, not on a row of its own.
  if (isTempAgentId(agentId)) return null;
  // Nothing to choose between until an account has been made.
  if (ids.length === 0 && row === '') return null;

  const change = async (next: string) => {
    if (next === row) return;
    if (!window.confirm(t('claudeAccounts.switchConfirm', { name: agentName }))) return;
    setError(null);
    try {
      await window.cth.setAgentClaudeAccount(agentId, next === '' ? null : next);
      setRow(next);
      await onSwitch();
    } catch (e) {
      setError(((e as Error).message ?? '').replace(/^.*?Error: /, ''));
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 11, color: 'var(--cth-ink-700)' }}>{t('claudeAccounts.label')}</span>
      <select
        aria-label={t('claudeAccounts.label')}
        value={row}
        disabled={disabled}
        onChange={(e) => void change(e.target.value)}
        style={{ padding: '3px 6px 1px', background: 'var(--cth-paper-100)', border: 'none', boxShadow: 'inset 0 0 0 1px var(--cth-ink-100)', fontFamily: 'var(--cth-font-ui)', fontSize: 12, color: 'var(--cth-ink-900)' }}
      >
        <option value="">{t('claudeAccounts.default')}</option>
        {row !== '' && !Object.hasOwn(accounts, row) && <option value={row}>{t('claudeAccounts.removed')}</option>}
        {ids.map((id) => <option key={id} value={id}>{accounts[id].label}</option>)}
      </select>
      <span style={{ fontSize: 11, color: 'var(--cth-ink-500)' }}>{t('claudeAccounts.switchNote')}</span>
      {error && <span role="alert" style={{ fontSize: 11, color: 'var(--cth-red-700, #a33)' }}>{error}</span>}
    </div>
  );
}
