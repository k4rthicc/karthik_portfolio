import Link from 'next/link';
import {Badge} from '@/components/ui/badge';
import type {PostMeta} from '@/lib/posts';
import {Reveal} from './Reveal';

export function PostCards({posts, variant = 'card'}: {posts: PostMeta[]; variant?: 'card' | 'row'}) {
  if (variant === 'row') {
    return (
      <ul className="border-t border-line">
        {posts.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Reveal delay={i * 0.04}>
              <Link href={`/writing/${p.slug}`} className="group grid gap-2 py-6 md:grid-cols-[140px_minmax(0,1fr)_auto] md:items-baseline md:gap-8">
                <span className="kicker !text-[10px]">{p.category}</span>
                <span>
                  <span className="font-display text-[clamp(20px,2vw,26px)] font-bold tracking-[-0.025em] transition-colors duration-200 group-hover:text-disc">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[14.5px] text-mute">{p.summary}</span>
                </span>
                <span className="flex items-center gap-2 font-mono text-[11px] text-mute">
                  {p.draft && <Badge>Draft</Badge>}
                  {p.readTime}
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {posts.map((p, i) => (
        <li key={p.slug}>
          <Reveal delay={i * 0.05} className="h-full">
            <Link
              href={`/writing/${p.slug}`}
              className="card group flex h-full flex-col gap-4 p-[clamp(22px,2.4vw,32px)] transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.2,0.7,0.1,1)] hover:-translate-y-1 hover:border-ink/25"
            >
              <div className="flex items-center justify-between gap-3">
                <Badge tone="accent">{p.category}</Badge>
                {p.draft && <Badge>Draft</Badge>}
              </div>
              <h3 className="font-display text-[clamp(24px,2.4vw,32px)] leading-[1.02] font-bold tracking-[-0.03em]">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-mute">{p.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[13px] font-medium">
                Read · {p.readTime}
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
