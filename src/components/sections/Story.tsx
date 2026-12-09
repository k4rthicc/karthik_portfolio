import {story} from '@/content/site';
import {Reveal} from '../Reveal';
import {wrap} from '../SectionHead';

export function Story() {
  const [a, b, c, d] = story.title;
  return (
    <section id="about" aria-labelledby="about-title" className={`${wrap} py-[clamp(72px,12vw,160px)]`}>
      <div className="grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker mb-4">( 02 — {story.kicker} )</p>
          <h2 id="about-title" className="section-title">
            {a}
            <br />
            {b}
            <span className="serif-word text-[1.06em]">{c}</span>
            {d}
          </h2>
          <p className="mt-6 max-w-[44ch] text-lede text-mute">{story.intro}</p>
        </Reveal>
        <ol className="relative">
          <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-line" />
          {story.steps.map((s, i) => (
            <li key={s.k} className="relative pb-[clamp(22px,3vw,36px)] pl-10 last:pb-0">
              {/* Outside the Reveal: its transform would become the dot's containing block. */}
              <span
                aria-hidden
                className={`absolute top-[5px] left-0 size-[15px] rounded-full border-2 ${
                  i === story.steps.length - 1 ? 'border-disc bg-disc' : 'border-ink/30 bg-page'
                }`}
              />
              <Reveal delay={0.04 * i}>
                <p className="kicker !text-[10px]">
                  {String(i + 1).padStart(2, '0')} · {s.t}
                </p>
                <h3 className="mt-1.5 font-display text-[clamp(22px,2.2vw,30px)] font-bold tracking-[-0.03em]">{s.k}</h3>
                <p className="mt-1.5 max-w-[52ch] text-[15.5px] leading-relaxed text-mute">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
