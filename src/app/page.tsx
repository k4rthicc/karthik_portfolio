import ContactSection from '@/components/contact/ContactSection';
import {Hero} from '@/components/hero/Hero';
import {PostCards} from '@/components/PostCards';
import {ProjectGrid} from '@/components/projects/ProjectGrid';
import {SectionHead, wrap} from '@/components/SectionHead';
import {Branding} from '@/components/sections/Branding';
import {Journey} from '@/components/sections/Journey';
import {Kpis} from '@/components/sections/Kpis';
import {Skills} from '@/components/sections/Skills';
import {Story} from '@/components/sections/Story';
import {ButtonLink} from '@/components/ui/button';
import {sections} from '@/content/site';
import {getPosts, thinkingCategories} from '@/lib/posts';

export default function Home() {
  const posts = getPosts();
  const thinking = posts.filter((p) => (thinkingCategories as readonly string[]).includes(p.category));
  const essays = posts.filter((p) => p.category === 'Essay');

  return (
    <>
      <Hero />
      <Kpis />
      <Story />

      <section id="work" aria-labelledby="work-title" className={`${wrap} py-[clamp(72px,12vw,160px)]`}>
        <SectionHead index="03" kicker={sections.work.kicker} title={<span id="work-title">{sections.work.title}</span>} intro={sections.work.intro} />
        <ProjectGrid />
      </section>

      <Journey />

      <section id="thinking" aria-labelledby="thinking-title" className={`${wrap} py-[clamp(72px,12vw,160px)]`}>
        <SectionHead index="05" kicker={sections.thinking.kicker} title={<span id="thinking-title">{sections.thinking.title}</span>} intro={sections.thinking.intro} />
        <PostCards posts={thinking} />
      </section>

      <Skills />
      <Branding />

      <section id="writing" aria-labelledby="writing-title" className={`${wrap} py-[clamp(72px,12vw,160px)]`}>
        <SectionHead index="07" kicker={sections.writing.kicker} title={<span id="writing-title">{sections.writing.title}</span>} intro={sections.writing.intro} />
        <PostCards posts={essays} variant="row" />
        <div className="mt-8">
          <ButtonLink href="/writing" variant="ghost">
            All writing →
          </ButtonLink>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
