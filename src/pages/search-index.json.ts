import type { APIRoute } from 'astro';
import { render } from 'astro:content';
import { SITE_CONFIG } from '../config/site.config';
import { sitePath } from '../lib/paths';
import { getPublishedPosts } from '../lib/posts';
import { formatSlashDate } from '../lib/readingStats';
import type { SearchEntry } from '../lib/searchText';

export const GET: APIRoute = async () => {
  if (!SITE_CONFIG.features.search) return Response.json([]);
  const posts = await getPublishedPosts();
  const index: SearchEntry[] = [];
  for (const post of posts) {
    const { remarkPluginFrontmatter } = await render(post);
    // Older .astro caches may contain Markdown compiled before the plugin was enabled.
    const body = remarkPluginFrontmatter.hyggeSearchText ?? post.body ?? '';
    index.push({
      title: post.data.title,
      description: post.data.description ?? '',
      tags: post.data.tags,
      date: formatSlashDate(post.data.pubDate).replaceAll('/', '-'),
      url: sitePath(`/posts/${post.id}/`),
      body,
    });
  }
  return Response.json(index);
};
