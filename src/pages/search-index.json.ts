import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const index = posts.map((p) => ({
    title: p.data.title,
    description: p.data.description ?? '',
    tags: p.data.tags,
    date: p.data.pubDate.toISOString().slice(0, 10),
    url: `/posts/${p.id}`,
    excerpt: (p.body ?? '').replace(/[#*`>\[\]()!_-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180),
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
