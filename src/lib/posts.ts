import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_CONFIG } from '../config/site.config';

type Post = CollectionEntry<'blog'>;

function newestFirst(a: Post, b: Post) {
  return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

/** Public output, including feeds, cards and search, never contains drafts. */
export async function getPublishedPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort(newestFirst);
}

/** Only the local dev server's reading views can opt into drafts. */
export async function getReadablePosts() {
  if (import.meta.env.DEV) return (await getCollection('blog')).sort(newestFirst);
  return getPublishedPosts();
}

export function showPostMotif(post: Post) {
  return SITE_CONFIG.features.motifs && post.data.motif?.enabled !== false;
}

export function postSeed(post: Post) {
  return post.data.motif?.seed || post.id;
}
