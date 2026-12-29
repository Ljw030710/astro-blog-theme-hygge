import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../lib/posts';
import { sitePath } from '../lib/paths';
import { SITE_CONFIG } from '../config/site.config';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    site: new URL(sitePath('/'), context.site ?? SITE_CONFIG.siteUrl),
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: sitePath(`/posts/${post.id}/`),
    })),
  });
}
