import Link from 'next/link';
import {person} from '@/content/site';
import {ButtonLink} from './ui/button';
import {wrap} from './SectionHead';

/** Closing band for inner pages (the full contact section lives on the home page). */
export function PageFoot() {
  return (
    <footer className="mt-[clamp(72px,10vw,140px)] border-t border-line">
      <div className={`${wrap} flex flex-col gap-8 py-[clamp(48px,7vw,96px)] md:flex-row md:items-end md:justify-between`}>
        <div>
          <p className="kicker mb-4">( Contact )</p>
          <p className="font-display text-[clamp(32px,4.4vw,60px)] leading-[0.98] font-bold tracking-[-0.04em]">
            Let’s build what identity needs <span className="serif-word text-disc">next</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/#contact">Get in touch →</ButtonLink>
          <a href={person.linkedin} className="inline-flex h-11 items-center rounded-full border border-line px-5 text-[14px] font-medium hover:border-ink/40">
            LinkedIn
          </a>
        </div>
      </div>
      <div className={`${wrap} flex justify-between border-t border-line py-5 text-[12px] text-mute`}>
        <span>© {new Date().getFullYear()} {person.name}</span>
        <Link href="/" className="hover:text-ink">
          Home ↑
        </Link>
      </div>
    </footer>
  );
}
