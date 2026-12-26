import type { BrowserWindow } from 'electron';

/** How long a loaded page may wait for `ready-to-show` before it is shown anyway. */
export const SHOW_AFTER_LOAD_MS = 1_000;
/** The same, counted from the window's creation, for a page that never loads. */
export const SHOW_AT_LATEST_MS = 10_000;

export interface FirstShowFallback {
  why: 'after-load' | 'at-latest';
  sinceCreateMs: number;
  /** Null when the page had not finished loading. */
  sinceLoadMs: number | null;
  /** Chromium's error code when the page failed to load, else null. */
  loadError: number | null;
}

/** Shows a window made with `show: false`: on `ready-to-show`, or on a timer when that event does not come.
 *  Once the window has been shown, by this or by anything else, this never shows it again. */
export function showWhenReady(win: BrowserWindow, onFallback: (info: FirstShowFallback) => void): void {
  const wc = win.webContents;
  const createdAt = Date.now();
  let settled = false;
  let loadedAt: number | null = null;
  let loadError: number | null = null;
  let afterLoad: NodeJS.Timeout | null = null;

  const cancelAfterLoad = (): void => {
    if (afterLoad) clearTimeout(afterLoad);
    afterLoad = null;
  };
  const settle = (): void => {
    settled = true;
    clearTimeout(atLatest);
    cancelAfterLoad();
  };
  const fallback = (why: FirstShowFallback['why']): void => {
    if (settled || win.isDestroyed()) return;
    settle();
    const now = Date.now();
    win.show();
    // After the show: a failing record must not keep the window hidden.
    try {
      onFallback({ why, sinceCreateMs: now - createdAt, sinceLoadMs: loadedAt === null ? null : now - loadedAt, loadError });
    } catch { /* diagnostics only */ }
  };
  const atLatest = setTimeout(() => fallback('at-latest'), SHOW_AT_LATEST_MS);

  win.once('show', settle);
  win.once('closed', settle);
  win.once('ready-to-show', () => {
    if (settled || win.isDestroyed()) return;
    settle();
    win.show();
  });

  // A page that is replaced or dies before the first show starts its wait again. `did-navigate` is the main
  // frame's alone and comes once the new page has taken over, so a navigation that is stopped changes nothing.
  const pageGone = (): void => {
    loadedAt = null;
    cancelAfterLoad();
  };
  wc.on('did-navigate', () => { pageGone(); loadError = null; });
  wc.on('render-process-gone', pageGone);
  wc.on('did-fail-load', (_e, code, _desc, _url, isMainFrame) => {
    if (isMainFrame && code !== -3) loadError = code; // -3: aborted, as by a reload
  });
  wc.on('did-finish-load', () => {
    if (settled) return;
    loadedAt = Date.now();
    cancelAfterLoad();
    afterLoad = setTimeout(() => fallback('after-load'), SHOW_AFTER_LOAD_MS);
  });
}
