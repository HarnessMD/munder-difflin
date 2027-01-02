import { useTypewriter } from '@/hooks/useTypewriter';
import type { AccentColorName } from '@/design/tokens';
import { displayText } from '@/design/displayText';

export interface RecentTextProps {
  accent: AccentColorName;
  text: string;
  seed: number | undefined;
}

/**
 * Shows the agent's most recent assistant message with a streaming typewriter.
 * The cursor blink persists after the stream completes — same shape Claude Code
 * uses while it's still composing — and disappears only when text is empty.
 */
export function RecentText({ accent, text, seed }: RecentTextProps) {
  const { shown, done } = useTypewriter(text, seed);
  if (!text) return null;
  return (
    <div style={{
      background: 'var(--cth-cream-50)',
      boxShadow: `inset 0 0 0 1px var(--cth-ink-100), inset 4px 0 0 var(--cth-${accent})`,
      padding: '8px 10px 8px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        ...displayText(8, 12),
        color: 'var(--cth-ink-700)',
        textTransform: 'uppercase'
      }}>
        <span>recent</span>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          color: done ? 'var(--cth-ink-500)' : `var(--cth-${accent})`
        }}>
          <span style={{
            width: 6, height: 6,
            background: done ? 'var(--cth-ink-500)' : `var(--cth-${accent})`,
            boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
            animation: done ? 'none' : 'cth-pulse 800ms steps(2, end) infinite'
          }} />
          {done ? 'idle' : 'live'}
        </span>
      </div>
      <div style={{
        fontFamily: 'var(--cth-font-ui)',
        fontSize: 13,
        lineHeight: '18px',
        color: 'var(--cth-ink-900)',
        minHeight: 36
      }}>
        {shown}
        <span style={{
          display: 'inline-block',
          width: 7,
          height: 14,
          marginLeft: 2,
          verticalAlign: '-2px',
          background: 'var(--cth-ink-900)',
          animation: 'cth-blink 700ms steps(2, end) infinite',
          opacity: done ? 0 : 1
        }} />
      </div>
    </div>
  );
}
