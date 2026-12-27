/** Font, size and line height of display text, by UI language (tokens.css). Numbers are pixels. Leave the line out to inherit it. */
import type { CSSProperties } from 'react';

const px = (v: number | string): string => (typeof v === 'number' ? `${v}px` : v);

export function displayText(size: number | string, line?: number | string): CSSProperties {
  return {
    fontFamily: 'var(--cth-font-display-localized)',
    fontSize: `max(${px(size)}, var(--cth-display-min))`,
    ...(line === undefined ? {} : { lineHeight: `max(${px(line)}, var(--cth-display-lh-min))` })
  };
}

/** displayText() for titles, which some languages set in bold. */
export function displayHeading(size: number | string, line?: number | string): CSSProperties {
  return { ...displayText(size, line), fontWeight: 'var(--cth-display-heading-weight)' };
}
