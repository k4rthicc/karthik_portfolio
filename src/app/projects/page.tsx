import type {Metadata} from 'next';
import {PageFoot} from '@/components/PageFoot';
import {ProjectGrid} from '@/components/projects/ProjectGrid';
import {SectionHead, wrap} from '@/components/SectionHead';
import {sections} from '@/content/site';

export const metadata: Metadata = {title: 'Case studies', description: sections.work.intro, alternates: {canonical: '/projects'}};

export default function ProjectsPage() {
  return (
    <>
      <section className={`${wrap} pt-[clamp(40px,7vw,96px)]`}>
        <SectionHead index="—" kicker="Work" level="h1" title="Case studies" intro={sections.work.intro} />
        <ProjectGrid />
      </section>
      <PageFoot />
    </>
  );
}
