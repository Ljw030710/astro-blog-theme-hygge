import { createRequire } from 'node:module';
import type { APIRoute } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { createCanvas, GlobalFonts, Path2D, type SKRSContext2D } from '@napi-rs/canvas';
import { SITE_CONFIG as site } from '../../config/site.config';
import { getPublishedPosts, postSeed, showPostMotif } from '../../lib/posts';
import { formatSlashDate } from '../../lib/readingStats';
import { generatePrelude, type MotifRenderResult } from '../../lib/motifs';

// Bundle the typeface with the build tools so Linux runners can draw Chinese titles offline.
const font = createRequire(import.meta.url).resolve(
  '@expo-google-fonts/zcool-xiaowei/400Regular/ZCOOLXiaoWei_400Regular.ttf'
);
if (!GlobalFonts.registerFromPath(font, 'HyggeSerif')) throw new Error('无法加载分享图字体');

export async function getStaticPaths() {
  const posts = await getPublishedPosts();
  return [
    { params: { slug: 'site' }, props: {} },
    ...posts.map(post => ({ params: { slug: 'posts/' + post.id }, props: { post } })),
  ];
}

const colors = site.defaultTheme === 'obsidian'
  ? { paper: '#0c0e11', ink: '#e8e5df', muted: '#98958e', accent: '#e05a47', line: '#323744' }
  : { paper: '#faf8f4', ink: '#1d1e20', muted: '#615f5a', accent: '#c4452d', line: '#ccc6ba' };

function drawMotif(ctx: SKRSContext2D, motif: MotifRenderResult) {
  ctx.save();
  ctx.translate(49, 288);
  ctx.scale(1.62, 1.62);
  ctx.strokeStyle = colors.line;
  for (const line of motif.axisLines) {
    ctx.beginPath();
    ctx.moveTo(line.x1, line.y1);
    ctx.lineTo(line.x2, line.y2);
    ctx.stroke();
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const curve of motif.curves) {
    ctx.strokeStyle = curve.tier === 'primary' ? colors.ink : colors.muted;
    ctx.globalAlpha = curve.opacity ?? (curve.tier === 'tertiary' ? 0.4 : 0.92);
    ctx.lineWidth = curve.strokeWidth ?? 1;
    ctx.setLineDash(curve.dasharray?.split(/[ ,]+/).map(Number) ?? []);
    ctx.stroke(new Path2D(curve.d));
  }
  for (const node of motif.nodes) {
    ctx.beginPath();
    ctx.globalAlpha = node.opacity ?? 1;
    ctx.fillStyle = node.accent ? colors.accent : colors.muted;
    ctx.arc(node.cx, node.cy, node.r, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.restore();
}

// ZCOOL XiaoWei omits the middle dot used by the default kicker.
function label(text: string) {
  return text.replaceAll('·', '/').replaceAll('…', '...');
}

function drawTitle(ctx: SKRSContext2D, title: string, y: number) {
  const chars = Array.from(label(title).trim().replace(/\s+/g, ' '));
  // Two lines at most. Keep Latin words together when possible.
  for (const size of [70, 62, 54, 46]) {
    ctx.font = `${size}px HyggeSerif`;
    const lines: string[] = [];
    let line = '';
    for (const char of chars) {
      if (ctx.measureText(line + char).width > 1050) {
        const cut = line.lastIndexOf(' ');
        const at = /[A-Za-z0-9]/.test(char) && cut > line.length * .55 ? cut : line.length;
        lines.push(line.slice(0, at));
        if (lines.length === 2) break;
        line = line.slice(at).trimStart();
      }
      line += char;
    }
    if (lines.length === 2) {
      if (size > 46) continue;
      lines[1] = Array.from(lines[1]).slice(0, -2).join('') + '...';
    } else {
      lines.push(line);
    }
    ctx.fillStyle = colors.ink;
    lines.forEach((text, i) => ctx.fillText(text.trim(), 73, y + (i - (lines.length - 1) / 2) * size * 1.22, 1050));
    break;
  }
}

export const GET: APIRoute<{ post?: CollectionEntry<'blog'> }> = async ({ props: { post } }) => {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext('2d');
  const motif = post
    ? showPostMotif(post) && generatePrelude(postSeed(post), post.data.motif?.prelude)
    : site.features.motifs && generatePrelude('iolzyy-index-overture', 'chebyshev-fan');

  ctx.fillStyle = colors.paper;
  ctx.fillRect(0, 0, 1200, 630);
  ctx.fillStyle = colors.accent;
  ctx.fillRect(74, 70, 33, 4);
  ctx.font = '34px HyggeSerif';
  ctx.fillText(label(site.title), 126, 83, 650);
  ctx.font = '24px HyggeSerif';
  ctx.fillStyle = colors.muted;
  ctx.textAlign = 'right';
  ctx.fillText(post ? formatSlashDate(post.data.pubDate) : label(site.kicker), 1126, 82, 310);
  ctx.textAlign = 'left';
  drawTitle(ctx, post?.data.title || site.subtitle || site.title, motif ? 221 : 306);
  if (motif) drawMotif(ctx, motif);
  ctx.fillStyle = colors.line;
  ctx.fillRect(74, 504, 1052, 2);
  ctx.fillStyle = colors.muted;
  ctx.font = '26px HyggeSerif';
  ctx.fillText(motif ? motif.nameEn : label(site.kicker), 74, 564, 670);
  ctx.textAlign = 'right';
  ctx.fillStyle = colors.accent;
  ctx.fillText(motif ? `${motif.intervalRatio}   /   ${motif.hexBadge}` : label(site.title), 1126, 564, 320);
  return new Response(new Uint8Array(await canvas.encode('png')), {
    headers: { 'Content-Type': 'image/png' },
  });
};
