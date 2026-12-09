import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import type {ReactNode} from 'react';
import {PageFoot} from '@/components/PageFoot';
import {AgentConsole} from '@/components/projects/AgentConsole';
import {ArchitectureDiagram} from '@/components/projects/ArchitectureDiagram';
import {Reveal} from '@/components/Reveal';
import {wrap} from '@/components/SectionHead';
import {Badge, Tbd} from '@/components/ui/badge';
import {getProject, projects} from '@/content/projects';
import {isTbd} from '@/lib/utils';

type Params = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return projects.map((p) => ({slug: p.slug}));
}

export async function generateMetadata({params}: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {title: p.title, description: p.tagline, alternates: {canonical: `/projects/${p.slug}`}, openGraph: {title: p.title, description: p.tagline}};
}

function Block({n, title, children}: {n: string; title: string; children: ReactNode}) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-[clamp(32px,4vw,56px)] md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
      <p className="kicker pt-1">
        {n} · {title}
      </p>
      <div className="max-w-[68ch] text-[16.5px] leading-relaxed">{children}</div>
    </Reveal>
  );
}

const List = ({items}: {items: string[]}) => (
  <ul className="space-y-2.5">
    {items.map((i) => (
      <li key={i} className="flex gap-3">
        <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-disc" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
);

export default async function ProjectPage({params}: Params) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <article>
      <header className={`${wrap} pt-[clamp(40px,7vw,96px)]`}>
        <Reveal>
          <Link href="/#work" className="kicker hover:text-ink">
            ← All case studies
          </Link>
          <div className="mt-8 flex flex-wrap gap-1.5">
            {p.categories.map((c) => (
              <Badge key={c}>{c}</Badge>
            ))}
          </div>
          <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(42px,7vw,104px)] leading-[0.92] font-bold tracking-[-0.045em]">{p.title}</h1>
          <p className="mt-6 max-w-[52ch] text-[clamp(17px,1.5vw,21px)] leading-snug text-mute">{p.tagline}</p>
          <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="kicker !text-[10px]">Role</dt>
              <dd className="mt-1.5 text-[15px]">{p.role}</dd>
            </div>
            <div className="lg:col-span-3">
              <dt className="kicker !text-[10px]">Stack</dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1 text-[13px]">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>
      </header>

      <section aria-label="Product view" className={`${wrap} mt-[clamp(32px,5vw,64px)]`}>
        <Reveal className="card grid gap-8 p-[clamp(20px,3vw,48px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <AgentConsole console={p.console} />
          <ul className="grid grid-cols-2 gap-6">
            {p.results.map((r) => (
              <li key={r.label}>
                <p className="font-display text-[clamp(32px,3.4vw,48px)] leading-none font-bold tracking-[-0.045em]">{isTbd(r.value) ? <Tbd>{r.value}</Tbd> : r.value}</p>
                <p className="mt-2 text-[13.5px] text-mute">{r.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <div className={`${wrap} mt-[clamp(48px,7vw,96px)]`}>
        <Block n={num()} title="Problem">
          <p>{p.problem}</p>
        </Block>
        <Block n={num()} title="Why it mattered">
          <p>{p.why}</p>
        </Block>
        {p.users && (
          <Block n={num()} title="Users">
            <List items={p.users} />
          </Block>
        )}
        {p.discovery && (
          <Block n={num()} title="Discovery">
            <List items={p.discovery} />
          </Block>
        )}
        <Block n={num()} title="Product thinking">
          <List items={p.thinking} />
        </Block>
        {p.decisions && (
          <Block n={num()} title="Design decisions">
            <div className="grid gap-4 sm:grid-cols-3">
              {p.decisions.map((d) => (
                <div key={d.title} className="rounded-[14px] border border-line p-5">
                  <p className="font-display text-[17px] leading-tight font-bold tracking-[-0.02em]">{d.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-mute">{d.body}</p>
                </div>
              ))}
            </div>
          </Block>
        )}
        <Block n={num()} title="Workflow">
          <ol className="space-y-3">
            {p.workflow.map((w, i) => (
              <li key={w} className="flex gap-4">
                <span className="font-mono text-[12px] text-disc tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span>{w}</span>
              </li>
            ))}
          </ol>
        </Block>
        <Reveal className="border-t border-line py-[clamp(32px,4vw,56px)]">
          <p className="kicker mb-6">{num()} · Architecture</p>
          <ArchitectureDiagram nodes={p.architecture} />
        </Reveal>
        <Block n={num()} title="Results">
          <ul className="grid gap-6 sm:grid-cols-3">
            {p.results.map((r) => (
              <li key={r.label}>
                <p className="font-display text-[34px] leading-none font-bold tracking-[-0.04em]">{isTbd(r.value) ? <Tbd>{r.value}</Tbd> : r.value}</p>
                <p className="mt-2 text-[14px] text-mute">{r.label}</p>
              </li>
            ))}
          </ul>
        </Block>
        {p.lessons && (
          <Block n={num()} title="Lessons learned">
            <List items={p.lessons} />
          </Block>
        )}
      </div>

      <nav aria-label="Next case study" className={`${wrap} mt-[clamp(32px,5vw,64px)]`}>
        <Link href={`/projects/${next.slug}`} className="card group flex items-center justify-between gap-6 p-[clamp(22px,3vw,40px)] hover:border-ink/25">
          <span>
            <span className="kicker">Next case study</span>
            <span className="mt-2 block font-display text-[clamp(24px,3vw,40px)] leading-none font-bold tracking-[-0.035em]">{next.title}</span>
          </span>
          <span aria-hidden className="text-[28px] transition-transform duration-200 group-hover:translate-x-1.5">
            →
          </span>
        </Link>
      </nav>
      <PageFoot />
    </article>
  );
}
