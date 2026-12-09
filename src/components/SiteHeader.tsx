'use client';

import Link from 'next/link';
import {nav, person} from '@/content/site';
import {useTheme} from '@/lib/theme';

export function SiteHeader() {
  const [dark, toggle] = useTheme();
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-transparent bg-page/80 backdrop-blur-md [backdrop-filter:saturate(1.4)_blur(12px)]">
      <div className="flex h-full items-center justify-between gap-4 px-[clamp(16px,2.4vw,36px)]">
        <Link href="/" className="flex items-center gap-2.5 font-display text-[15px] font-bold tracking-[-0.01em]">
          <span className="grid size-8 place-items-center rounded-full bg-disc text-[12px] text-white">{person.initials}</span>
          <span className="hidden sm:inline">{person.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3.5 py-2 text-ui font-semibold uppercase transition-colors duration-200 hover:bg-line md:inline-flex"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" className="rounded-full bg-ink px-3.5 py-2 text-ui font-semibold uppercase text-page transition-opacity duration-200 hover:opacity-85">
            Contact
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={dark}
            aria-label="Dark mode"
            className="ml-2 flex h-7 w-12 items-center rounded-full bg-sun p-1"
          >
            <span className={`size-5 rounded-full bg-ink transition-transform duration-300 ${dark ? 'translate-x-5' : ''}`} />
          </button>
        </nav>
      </div>
    </header>
  );
}
