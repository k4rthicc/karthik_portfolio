'use client';

import {animate, useInView, useReducedMotion} from 'framer-motion';
import {useEffect, useRef} from 'react';
import {kpis, sections} from '@/content/site';
import {Reveal} from '../Reveal';
import {SectionHead, wrap} from '../SectionHead';

const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

function Counter({value, prefix = '', suffix = ''}: {value: number; prefix?: string; suffix?: string}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, margin: '0px 0px -15% 0px'});
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduced) {
      el.textContent = `${prefix}${fmt(value)}${suffix}`;
      return;
    }
    const c = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${prefix}${fmt(v)}${suffix}`),
    });
    return () => c.stop();
  }, [inView, reduced, value, prefix, suffix]);
  // Server render shows the final number, so it reads without JS.
  return (
    <span ref={ref} className="tabular-nums">
      {`${prefix}${fmt(value)}${suffix}`}
    </span>
  );
}

export function Kpis() {
  return (
    <section id="impact" aria-labelledby="impact-title" className={`${wrap} py-[clamp(72px,12vw,160px)]`}>
      <SectionHead index="01" kicker={sections.impact.kicker} title={<span id="impact-title">{sections.impact.title}</span>} />
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((k, i) => (
          <li key={k.label} className="bg-page p-[clamp(22px,2.6vw,36px)]">
            <Reveal delay={i * 0.05}>
              <p className="font-display text-[clamp(44px,5.4vw,76px)] leading-none font-bold tracking-[-0.045em]">
                <Counter value={k.value} prefix={k.prefix} suffix={k.suffix} />
              </p>
              <p className="mt-3 text-[15px] font-medium tracking-[-0.01em]">{k.label}</p>
              <p className="kicker mt-2 !text-[10px]">{k.context}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
