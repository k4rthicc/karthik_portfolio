'use client';

import {motion, useReducedMotion} from 'framer-motion';
import type {ReactNode} from 'react';

const EASE = [0.16, 1, 0.3, 1] as const; // house entrance curve

/** Timed entrance (not scroll-scrubbed): rises in once when it enters the viewport. */
export function Reveal({children, delay = 0, className, y = 18}: {children: ReactNode; delay?: number; className?: string; y?: number}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : {opacity: 0, y}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '0px 0px -10% 0px'}}
      transition={{duration: 0.8, ease: EASE, delay}}
    >
      {children}
    </motion.div>
  );
}
