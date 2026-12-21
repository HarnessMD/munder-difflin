/**
 * Files in a chat reply: which ones a reply names, and what ONE CLICK on each
 * may do.
 *
 * The terminal's rule (shared/terminalPaths.ts) is "reveal, never open": a
 * path printed by an agent is hostile input, and handing it to the system's
 * "open with the default app" call would make a printed `installer.exe` one
 * click from running. The chat keeps that rule for everything that can RUN and
 * relaxes it for exactly the files that cannot:
 *
 *   image     shown inside the chat, bigger on a click
 *   document  a passive type (a PDF, a Word file, a picture, a video): opened
 *             in the person's normal app. The list is OPENABLE_EXTS, and main
 *             checks it again against the file's real path (main/openDocument).
 *   viewer    text and code: opened as TEXT in the app's own editor. A script
 *             is in this group on purpose, so a click reads it and never runs it.
 *   reveal    everything else (programs, installers, archives, web pages,
 *             files with macros, unknown types): the folder is opened with the
 *             file selected, and the person decides.
 *
 * A type is on the open list only if its usual app shows it and does nothing
 * else. Web pages are NOT on it (a browser runs their scripts), and neither is
 * any Office type that can carry macros (the OpenDocument ones included), nor
 * a .csv or .tsv: a spreadsheet app opens those and works out their formulas.
 *
 * Pure, and shared: the renderer decides what a click does with it and main
 * enforces the same table.
 */
import { isImagePath } from './imageTypes';
import { classifyPathToken, isPathToken, spacedPathSpans, terminalLinkSpans, terminalPathReference } from './terminalPaths';

/** Extension (lower case, no dot) of types the system may open: they only display. */
export const OPENABLE_EXTS: ReadonlySet<string> = new Set([
  // documents
  'pdf', 'txt', 'md', 'log',
  'docx', 'xlsx', 'pptx', 'epub',
  // pictures (an .svg is drawn inside the chat and is not handed to a browser)
  'png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'tif', 'tiff', 'avif', 'heic',
  // sound and video
  'mp3', 'wav', 'm4a', 'ogg', 'flac', 'mp4', 'mov', 'webm', 'mkv', 'avi'
]);

/** Lower-cased extension of a path with either kind of separator, or ''. */
export function fileExt(p: string): string {
  const base = fileName(p);
  const dot = base.lastIndexOf('.');
  if (dot <= 0 || dot === base.length - 1) return '';
  return base.slice(dot + 1).toLowerCase();
}

/** The last segment of a path with either kind of separator. */
export function fileName(p: string): string {
  const clean = p.replace(/[\\/]+$/, '');
  const i = Math.max(clean.lastIndexOf('/'), clean.lastIndexOf('\\'));
  return i >= 0 ? clean.slice(i + 1) : clean;
}

/** May the system's default app be asked to open this path? Main's gate. */
export function canOpenExternally(p: string): boolean {
  return OPENABLE_EXTS.has(fileExt(p));
}

export type FileOpenKind = 'image' | 'document' | 'viewer' | 'reveal';

/** What one click on this file does. */
export function fileOpenKind(p: string): FileOpenKind {
  if (isImagePath(p)) return 'image';
  // Plain text the app can show itself stays inside the app.
  const action = classifyPathToken(p);
  if (action === 'preview' || action === 'edit') return 'viewer';
  if (canOpenExternally(p)) return 'document';
  return 'reveal';
}

/** A bare file name of an openable type (`report.pdf`), which the terminal's
 *  matcher leaves alone because it has no folder in front of it. */
const BARE_DOC = new RegExp(
  `(?:^|(?<=[\\s\`'"(\\[]))[\\p{L}\\p{N}_][\\p{L}\\p{N}_.()-]*\\.(?:${[...OPENABLE_EXTS].join('|')})(?=$|[\\s\`'"),;:.\\]])`,
  'giu'
);

/** A link to a file on this computer, the way some engines write one:
 *  `file:///C:/work/shot.png`. Read up to the first space or closing mark. */
const FILE_URL = /file:\/\/[^\s<>"'`)\]]+/gi;

/** The local path a `file:` link stands for; null for one that points at
 *  another machine (`file://server/share`) or that does not decode. */
export function fileUrlPath(url: string): string | null {
  const m = /^file:\/\/(localhost)?(\/.*)$/i.exec(url.trim());
  if (!m) return null;
  let p: string;
  try { p = decodeURIComponent(m[2]); } catch { return null; }
  if (p.includes('\0')) return null;
  // `/C:/work/x.png` is the Windows drive form; anything else is a POSIX path.
  if (/^\/[A-Za-z]:[\\/]/.test(p)) return p.slice(1);
  // Two separators of either kind: `/\server/share` is a share once the system folds them.
  return /^[\\/]{2}/.test(p) ? null : p;
}

/**
 * The file a Markdown link in a reply points at, as a reference for
 * `resolveFileRef`; null for a web link, another scheme or a bare anchor.
 * A line number (`a.ts:12`, `a.ts#L12`) and a heading anchor are dropped.
 */
export function linkFileRef(href: string): string | null {
  const raw = href.trim();
  if (!raw || raw.startsWith('#')) return null;
  if (/^file:/i.test(raw)) return fileUrlPath(raw.replace(/#[^\\/]*$/, ''));
  let p = raw;
  if (p.includes('%')) { try { p = decodeURIComponent(p); } catch { /* as written */ } }
  if (p.includes('\0')) return null;
  p = p.replace(/^(.*\.[A-Za-z0-9]{1,8})#[^\\/]*$/, '$1').replace(/^(.{2,}?):\d+(?::\d+)?$/, '$1');
  // `C:\x` is a drive, not a scheme; every real scheme is refused.
  if (!/^[A-Za-z]:[\\/]/.test(p) && /^[a-z][a-z0-9+.-]*:/i.test(p)) return null;
  return p || null;
}

/** One way to read part of a reply as a file, and where on its line it sits. */
export interface FileGuess {
  ref: string;
  /** 0-based line of the text, and the half-open span on that line. */
  line: number;
  start: number;
  end: number;
  /** A reading with a space in it. The words alone cannot say where such a
   *  path ends, so it is a guess until the disk has the whole of it. */
  spaced: boolean;
}

/** In backticks or double quotes, a relative path or a bare file name with a
 *  space in it (`my notes/plan.md`, "Q3 report.pdf"). The absolute kind is
 *  spacedPathSpans' business (shared/terminalPaths.ts). */
const QUOTED_RELATIVE_SPACED = /([`"])((?![\\/~]|[A-Za-z]:[\\/])[^`"\r\n:*?<>|]*? [^`"\r\n:*?<>|]*?\.[\p{L}\p{N}]{1,10})\1/gu;
/** The most spaced readings kept for one stretch of a line: each costs a disk check. */
const SPACED_READINGS = 5;
/** A quoted relative reading longer than this is a sentence or a command, not a name. */
const SPACED_RELATIVE_WORDS = 6;

/**
 * Every way a piece of text may be naming a file, in the order it names them.
 * Only readings that end in a file extension: a folder is not something to
 * open from a reply. A plain reading (no space) is given once; a stretch that
 * may be one path with spaces in it is given as its readings, longest first.
 *
 * A caller has to ask the disk which are real (confirmFileGuesses): this only
 * reads the words.
 */
export function fileGuessesIn(text: string, max = 12): FileGuess[] {
  const out: FileGuess[] = [];
  const seen = new Set<string>();
  /** File names already given with their folder: the same name on its own
   *  (the words of a link to it) is that file again, not another one. */
  const named = new Set<string>();
  let plain = 0;
  let stretches = 0;
  const usable = (t: string): boolean => !!t && !t.startsWith('~') && !!fileExt(t) && !/^[a-z][a-z0-9+.-]*:\/\//i.test(t);
  /** A spaced reading has to END in an extension: `report.pdf and then` does not. */
  const endsInFile = (t: string): boolean => usable(t) && /\.[\p{L}\p{N}]{1,10}$/u.test(t);
  const add = (token: string, line: number, start: number, end: number): void => {
    const t = token.trim();
    if (plain >= max || !usable(t)) return;
    const key = t.replace(/\\/g, '/').toLowerCase();
    if (seen.has(key)) return;
    const bare = !key.includes('/');
    if (bare && named.has(key)) return;
    seen.add(key);
    if (!bare) named.add(key.slice(key.lastIndexOf('/') + 1));
    plain++;
    out.push({ ref: t, line, start, end, spaced: false });
  };
  const lines = text.split(/\r?\n/);
  for (let n = 0; n < lines.length && plain < max; n++) {
    const whole = lines[n];
    if (whole.length > 2000) continue;
    // A link is read as one thing and then blanked out of the line (same
    // length, so later positions hold), so that a piece of it is not read
    // again as a path of its own.
    const line = whole.replace(FILE_URL, (url: string, at: number) => {
      const clean = url.replace(/[.,;:]+$/, '');
      const local = fileUrlPath(clean);
      if (local) add(local, n, at, at + clean.length);
      return ' '.repeat(url.length);
    });
    if (stretches < max && line.includes(' ')) {
      for (const span of spacedPathSpans(line)) {
        if (stretches >= max) break;
        const readings = span.candidates
          .map((raw) => ({ raw, ref: terminalPathReference(raw)?.path ?? raw }))
          .filter((r) => endsInFile(r.ref))
          .slice(0, SPACED_READINGS);
        if (!readings.length) continue;
        stretches++;
        for (const r of readings) out.push({ ref: r.ref, line: n, start: span.start, end: span.start + r.raw.length, spaced: true });
      }
      for (const m of line.matchAll(QUOTED_RELATIVE_SPACED)) {
        const ref = m[2].trim();
        if (stretches >= max) break;
        if (!endsInFile(ref) || ref.split(/\s+/).length > SPACED_RELATIVE_WORDS || /\s--?[A-Za-z]/.test(ref)) continue;
        stretches++;
        out.push({ ref, line: n, start: m.index + 1, end: m.index + 1 + m[2].length, spaced: true });
      }
    }
    for (const span of terminalLinkSpans(line)) {
      if (span.kind !== 'path') continue;
      // Words in brackets are offered whole by the terminal's matcher, which then
      // asks the disk. Here each word stands for itself.
      // Each with its own place on the line, so that a path with spaces found in
      // the same brackets hides its own pieces and not the file named beside it.
      if (/\s/.test(span.token)) {
        const at = line.indexOf(span.token, span.start);
        const base = at >= 0 && at < span.end ? at : span.start;
        for (const word of span.token.matchAll(/\S+/g)) {
          if (isPathToken(word[0])) add(word[0], n, base + word.index, base + word.index + word[0].length);
        }
      }
      else add(span.token, n, span.start, span.end);
    }
    for (const m of line.matchAll(BARE_DOC)) add(m[0], n, m.index, m.index + m[0].length);
  }
  return out;
}

/** The plain readings alone (no path with a space in it), each once, in order. */
export function fileRefsIn(text: string, max = 12): string[] {
  return fileGuessesIn(text, max).filter((g) => !g.spaced).map((g) => g.ref);
}

/** A guess for a file known by its path alone (one a step wrote), placed after the text's own. */
export function fileGuessOf(ref: string, order = 0): FileGuess {
  return { ref, line: Number.MAX_SAFE_INTEGER - 4096 + Math.min(order, 4095), start: 0, end: 0, spaced: false };
}

/**
 * The guesses that are real files, in the order the text names them. `check`
 * asks the disk and answers null for "no such file".
 *
 * A reading with a space in it is taken only when it exists whole, the longest
 * first, and the pieces of it are then not read as files of their own:
 * `my docs/plan.md` is never also `docs/plan.md`. When no such reading exists
 * the plain ones stand, exactly as if the spaced ones had never been tried.
 */
export async function confirmFileGuesses<T>(
  guesses: readonly FileGuess[],
  check: (ref: string) => Promise<T | null>,
  max = 12
): Promise<T[]> {
  type Found = { line: number; start: number; end: number; hit: T };
  const whole: Found[] = [];
  const within = (g: FileGuess): boolean => whole.some((f) => f.line === g.line && g.start < f.end && g.end > f.start);
  const spaced = guesses.filter((g) => g.spaced).sort((a, b) => a.line - b.line || a.start - b.start || b.end - a.end);
  for (const g of spaced) {
    if (within(g)) continue;
    const hit = await check(g.ref).catch(() => null);
    if (hit !== null) whole.push({ line: g.line, start: g.start, end: g.end, hit });
  }
  const found: Found[] = [...whole];
  for (const g of guesses) {
    if (g.spaced || within(g)) continue;
    const hit = await check(g.ref).catch(() => null);
    if (hit !== null) found.push({ line: g.line, start: g.start, end: g.end, hit });
  }
  return found.sort((a, b) => a.line - b.line || a.start - b.start).slice(0, max).map((f) => f.hit);
}

/** An absolute path for a reference, resolved against the agent's folder. */
export function resolveFileRef(cwd: string | null | undefined, ref: string): string | null {
  if (!ref || ref.startsWith('~')) return null;
  // A share is never resolved, so that showing a reply never reaches another machine: asking a share for a file sends it the person's sign-in.
  // Two leading separators of EITHER kind: `\\server\x`, `//server/x`, and the mixed `/\server/x`, which the system folds into the first.
  if (/^[\\/]{2}/.test(ref)) return null;
  if (/^(?:[A-Za-z]:[\\/]|\/)/.test(ref)) return ref;
  if (!cwd) return null;
  const sep = cwd.includes('\\') && !cwd.includes('/') ? '\\' : '/';
  const joined = `${cwd.replace(/[\\/]+$/, '')}${sep}${ref.replace(/^\.[\\/]/, '')}`;
  // Asked again of the result: a folder that is a bare root adds nothing in front.
  return /^[\\/]{2}/.test(joined) ? null : joined;
}

/**
 * A file inside a workspace, written the way the app's own viewer takes it: the
 * workspace folder exactly as the agent has it, then the rest with forward
 * slashes. The viewer matches a file to its workspace by that prefix
 * (ide/IdePanel.tsx), so on Windows `C:\w\notes\a.md` under `C:\w` has to be
 * handed over as `C:\w/notes/a.md`: given with backslashes the viewer opens
 * and shows nothing. Null when the file is not inside the folder.
 */
export function viewerPath(root: string, abs: string): string | null {
  // Forward slashes, no '.', and each '..' taken with the folder before it; null
  // when a '..' climbs past the top. The head ('C:', '' for '/', '' and '' for a
  // share) is kept as it is.
  const parts = (p: string): string[] | null => {
    const raw = p.replace(/\\/g, '/').split('/');
    const head = /^[A-Za-z]:$/.test(raw[0]) || raw[0] === '' ? 1 : 0;
    const out: string[] = raw.slice(0, head);
    for (const seg of raw.slice(head)) {
      if (!seg || seg === '.') continue;
      if (seg !== '..') out.push(seg);
      else if (out.length > head) out.pop();
      else return null;
    }
    return out;
  };
  const base = parts(root);
  const full = parts(abs);
  if (!base || !full || !base.length || full.length <= base.length) return null;
  // A drive is not case sensitive; anything else is.
  const fold = /^[A-Za-z]:$/.test(base[0]) ? (x: string): string => x.toLowerCase() : (x: string): string => x;
  if (base.some((seg, i) => fold(seg) !== fold(full[i]))) return null;
  return `${root.endsWith('/') ? root : `${root}/`}${full.slice(base.length).join('/')}`;
}
