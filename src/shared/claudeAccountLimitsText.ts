/**
 * Kept apart from claudeAccounts.ts on purpose: that file uses node:path, and this one is
 * drawn by the window, which cannot load a node module.
 */

/** One account's plan limits as a line: "5h 34% · weekly 12%". Windows of another length are named by what the CLI calls them. */
export function accountLimitsText(windows: ReadonlyArray<{ kind: '5h' | 'weekly' | 'other'; usedPercent: number; name?: string }>): string {
  return windows
    .map((w) => `${w.kind === 'other' ? (w.name ?? 'other') : w.kind} ${Math.round(Math.min(100, Math.max(0, w.usedPercent)))}%`)
    .join(' \u00b7 ');
}
