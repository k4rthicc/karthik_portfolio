import type {MetadataRoute} from 'next';
import {projects} from '@/content/projects';
import {SITE_URL} from '@/content/site';
import {getPosts} from '@/lib/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {url: SITE_URL, lastModified: now, priority: 1},
    {url: `${SITE_URL}/projects`, lastModified: now, priority: 0.9},
    ...projects.map((p) => ({url: `${SITE_URL}/projects/${p.slug}`, lastModified: now, priority: 0.8})),
    {url: `${SITE_URL}/writing`, lastModified: now, priority: 0.7},
    ...getPosts()
      .filter((p) => !p.draft)
      .map((p) => ({url: `${SITE_URL}/writing/${p.slug}`, lastModified: new Date(p.date), priority: 0.6})),
  ];
}
