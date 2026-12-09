import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {PageFoot} from '@/components/PageFoot';
import {Badge} from '@/components/ui/badge';
import {getPost, getPosts} from '@/lib/posts';

type Params = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return getPosts().map((p) => ({slug: p.slug}));
}

export async function generateMetadata({params}: Params): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.summary,
    alternates: {canonical: `/writing/${post.meta.slug}`},
    openGraph: {type: 'article', title: post.meta.title, description: post.meta.summary},
    robots: post.meta.draft ? {index: false} : undefined,
  };
}

export default async function PostPage({params}: Params) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const {meta, html} = post;
  return (
    <>
      <article className="mx-auto w-full max-w-[760px] px-[clamp(16px,3vw,40px)] pt-[clamp(40px,7vw,96px)]">
        <Link href="/writing" className="kicker hover:text-ink">
          ← Writing
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Badge tone="accent">{meta.category}</Badge>
          {meta.draft && <Badge>Draft</Badge>}
          <span className="font-mono text-[11px] text-mute">
            {new Date(meta.date).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})} · {meta.readTime}
          </span>
        </div>
        <h1 className="mt-5 font-display text-[clamp(36px,5.4vw,68px)] leading-[0.98] font-bold tracking-[-0.04em]">{meta.title}</h1>
        <p className="mt-5 text-[19px] leading-snug text-mute">{meta.summary}</p>
        <div className="prose-post mt-12 border-t border-line pt-10" dangerouslySetInnerHTML={{__html: html}} />
      </article>
      <PageFoot />
    </>
  );
}
