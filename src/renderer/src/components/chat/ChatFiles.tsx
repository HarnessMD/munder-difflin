/**
 * Files in a chat message: pictures shown in place, and a chip for every other
 * file the message names, each opened with one click.
 *
 * What a click does is decided by type (shared/chatFiles.ts): a picture grows
 * to fill the window, a document opens in the person's normal app, text opens
 * in the app's own viewer, and anything that could run is only shown in its
 * folder. Nothing is ever opened without a click.
 *
 * The names come from agent output, so each is checked on disk (a metadata-
 * only stat) before it is offered: a name that is not a real file never
 * becomes a chip.
 */
import { memo, useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { confirmFileGuesses, fileName, fileOpenKind, resolveFileRef, viewerPath, type FileGuess, type FileOpenKind } from '@shared/chatFiles';
import { useWorkspaceImage } from '@/hooks/useWorkspaceImage';
import { useStore } from '@/store/store';
import { ownerOfPath } from '@/ide/ownerOfPath';
import { Icon, type IconName } from '../Icon';
import { PixelButton } from '../PixelButton';
import { showToast } from '../toast';
import i18n from '@/i18n';

export interface ChatFile {
  /** Absolute, as the disk reported it. */
  path: string;
  name: string;
  kind: FileOpenKind;
}

/* ---- which of the named files are real ---------------------------------- */

const STAT_TTL_MS = 15_000;
const statCache = new Map<string, { at: number; hit: string | null }>();

/** The file's real path when it exists and is a regular file, else null. */
async function realFile(abs: string): Promise<string | null> {
  const cached = statCache.get(abs);
  if (cached && Date.now() - cached.at < STAT_TTL_MS) return cached.hit;
  let hit: string | null = null;
  try {
    const st = await window.cth.statAbs(abs);
    if (st?.exists && st.isFile) hit = st.path || abs;
  } catch { /* not there */ }
  if (statCache.size > 800) statCache.clear();
  statCache.set(abs, { at: Date.now(), hit });
  return hit;
}

/** Resolve and check a message's file names. Nothing is checked until `active`. */
export function useChatFiles(cwd: string | undefined, refs: readonly FileGuess[], active: boolean): ChatFile[] {
  const [files, setFiles] = useState<ChatFile[]>([]);
  const key = refs.map((g) => g.ref).join('\n');
  useEffect(() => {
    if (!active || !refs.length) { setFiles([]); return; }
    let alive = true;
    void (async () => {
      const out: ChatFile[] = [];
      const seen = new Set<string>();
      // A path with a space in it is one file only if the disk has the whole of it.
      const confirmed = await confirmFileGuesses(refs, (ref) => {
        const abs = resolveFileRef(cwd, ref);
        return abs ? realFile(abs) : Promise.resolve(null);
      });
      for (const real of confirmed) {
        const k = real.replace(/\\/g, '/').toLowerCase();
        if (seen.has(k)) continue;
        seen.add(k);
        out.push({ path: real, name: fileName(real), kind: fileOpenKind(real) });
      }
      if (alive) setFiles(out);
    })();
    return () => { alive = false; };
    // `key` stands for `refs`: the same names in the same order are the same list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cwd, key, active]);
  return files;
}

/* ---- one click ----------------------------------------------------------- */

const failed = (): void => { showToast(i18n.t('chat.openFailed'), { tone: 'bad' }); };

/** Show the file selected in its folder. The fallback for everything. */
export async function revealChatFile(path: string): Promise<void> {
  try {
    const res = await window.cth.revealPath(path);
    if (!res.ok) failed();
  } catch { failed(); }
}

/** Open a file the way its type allows. Never runs anything: a type main will
 *  not open is shown in its folder instead. */
export async function openChatFile(file: Pick<ChatFile, 'path' | 'kind'>): Promise<void> {
  try {
    if (file.kind === 'document' || file.kind === 'image') {
      const res = await window.cth.openDocument(file.path);
      if (res.ok) return;
    } else if (file.kind === 'viewer') {
      const st = useStore.getState();
      // The app's own viewer reads a file inside a workspace it knows.
      const owner = ownerOfPath(st.agents, file.path);
      const inViewer = owner?.cwd ? viewerPath(owner.cwd, file.path) : null;
      if (inViewer) { st.openFileInIde(inViewer); return; }
      const res = await window.cth.openDocument(file.path);
      if (res.ok) return;
    }
  } catch { /* fall through to the folder */ }
  await revealChatFile(file.path);
}

/* ---- pictures ------------------------------------------------------------ */

function splitPath(p: string): { dir: string; base: string } {
  const i = Math.max(p.lastIndexOf('/'), p.lastIndexOf('\\'));
  if (i < 0) return { dir: '', base: p };
  // Keep a drive root's separator (`C:\`), which is not the same place as `C:`.
  const dir = i <= 2 ? p.slice(0, i + 1) : p.slice(0, i);
  return { dir, base: p.slice(i + 1) };
}

function ChatThumb({ file, onOpen }: { file: ChatFile; onOpen: (f: ChatFile) => void }) {
  const { t } = useTranslation();
  const { dir, base } = splitPath(file.path);
  const img = useWorkspaceImage(dir, base);
  // A picture that will not load (too big, not really a picture) is still a file to open.
  if (img.status === 'error') return <FileChip file={file} onOpen={() => { void openChatFile(file); }} />;
  return (
    <button
      type="button"
      className="cth-chat-thumb"
      title={file.name}
      onClick={() => onOpen(file)}
      style={{ display: 'block', height: 132, minWidth: 64, maxWidth: '100%' }}
    >
      {img.status === 'ready'
        ? <img src={img.url} alt={t('chat.imageAlt', { name: file.name })} style={{ display: 'block', height: 132, maxWidth: '100%', objectFit: 'contain' }} />
        : <span style={{ display: 'block', width: 132, height: 132 }} />}
    </button>
  );
}

/** A picture at full size over the whole window. Esc, the backdrop or Close shuts it. */
function Lightbox({ file, onClose }: { file: ChatFile; onClose: () => void }) {
  const { t } = useTranslation();
  const { dir, base } = splitPath(file.path);
  const img = useWorkspaceImage(dir, base);
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const bar: CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', flexShrink: 0,
    background: 'var(--cth-cream-100)', boxShadow: 'inset 0 -2px 0 var(--cth-ink-900)'
  };
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={file.name}
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 4000, display: 'flex', flexDirection: 'column', background: 'rgba(26, 19, 32, 0.86)' }}
    >
      <div style={bar} onClick={(e) => e.stopPropagation()}>
        <Icon name="image" />
        <span dir="ltr" style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--cth-font-mono)', fontSize: 12, color: 'var(--cth-ink-900)' }}>{file.name}</span>
        <PixelButton size="sm" variant="secondary" onClick={() => { void openChatFile(file); }}>{t('chat.openFile')}</PixelButton>
        <PixelButton size="sm" variant="ghost" onClick={() => { void revealChatFile(file.path); }}>{t('chat.showInFolder')}</PixelButton>
        <PixelButton size="sm" variant="ghost" onClick={onClose}>{t('chat.close')}</PixelButton>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        {img.status === 'ready' && (
          <img
            src={img.url}
            alt={t('chat.imageAlt', { name: file.name })}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', background: 'var(--cth-paper-100)', boxShadow: '0 0 0 2px var(--cth-ink-900)', imageRendering: 'auto' }}
          />
        )}
      </div>
    </div>,
    document.body
  );
}

/* ---- chips --------------------------------------------------------------- */

const ICON: Record<FileOpenKind, IconName> = { image: 'image', document: 'ledger', viewer: 'code', reveal: 'folder' };

function FileChip({ file, onOpen }: { file: ChatFile; onOpen: () => void }) {
  const { t } = useTranslation();
  const hint = file.kind === 'reveal' ? t('chat.showInFolder') : t('chat.openFile');
  return (
    <button
      type="button"
      className="cth-chat-chip"
      onClick={onOpen}
      title={`${hint}: ${file.path}`}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, height: 28, padding: '0 8px', maxWidth: '100%',
        fontFamily: 'var(--cth-font-mono)', fontSize: 12, color: 'var(--cth-ink-900)'
      }}
    >
      <Icon name={ICON[file.kind]} />
      <span dir="ltr" style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</span>
    </button>
  );
}

export interface ChatFileRowProps {
  /** The agent's folder: what a relative name is read against. */
  cwd: string | undefined;
  /** Names as the message wrote them, absolute or relative. */
  refs: readonly FileGuess[];
}

/** The pictures and file chips under one message. Draws nothing until it has
 *  scrolled into view, so a long conversation does not stat every file it ever
 *  named on the way in. */
export const ChatFileRow = memo(function ChatFileRow({ cwd, refs }: ChatFileRowProps) {
  const marker = useRef<HTMLDivElement | null>(null);
  const [seen, setSeen] = useState(false);
  const [zoomed, setZoomed] = useState<ChatFile | null>(null);
  useEffect(() => {
    const el = marker.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver !== 'function') { setSeen(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  const files = useChatFiles(cwd, refs, seen);
  const pictures = files.filter((f) => f.kind === 'image');
  const others = files.filter((f) => f.kind !== 'image');
  return (
    <div ref={marker} data-chat-files style={{ minHeight: refs.length && !seen ? 1 : undefined }}>
      {pictures.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {pictures.map((f) => <ChatThumb key={f.path} file={f} onOpen={setZoomed} />)}
        </div>
      )}
      {others.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
          {others.map((f) => <FileChip key={f.path} file={f} onOpen={() => { void openChatFile(f); }} />)}
        </div>
      )}
      {zoomed && <Lightbox file={zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
});

/** Open a file a step names (as the agent wrote it), once it is known to be real. */
export async function openChatRef(cwd: string | undefined, ref: string): Promise<void> {
  const abs = resolveFileRef(cwd, ref);
  const real = abs ? await realFile(abs) : null;
  if (!real) { failed(); return; }
  await openChatFile({ path: real, kind: fileOpenKind(real) });
}
