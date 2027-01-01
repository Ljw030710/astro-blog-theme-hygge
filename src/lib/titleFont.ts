import { createHash } from 'node:crypto';
import { render } from 'astro:content';
import { SITE_CONFIG } from '../config/site.config';
import { getReadablePosts } from './posts';

const ASCII = String.fromCharCode(...Array.from({ length: 95 }, (_, i) => i + 32));
// The gallery passes these two headings as variables.
const GALLERY_HEADINGS = '篇头曲线篇尾印章';
const pages = import.meta.glob<string>('../pages/**/*.astro', { query: '?raw', import: 'default', eager: true });
const pageHeadings = Object.values(pages).flatMap((page) => page.match(/<h([1-3])\b[^]*?<\/h\1>/g) ?? []);

async function collectTitleFont() {
  const posts = await getReadablePosts();
  const headings = await Promise.all(posts.map(async (post) => (await render(post)).headings));
  const characters = [
    ASCII,
    SITE_CONFIG.title,
    GALLERY_HEADINGS,
    ...pageHeadings,
    ...posts.flatMap((post) => [post.data.title, ...post.data.tags]),
    ...headings.flat().map((heading) => heading.text),
  ].join('');
  // Reordering posts without changing the glyph set should not invalidate the font.
  const text = [...new Set(characters)].sort().join('');
  const hash = createHash('sha256').update(text).digest('hex').slice(0, 8);
  return { text, hash };
}

let cached: ReturnType<typeof collectTitleFont> | undefined;

export function getTitleFontSpec() {
  if (!import.meta.env.PROD) return collectTitleFont();
  return cached ??= collectTitleFont();
}
