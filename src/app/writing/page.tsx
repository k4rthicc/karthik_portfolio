import type {Metadata} from 'next';
import {PageFoot} from '@/components/PageFoot';
import {PostCards} from '@/components/PostCards';
import {SectionHead, wrap} from '@/components/SectionHead';
import {sections} from '@/content/site';
import {getPosts, thinkingCategories} from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Product teardowns, analyses and essays on AI, identity security and product management.',
  alternates: {canonical: '/writing'},
};

export default function WritingPage() {
  const posts = getPosts();
  const thinking = posts.filter((p) => (thinkingCategories as readonly string[]).includes(p.category));
  const essays = posts.filter((p) => p.category === 'Essay');
  return (
    <>
      <section className={`${wrap} pt-[clamp(40px,7vw,96px)]`}>
        <SectionHead index="—" kicker="Writing" level="h1" title="Writing" intro="Teardowns, analyses and essays on AI, identity and product." />
      </section>
      <section id="thinking" aria-labelledby="t-title" className={`${wrap} scroll-mt-24`}>
        <h2 id="t-title" className="kicker mb-6">
          {sections.thinking.title}
        </h2>
        <PostCards posts={thinking} />
      </section>
      <section id="essays" aria-labelledby="e-title" className={`${wrap} mt-[clamp(56px,8vw,112px)] scroll-mt-24`}>
        <h2 id="e-title" className="kicker mb-6">
          Essays
        </h2>
        <PostCards posts={essays} variant="row" />
      </section>
      <PageFoot />
    </>
  );
}
