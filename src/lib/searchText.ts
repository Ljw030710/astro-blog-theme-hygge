// Walk Markdown before syntax highlighting and KaTeX duplicate text in rendered HTML.
// Only textual nodes are searchable. In particular, skip MDX imports and expressions.
interface SearchNode {
  type: string;
  name?: string | null;
  value?: string;
  alt?: string | null;
  children?: SearchNode[];
}

const blocks = new Set([
  'paragraph', 'heading', 'code', 'math', 'break', 'tableCell', 'mdxJsxFlowElement',
]);

function readableText(node: SearchNode): string {
  switch (node.type) {
    case 'text':
    case 'inlineCode':
    case 'inlineMath':
    case 'code':
    case 'math':
      return node.value ?? '';
    case 'image':
    case 'imageReference':
      return node.alt ?? '';
    case 'html':
      return (node.value ?? '')
        .replace(/<!--[^]*?-->|<(script|style)\b[^>]*>[^]*?<\/\1\s*>/gi, '')
        .replace(/<[^>]+>/g, '');
  }
  if (node.name === 'script' || node.name === 'style') return '';
  return (node.children ?? [])
    .map((child) => readableText(child) + (blocks.has(child.type) ? ' ' : ''))
    .join('');
}

export function remarkSearchText() {
  return (tree: SearchNode, file: { data: { astro?: { frontmatter?: Record<string, unknown> } } }) => {
    const metadata = file.data.astro?.frontmatter;
    if (metadata && !metadata.draft) {
      metadata.hyggeSearchText = readableText(tree).replace(/\s+/g, ' ').trim();
    }
  };
}

export interface SearchEntry {
  title: string;
  description: string;
  tags: string[];
  date: string;
  url: string;
  body: string;
}

/** Each word must match, possibly in a different field. A leading # restricts it to tags. */
export function searchEntries(entries: SearchEntry[], query: string) {
  const terms = [...new Set(query.toLowerCase().split(/\s+/))].filter(t => t && t !== '#');
  const matches = [];
  for (const entry of entries) {
    const title = entry.title.toLowerCase();
    const tags = entry.tags.map(tag => tag.toLowerCase());
    const description = entry.description.toLowerCase();
    const body = terms.length ? entry.body.toLowerCase() : '';
    let score = 0;
    let start = -1;
    let length = 0;
    for (const term of terms) {
      const tagOnly = term.startsWith('#');
      const word = tagOnly ? term.slice(1) : term;
      const at = tagOnly ? -1 : body.indexOf(word);
      const weight = !tagOnly && title.includes(word) ? 8
        : tags.some(tag => tag.includes(word)) ? 4
        : !tagOnly && description.includes(word) ? 2
        : at >= 0 ? 1 : 0;
      if (!weight) {
        score = 0;
        break;
      }
      score += weight;
      // Prefer context for a term that would otherwise be missing from the card.
      if (at >= 0 && (start < 0 || weight === 1)) {
        start = at;
        length = word.length;
      }
    }
    if (terms.length && !score) continue;
    let snippet = entry.description || entry.body.slice(0, 120);
    if (start >= 0) {
      const from = Math.max(0, start - 24);
      const to = start + length + 72;
      snippet = (from ? '…' : '') + entry.body.slice(from, to) + (to < entry.body.length ? '…' : '');
    }
    matches.push({ entry, score, snippet });
  }
  // The published index already has newest-first order, including times within a day.
  matches.sort((a, b) => b.score - a.score);
  return { terms, matches };
}
