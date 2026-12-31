import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import { render } from 'astro:content';
// @ts-expect-error The package ships no type declarations.
import subsetFont from 'subset-font';
import { SITE_CONFIG } from '../../config/site.config';
import { getReadablePosts } from '../../lib/posts';

const source = createRequire(import.meta.url).resolve(
  '@expo-google-fonts/zcool-xiaowei/400Regular/ZCOOLXiaoWei_400Regular.ttf'
);
const ASCII = String.fromCharCode(...Array.from({ length: 95 }, (_, i) => i + 32));
// Collect headings from page templates, so edited pages keep the title typeface.
const pages = import.meta.glob<string>('../**/*.astro', { query: '?raw', import: 'default', eager: true });
const pageHeadings = Object.values(pages).flatMap((page) => page.match(/<h([1-3])\b[^]*?<\/h\1>/g) ?? []);
// The gallery passes these two headings as variables.
const GALLERY_HEADINGS = '篇头曲线篇尾印章';

export const GET: APIRoute = async () => {
  const posts = await getReadablePosts();
  const headings = await Promise.all(posts.map(async (post) => (await render(post)).headings));
  const text = [
    ASCII,
    SITE_CONFIG.title,
    GALLERY_HEADINGS,
    ...pageHeadings,
    ...posts.flatMap((post) => [post.data.title, ...post.data.tags]),
    ...headings.flat().map((heading) => heading.text),
  ].join('');
  const font = await subsetFont(await readFile(source), text, { targetFormat: 'woff2' });
  return new Response(new Uint8Array(font), { headers: { 'Content-Type': 'font/woff2' } });
};
