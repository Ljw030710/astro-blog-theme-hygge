import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('new posts use local wall time with an explicit offset', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hygge-new-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const blog = path.join(dir, 'src/content/blog');
  fs.mkdirSync(blog, { recursive: true });
  const before = Date.now();
  execFileSync(process.execPath, [path.join(root, 'scripts/new-post.mjs'), 'Test'], {
    cwd: dir, env: { ...process.env, TZ: 'Asia/Kathmandu' },
  });
  const post = fs.readFileSync(path.join(blog, 'test.md'), 'utf8');
  const [_, date] = post.match(/^pubDate: (\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+05:45)$/m) ?? [];
  assert.ok(date && Date.parse(date) >= before - 1000 && Date.parse(date) <= Date.now());
  assert.ok(post.includes(`# updatedDate: ${date}`));
});

test('production build under /blog/ indexes published articles and generates matching artwork', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hygge-site-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const output = file => path.join(dir, 'dist', file);
  const read = file => fs.readFileSync(output(file), 'utf8');
  for (const entry of ['package.json', 'tsconfig.json', 'astro.config.ts', 'src']) {
    fs.cpSync(path.join(root, entry), path.join(dir, entry), {
      recursive: true, filter: file => file !== path.join(root, 'src/content'),
    });
  }
  // Share dependencies, but give Astro/Vite isolated caches and fixture content.
  fs.mkdirSync(path.join(dir, 'node_modules'));
  for (const dep of fs.readdirSync(path.join(root, 'node_modules'))) {
    if (!dep.startsWith('.')) {
      fs.symlinkSync(path.join(root, 'node_modules', dep), path.join(dir, 'node_modules', dep), 'junction');
    }
  }
  const config = path.join(dir, 'src/config/site.config.ts');
  fs.appendFileSync(config, `
    SITE_CONFIG.base = '/blog/';
    SITE_CONFIG.siteUrl = 'https://example.org';
    SITE_CONFIG.timezone = 'Asia/Shanghai';
    Object.assign(SITE_CONFIG.features, { search: true, motifs: true });
  `);
  const blog = path.join(dir, 'src/content/blog');
  fs.mkdirSync(blog, { recursive: true });
  const article = (file, metadata, body) => fs.writeFileSync(path.join(blog, file),
    `---\ntitle: ${file}\npubDate: 2026-01-01T00:30:00+08:00\ntags: [sample]\n${metadata}\n---\n\n${body}\n`);
  article('hidden-probe.md', 'draft: true', 'excluded-body');
  article('guide.md', '', '阅读'.repeat(160) + '末尾关键词 [目录](/archives)\n\n<!-- hidden comment -->\n\n$\\frac{a}{b}+\\infty$');
  article('waves.mdx', `motif:
  seed: fourier-01
  prelude: wave-packet
  coda: fermat-spiral`, `import Callout from '../../components/mdx/Callout.astro';

export const version = 1;

<Callout type="warn" title="组件标题">${'在长文后半部分'.repeat(42)}黄金角</Callout>

~~~bash
npm run test -- --flag=阻尼谐振波
import sample from "demo"
~~~`);
  execFileSync(process.execPath, [path.join(root, 'node_modules/astro/astro.js'), 'build'], {
    cwd: dir, env: { ...process.env, TZ: 'UTC', ASTRO_TELEMETRY_DISABLED: '1' }, timeout: 60_000,
  });

  const index = JSON.parse(read('search-index.json'));
  const bodies = new Map(index.map(item => [item.url, item.body]));
  assert.equal(index.length, 2);
  assert.ok(index.every(item => item.date === '2026-01-01'));
  for (const file of ['index.html', 'posts/guide/index.html', 'tags/sample/index.html']) {
    assert.match(read(file), /2026\/01\/01/, file);
  }
  assert.match(read('archives/index.html'), />2026<\/h2>/);
  assert.match(read('archives/index.html'), />01-01<\/span>/);
  assert.doesNotMatch(read('archives/index.html'), />2025<\/h2>/);
  assert.match(bodies.get('/blog/posts/guide/'), /末尾关键词/);
  assert.match(bodies.get('/blog/posts/waves/'), /黄金角.*--flag=阻尼谐振波/);
  assert.doesNotMatch(read('search-index.json'), /Callout|excluded-body/);
  assert.match(read('posts/guide/index.html'), /href="\/blog\/archives"/);
  assert.match(read('rss.xml'), /https:\/\/example\.org\/blog\/posts\/waves\//);
  for (const file of ['index.html', 'archives/index.html', 'tags/sample/index.html', 'rss.xml', 'sitemap-0.xml']) {
    assert.doesNotMatch(read(file), /hidden-probe/, file);
  }
  assert.ok(!fs.existsSync(output('posts/hidden-probe/index.html')));
  assert.ok(!fs.existsSync(output('og/posts/hidden-probe.png')));
  const page = read('posts/waves/index.html');
  // Include code and formula operands but exclude MDX syntax, comments and TeX commands.
  assert.match(read('posts/guide/index.html'), />329 字<\/span>/);
  assert.match(page, />310 字<\/span>/);
  assert.ok(page.includes('property="og:image" content="https://example.org/blog/og/posts/waves.png"'));
  const card = fs.readFileSync(output('og/posts/waves.png'));
  assert.equal(card.toString('ascii', 1, 4), 'PNG');
  assert.deepEqual([card.readUInt32BE(16), card.readUInt32BE(20)], [1200, 630]);
  const preload = page.match(/<link rel="preload" href="(\/blog\/fonts\/title\.woff2\?v=[0-9a-f]{8})" as="font"/);
  assert.ok(preload);
  assert.ok(page.includes(`@font-face{font-family:"Hygge Title";src:url("${preload[1]}")`));
  assert.ok(read('index.html').includes(`href="${preload[1]}"`));
  assert.equal(fs.readFileSync(output('fonts/title.woff2')).toString('ascii', 0, 4), 'wOF2');
  const gallery = read('motifs/index.html');
  assert.ok(gallery.includes('id="copy-motif-config"'));
  for (const code of ['P-03', 'C-05']) {
    const svg = html => html.split(`data-motif-code="${code}"`)[1]?.match(/<svg\b.*?<\/svg>/s)?.[0];
    assert.ok(svg(page), code);
    assert.equal(svg(gallery), svg(page), code);
  }
});
