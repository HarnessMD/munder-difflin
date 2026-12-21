/**
 * Keep an agent's screen being READ while its terminal is not on show.
 *
 * The terminal view feeds every chunk its agent prints to the status parser
 * (hooks/usePtyParser), which is how "waiting on your answer" is noticed. With
 * the Chat tab up there is no terminal view, so this takes the same tap on the
 * pooled terminal. It never takes the slot from a terminal view that has it
 * (the fullscreen one), and takes it back once that view is gone.
 */
import { useEffect, useRef } from 'react';
import { claimStreamTap, releaseStreamTap } from '../terminalPool';

export function usePtyStreamTap(ptyId: string | undefined, onData: (chunk: string) => void): void {
  const cb = useRef(onData);
  cb.current = onData;
  useEffect(() => {
    if (!ptyId) return;
    const tap = (chunk: string): void => cb.current(chunk);
    claimStreamTap(ptyId, tap);
    const again = setInterval(() => { claimStreamTap(ptyId, tap); }, 2000);
    return () => {
      clearInterval(again);
      releaseStreamTap(ptyId, tap);
    };
  }, [ptyId]);
}
