import {branding} from '@/content/site';
import {Reveal} from '../Reveal';
import {wrap} from '../SectionHead';

export function Branding() {
  return (
    <section aria-label="What I do" className="border-y border-line py-[clamp(80px,14vw,200px)]">
      <Reveal className={wrap}>
        <p className="font-display text-[clamp(38px,6.6vw,104px)] leading-[0.95] font-bold tracking-[-0.045em] text-balance">
          {branding.lead}
          <span className="serif-word text-disc">{branding.accent}</span>
          {branding.tail}
        </p>
        <p className="mt-8 max-w-[52ch] text-lede text-mute">{branding.note}</p>
      </Reveal>
    </section>
  );
}
