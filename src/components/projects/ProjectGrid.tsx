'use client';

import {AnimatePresence, motion} from 'framer-motion';
import Link from 'next/link';
import {useState} from 'react';
import {Badge, Tbd} from '@/components/ui/badge';
import {categories, projects, type Category, type Project} from '@/content/projects';
import {isTbd} from '@/lib/utils';
import {AgentConsole} from './AgentConsole';

type Filter = 'All' | Category;

function Result({r}: {r: Project['results'][number]}) {
  return (
    <div>
      <p className="font-display text-[28px] leading-none font-bold tracking-[-0.04em]">{isTbd(r.value) ? <Tbd>{r.value}</Tbd> : r.value}</p>
      <p className="mt-1.5 text-[12.5px] text-mute">{r.label}</p>
    </div>
  );
}

function Card({p}: {p: Project}) {
  const big = p.featured;
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={`card group flex h-full flex-col gap-6 p-[clamp(22px,2.4vw,32px)] transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.2,0.7,0.1,1)] hover:-translate-y-1 hover:border-ink/25 ${
        big ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10' : ''
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {big && <Badge tone="accent">Featured</Badge>}
          {p.categories.map((c) => (
            <Badge key={c}>{c}</Badge>
          ))}
        </div>
        <h3 className={`font-display font-bold tracking-[-0.03em] ${big ? 'text-[clamp(28px,3vw,44px)] leading-[1]' : 'text-[24px] leading-[1.05]'}`}>
          {p.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-mute">{p.tagline}</p>
        <div className={`mt-auto grid gap-4 pt-2 ${big ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {p.results.slice(0, big ? 2 : 1).map((r) => (
            <Result key={r.label} r={r} />
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium">
          Read case study
          <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </div>
      {big && (
        <div className="self-center">
          <AgentConsole console={p.console} />
        </div>
      )}
    </Link>
  );
}

export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>('All');
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter));
  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-1.5">
        {(['All', ...categories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
              filter === f ? 'bg-ink text-page' : 'border border-line hover:border-ink/40'
            }`}
          >
            {f}
            <span className="ml-1.5 tabular-nums opacity-50">{f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length}</span>
          </button>
        ))}
      </div>
      <motion.ul layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{opacity: 0, scale: 0.97}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.97}}
              transition={{duration: 0.4, ease: [0.2, 0.7, 0.1, 1]}}
              className={p.featured ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <Card p={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
