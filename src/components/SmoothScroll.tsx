'use client';

import Lenis from 'lenis';
import {useEffect} from 'react';

/** The page's one smoothing loop. Off under reduced motion; native scroll events still fire. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({lerp: 0.09, anchors: {offset: -64}, autoRaf: false});
    let raf = 0;
    const tick = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
