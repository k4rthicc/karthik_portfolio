import type {ReactNode} from 'react';
import {Reveal} from './Reveal';

export function SectionHead({kicker, title, intro, index, level = 'h2'}: {kicker: string; title: ReactNode; intro?: string; index: string; level?: 'h1' | 'h2'}) {
  const H = level;
  return (
    <Reveal className="mb-[clamp(32px,5vw,64px)] grid gap-5 md:grid-cols-[1fr_minmax(0,420px)] md:items-end">
      <div>
        <p className="kicker mb-4">
          ( {index} — {kicker} )
        </p>
        <H className="section-title">{title}</H>
      </div>
      {intro && <p className="text-lede text-mute md:pb-1">{intro}</p>}
    </Reveal>
  );
}

export const wrap = 'mx-auto w-full max-w-[1320px] px-[clamp(16px,3vw,40px)]';
