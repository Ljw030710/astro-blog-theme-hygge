import { SITE_CONFIG } from '../config/site.config';

export interface ReadingStats {
  words: number;
  wordsLabel: string;
  minutes: number;
}

/**
 * Counts CJK characters + Latin/numeric words cleanly after stripping Markdown syntax.
 */
export function getReadingStats(markdown = ''): ReadingStats {
  // Keep examples (including imports, tags and TeX) separate from document markup.
  const code: string[] = [];
  const prose = markdown
    .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n([\s\S]*?)^ {0,3}\1[ \t]*\r?$/gm, (_, _fence, body) => {
      code.push(body);
      return ' ';
    })
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/^[ \t]*(?:import|export)\s+.*$/gm, ' ')
    .replace(/(`+)(.+?)\1/g, (_, _ticks, body) => {
      code.push(body);
      return ' ';
    })
    .replace(/<\/?[A-Za-z][\w.:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\/?>/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`~_-]+/g, ' ');
  const cleaned = [prose, ...code].join(' ');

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

const postDate = new Intl.DateTimeFormat('en-US', {
  timeZone: SITE_CONFIG.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
});

export function formatIsoDate(d: Date): string {
  const { year, month, day } = Object.fromEntries(postDate.formatToParts(d).map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

export function formatSlashDate(d: Date): string {
  return formatIsoDate(d).replaceAll('-', '/');
}

export function getPostYear(d: Date): number {
  return Number(formatIsoDate(d).slice(0, 4));
}

export function formatMonthDay(d: Date): string {
  return formatIsoDate(d).slice(5);
}
