'use client';

import {useCallback, useRef, useState} from 'react';
import {buttonVariants} from '@/components/ui/button';
import {hero, person, strip} from '@/content/site';
import {withBase} from '@/lib/base';
import {cn} from '@/lib/utils';
import {FaceCanvas, type Mood} from './FaceCanvas';
import {faces} from './faces';
import {useFitHeadline} from './hooks';

const DISC = '#2f4bf0';

function MoodMeter({mood}: {mood: Mood}) {
  const p = mood.patience;
  return (
    <div className="w-full max-w-[380px] space-y-3" aria-live="polite">
      <div className="flex items-baseline justify-between text-micro uppercase">
        <span className="text-mute">Current mood</span>
        <span className="font-display text-[15px] font-bold tracking-[-0.01em] normal-case">{faces[mood.face].mood}</span>
      </div>
      <div>
        <div className="mb-1.5 flex justify-between text-micro uppercase text-mute">
          <span>Patience</span>
          <span className="tabular-nums">{p}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{width: `${p}%`, background: `color-mix(in oklab, var(--disc) ${p}%, #e8412c)`}}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * The stretchable-face hero: a fitted one-line "HEY, I'M KARTHIK" with the stretchable face
 * tucked under it, positioning copy on the left, the mood meter and the three CTAs on the right.
 */
export function Hero() {
  const title = useFitHeadline<HTMLHeadingElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>({face: 'base', patience: 100, pulls: 0});
  const onMood = useCallback((m: Mood) => setMood(m), []);

  return (
    <div className="flex min-h-[calc(100svh-64px)] flex-col">
      <section
        aria-label="Introduction"
        className="relative isolate flex flex-1 flex-col px-[clamp(16px,2.4vw,36px)] pt-[clamp(20px,5vh,56px)] text-center"
      >
        <h1 ref={title} className="headline relative z-0 inline-block text-[21vw] md:whitespace-nowrap">
          <span className="block md:inline">Hey, I’m </span>
          <span className="marker">{person.first}</span>
        </h1>

        <div className="relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-8 text-left md:grid-cols-[1fr_auto_1fr]">
          <div ref={stageRef} className="stage relative mx-auto aspect-square w-[min(100vw,580px)] md:order-2 md:w-[min(46vw,78svh)] md:self-start">
            <p
              className={`hint absolute top-[22%] right-[9%] rotate-6 font-serif text-[clamp(17px,1.5vw,22px)] italic md:right-[-8%] ${
                mood.pulls ? 'translate-y-2 opacity-0' : ''
              }`}
            >
              pull my face
              <svg viewBox="0 0 60 40" className="ml-6 block h-8 w-12 -scale-x-100" fill="none" aria-hidden>
                <path d="M4 4c18 2 34 12 44 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M40 31l8 4 1-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </p>
          </div>

          <div className="relative z-10 max-w-[400px] space-y-3 pb-[clamp(20px,5vh,48px)] text-lede md:order-1">
            <p className="font-mono text-micro uppercase text-mute">{hero.kicker}</p>
            <p className="font-display text-[clamp(22px,1.9vw,30px)] leading-[1.05] font-bold tracking-[-0.025em] text-balance">
              {hero.headline}
            </p>
            <p className="text-mute">{hero.sub}</p>
          </div>

          <div className="relative z-10 flex flex-col gap-7 pb-[clamp(20px,5vh,48px)] md:order-3 md:items-end">
            <MoodMeter mood={mood} />
            <div className="flex w-full max-w-[380px] flex-wrap gap-2 md:justify-end">
              {hero.ctas.map((c) => (
                <a
                  key={c.label}
                  href={withBase(c.href)}
                  download={'download' in c ? true : undefined}
                  className={cn(buttonVariants({variant: c.kind === 'primary' ? 'primary' : 'ghost', size: 'md'}))}
                >
                  {c.label}
                  {c.kind === 'primary' && <span aria-hidden>→</span>}
                </a>
              ))}
            </div>
          </div>
        </div>

        <FaceCanvas stageRef={stageRef} discColor={DISC} onMood={onMood} />
      </section>

      <div className="relative z-10 border-y border-line px-[clamp(16px,2.4vw,36px)] py-5">
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-mute">
          <li className="text-micro font-medium uppercase">{strip.label}</li>
          {strip.items.map((p) => (
            <li key={p.name} className={`text-wordmark ${p.font}`}>
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
