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
