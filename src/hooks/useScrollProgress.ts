'use client';

import { useEffect, useState } from 'react';

export interface ScrollState {
  /** 0 at the top of the document, 1 at the bottom. */
  progress: number;
  /** Past the nav's transparent zone. */
  scrolled: boolean;
  /** Far enough down that "back to top" is worth offering. */
  deep: boolean;
}

/**
 * Coarse scroll state for UI that only changes a few times per page
 * (nav background, back-to-top, chapter tint).
 *
 * Per-frame work — the feather — reads window.scrollY inside its own
 * rAF loop instead, so it never triggers a React render.
 */
export function useScrollProgress(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    scrolled: false,
    deep: false,
  });

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      setState((prev) => {
        const next = {
          progress,
          scrolled: y > 30,
          deep: y > window.innerHeight * 1.2,
        };
        // Skip renders for sub-pixel progress changes.
        return Math.abs(next.progress - prev.progress) < 0.002 &&
          next.scrolled === prev.scrolled &&
          next.deep === prev.deep
          ? prev
          : next;
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}
