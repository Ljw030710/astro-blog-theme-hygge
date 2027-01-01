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

function localTimestamp(date) {
  const pad = value => String(value).padStart(2, '0');
  const offset = -date.getTimezoneOffset();
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map(pad).join(':');
  const zone = `${offset < 0 ? '-' : '+'}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
  return `${day}T${time}${zone}`;
}

const now = localTimestamp(new Date());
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
