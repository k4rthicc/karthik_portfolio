import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {marked} from 'marked';

/**
 * A file-based blog CMS: every Markdown file in content/writing is a post.
 * Front matter: title, category (Teardown | Analysis | Review | Essay), summary, date, readTime, draft.
 */
export type PostMeta = {
  slug: string;
  title: string;
  category: 'Teardown' | 'Analysis' | 'Review' | 'Essay';
  summary: string;
  date: string;
  readTime: string;
  draft: boolean;
};

const DIR = path.join(process.cwd(), 'content', 'writing');

function read(file: string) {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const {data, content} = matter(raw);
  const meta: PostMeta = {
    slug: file.replace(/\.md$/, ''),
    title: String(data.title),
    category: data.category,
    summary: String(data.summary ?? ''),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
    readTime: String(data.readTime ?? ''),
    draft: Boolean(data.draft),
  };
  return {meta, content};
}

export function getPosts(): PostMeta[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => read(f).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(DIR, file))) return null;
  const {meta, content} = read(file);
  return {meta, html: await marked.parse(content)};
}

export const thinkingCategories = ['Teardown', 'Analysis', 'Review'] as const;
