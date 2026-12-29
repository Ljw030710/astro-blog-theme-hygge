#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const rawTitle = process.argv.slice(2).join(' ').trim();
if (!rawTitle) {
  console.error('用法: npm run new "你的新文章标题"');
  process.exit(1);
}

const slug = rawTitle
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, '-')
  .replace(/^-+|-+$/g, '') || `post-${Date.now()}`;

const now = new Date().toISOString();
const target = path.resolve('src/content/blog', `${slug}.md`);

if (fs.existsSync(target)) {
  console.error(`文件已存在: ${target}`);
  process.exit(1);
}

const template = `---
title: ${JSON.stringify(rawTitle)}
description: ""
pubDate: ${now}
# updatedDate: ${now}
tags: ["随笔"]
---

在这里开始正文写作（支持标准 Markdown、KaTeX 公式 $\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}$ 以及代码块）...
`;

fs.writeFileSync(target, template, 'utf8');
console.log(`已创建新文章: ${target}`);
