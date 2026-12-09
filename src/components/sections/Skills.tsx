import {sections, skills} from '@/content/site';
import {Reveal} from '../Reveal';
import {SectionHead, wrap} from '../SectionHead';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className={`${wrap} py-[clamp(72px,12vw,160px)]`}>
      <SectionHead index="06" kicker={sections.skills.kicker} title={<span id="skills-title">{sections.skills.title}</span>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.06} className="card p-7">
            <p className="kicker">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-6 font-display text-[26px] font-bold tracking-[-0.03em]">{g.group}</h3>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-ink/85">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
