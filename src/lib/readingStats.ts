export interface ReadingStats {
  words: number;
  wordsLabel: string;
  minutes: number;
}

/**
 * Counts CJK characters + Latin/numeric words cleanly after stripping Markdown syntax.
 */
export function getReadingStats(markdown = ''): ReadingStats {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```\w*\n?/g, ' '))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`~_-]+/g, ' ');

  const cjkMatches = cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;

  const nonCjk = cleaned.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ');
  const wordMatches = nonCjk.match(/[A-Za-z0-9_]+(?:['-][A-Za-z0-9_]+)*/g);
  const latinCount = wordMatches ? wordMatches.length : 0;

  const total = Math.max(1, cjkCount + latinCount);
  const wordsLabel = total >= 1000 ? `${(total / 1000).toFixed(1)}k 字` : `${total} 字`;
  const minutes = Math.max(1, Math.round(cjkCount / 320 + latinCount / 200));

  return { words: total, wordsLabel, minutes };
}

export function formatSlashDate(d: Date): string {
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
}
