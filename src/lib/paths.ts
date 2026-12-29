import { SITE_CONFIG } from '../config/site.config';

export const base = '/' + SITE_CONFIG.base.trim().replace(/^\/+|\/+$/g, '');

/** Configured site links use the same root-relative paths at / and /repository/. */
export function sitePath(path: string) {
  if (base === '/' || !path.startsWith('/') || path.startsWith('//')) return path;
  return base + path;
}

interface LinkNode {
  type: string;
  url?: string;
  children?: LinkNode[];
}

// Adjust Markdown links and public images, leaving anchors and absolute URLs alone.
export function remarkSitePaths() {
  return function transform(node: LinkNode) {
    if (base === '/') return;
    if (node.url && ['link', 'image', 'definition'].includes(node.type)) {
      node.url = sitePath(node.url);
    }
    node.children?.forEach(transform);
  };
}
