'use client';

import {useEffect, useRef, useState} from 'react';
import {journey} from '@/content/site';

/*
 * The page's scroll moment: a 420svh stage pins while the route from VIT to AI PM inks itself
 * leg by leg, a marker riding the line, the stop captions and readout swapping as each stop is
 * reached. Scroll progress is arithmetic written straight to the DOM: no React state per frame.
 */

type Geo = {view: string; pts: [number, number][]; legs: string[]; label: number};

/** Landscape: the route runs left to right. Portrait (phones): it zig-zags upward, so it fills the frame. */
const WIDE: [number, number][] = [
  [80, 400],
  [300, 170],
  [520, 370],
  [760, 140],
  [960, 350],
  [1120, 110],
];
const TALL: [number, number][] = [
  [70, 740],
  [420, 610],
  [80, 470],
  [420, 330],
  [80, 195],
  [420, 60],
];
const GEO: Record<'wide' | 'tall', Geo> = {
  wide: {
    view: '0 0 1200 500',
    pts: WIDE,
    legs: WIDE.slice(1).map(([x1, y1], i) => {
      const [x0, y0] = WIDE[i];
      return `M${x0} ${y0} C ${x0 + 120} ${y0}, ${x1 - 120} ${y1}, ${x1} ${y1}`;
    }),
    label: 26,
  },
  tall: {
    view: '0 0 500 800',
    pts: TALL,
    legs: TALL.slice(1).map(([x1, y1], i) => {
      const [x0, y0] = TALL[i];
      return `M${x0} ${y0} C ${x0} ${y0 - 80}, ${x1} ${y1 + 80}, ${x1} ${y1}`;
    }),
    label: 30,
  },
};
const WINDOW: [number, number] = [0.06, 0.9];

const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

export function Journey() {
  const stageRef = useRef<HTMLElement>(null);
  const legRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const riderRef = useRef<SVGGElement>(null);
  const capRefs = useRef<(HTMLLIElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<'wide' | 'tall'>('wide');
  const {view, pts: PTS, legs: LEGS, label} = GEO[mode];

  useEffect(() => {
    const mq = window.matchMedia('(max-aspect-ratio: 4/5)');
    const pick = () => setMode(mq.matches ? 'tall' : 'wide');
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);

  useEffect(() => {
    const stage = stageRef.current!;
    const legs = legRefs.current.slice(0, GEO[mode].legs.length).filter(Boolean) as SVGPathElement[];
    const lengths = legs.map((p) => p.getTotalLength());
    let current = -1;
    let raf = 0;

    const apply = () => {
      raf = 0;
      const r = stage.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? clamp(-r.top / travel) : 0;
      const u = clamp((p - WINDOW[0]) / (WINDOW[1] - WINDOW[0])) * legs.length; // 0 → 5
      const leg = Math.min(legs.length - 1, Math.floor(u));

      legs.forEach((path, i) => {
        const k = easeOutCubic(clamp(u - i));
        path.style.strokeDashoffset = String(1 - k);
        if (i === leg) {
          const pt = path.getPointAtLength(lengths[i] * k);
          riderRef.current!.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        }
      });

      const active = Math.min(journey.stops.length - 1, Math.floor(u + 0.02));
      if (active !== current) {
        current = active;
        dotRefs.current.forEach((d, i) => d?.toggleAttribute('data-on', i <= active));
        capRefs.current.forEach((c, i) => {
          if (!c) return;
          c.toggleAttribute('data-on', i === active);
          c.setAttribute('aria-hidden', i === active ? 'false' : 'true');
        });
        barRefs.current.forEach((b, i) => b?.toggleAttribute('data-on', i <= active));
        readoutRef.current!.textContent = journey.stops[active].readout;
        countRef.current!.textContent = String(active + 1).padStart(2, '0');
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mode]);

  const total = String(journey.stops.length).padStart(2, '0');

  return (
    <section ref={stageRef} id="journey" aria-labelledby="journey-title" className="journey-stage relative">
      <div className="journey-pin flex flex-col overflow-hidden px-[clamp(16px,3vw,40px)] pt-[calc(64px+clamp(20px,4vh,48px))] pb-[clamp(20px,4vh,48px)]">
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <p className="kicker mb-4">( 04 — {journey.kicker} )</p>
              <h2 id="journey-title" className="section-title">
                {journey.title}
              </h2>
            </div>
            <div className="font-mono text-[11px] tracking-[0.14em] text-mute uppercase">
              <p aria-live="off">
                Stop <span ref={countRef} className="text-ink tabular-nums">01</span> / {total} ·{' '}
                <span ref={readoutRef} className="text-disc">
                  {journey.stops[0].readout}
                </span>
              </p>
              <div aria-hidden className="mt-3 flex gap-1">
                {journey.stops.map((s, i) => (
                  <span
                    key={s.id}
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    data-on={i === 0 ? '' : undefined}
                    className="h-[3px] w-7 rounded-full bg-line data-[on]:bg-disc"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-[clamp(8px,3vh,32px)] min-h-0 flex-1">
            <svg
              viewBox={view}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={`Career route: ${journey.stops.map((s) => s.place).join(', then ')}.`}
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <g fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="3 7">
                {LEGS.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <g fill="none" strokeWidth="2.5" strokeLinecap="round">
                {LEGS.map((d, i) => (
                  <path
                    key={d}
                    ref={(el) => {
                      legRefs.current[i] = el;
                    }}
                    d={d}
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={1}
                    stroke={i === LEGS.length - 1 ? 'var(--disc)' : 'var(--ink)'}
                  />
                ))}
              </g>
              {PTS.map(([x, y], i) => {
                const s = journey.stops[i];
                const below = mode === 'wide' ? i % 2 === 0 : false;
                const anchor = mode === 'wide' ? (i === 0 ? 'start' : i === PTS.length - 1 ? 'end' : 'middle') : x < 250 ? 'start' : 'end';
                return (
                  <g key={s.id}>
                    <circle
                      ref={(el) => {
                        dotRefs.current[i] = el;
                      }}
                      cx={x}
                      cy={y}
                      r={9}
                      data-on={i === 0 ? '' : undefined}
                      className="fill-page stroke-ink/40 transition-[fill,stroke] duration-300 data-[on]:fill-disc data-[on]:stroke-disc"
                      strokeWidth={2}
                    />
                    <text
                      x={x}
                      y={below ? y + 44 : y - 28}
                      textAnchor={anchor}
                      fontSize={label}
                      className="fill-ink font-display font-bold tracking-[-0.02em]"
                    >
                      {s.place}
                    </text>
                  </g>
                );
              })}
              <g ref={riderRef} transform={`translate(${PTS[0][0]} ${PTS[0][1]})`} aria-hidden>
                <circle r={20} fill="var(--disc)" opacity={0.22} />
                <circle r={6} fill="var(--ink)" />
              </g>
            </svg>
          </div>

          <ol className="journey-steps relative grid min-h-[150px] md:min-h-[120px]">
            {journey.stops.map((s, i) => (
              <li
                key={s.id}
                ref={(el) => {
                  capRefs.current[i] = el;
                }}
                data-on={i === 0 ? '' : undefined}
                aria-hidden={i === 0 ? 'false' : 'true'}
                className="col-start-1 row-start-1 grid translate-y-2 gap-x-10 gap-y-2 opacity-0 data-[on]:translate-y-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
              >
                <div>
                  <p className="kicker !text-[10px]">{s.role}</p>
                  <h3 className="mt-1.5 font-display text-[clamp(26px,3vw,40px)] leading-none font-bold tracking-[-0.035em]">{s.place}</h3>
                </div>
                <p className="max-w-[56ch] text-[15.5px] leading-relaxed text-mute md:pt-5">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
