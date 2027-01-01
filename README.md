# Astro Blog Theme Hygge — 极简个人博客模板 & 静态博客主题

<p align="left">
  <a href="https://ljw030710.github.io/"><img src="https://img.shields.io/badge/Live_Demo-ljw030710.github.io-c4452d?style=flat-square" alt="Live Demo" /></a>
  <a href="https://astro.build"><img src="https://img.shields.io/badge/Astro-5.x-ff5d01?style=flat-square&logo=astro&logoColor=white" alt="Astro 5" /></a>
  <a href="./docs/BEGINNER_GUIDE.md"><img src="https://img.shields.io/badge/Beginner_Friendly-建站指南-2ea44f?style=flat-square" alt="建站与写作指南" /></a>
  <img src="https://img.shields.io/badge/KaTeX_Math-100%25_Local_Zero_CDN-1d1e20?style=flat-square" alt="Zero External CDN" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License" /></a>
</p>

**Astro Blog Theme Hygge** 是一套轻量、高颜值、高可扩展的 **开源个人博客模板 / Astro 5 静态博客主题**（Minimalist Personal Blog Theme & Static Blog Template for GitHub Pages / Vercel / Cloudflare Pages）。

博客有「宣纸」和「墨石」两套配色。每篇文章都有一组由数学函数生成的 SVG 篇头与尾饰。打开 **函数图鉴**，换个种子，选中喜欢的图案，就能把配置复制到 Markdown 或 MDX 文章里。

> **第一次搭建个人博客？没用过终端或代码模版？**
> 请直接点击阅读：**[《建站与写作指南：网页发布 / 本地预览》](./docs/BEGINNER_GUIDE.md)**！

---

## 在线真实博客实例（Live Blog Showcase）

下面是作者个人博客的线上示例，功能可能与模板当前版本不同。

- **博客首页真实示例**：**https://ljw030710.github.io/**
- **长文阅读排印示例（侧栏目录 / 代码高亮 / 图片点击放大灯箱）**：**https://ljw030710.github.io/posts/llama-factory-qwen2-vl/**
- **15 组确定性数学函数族实时交互图鉴**：**https://ljw030710.github.io/motifs/**

### 视觉界面预览（Screenshots）

![首页预览：每张文章卡片带有该文的篇头曲线](./docs/screenshots/preview-home.png)

| 宣纸书卷（Paper · 默认浅色主题） | 墨石暗夜（Obsidian · 深色主题） |
| :---: | :---: |
| ![宣纸浅色主题预览](./docs/screenshots/preview-paper.png) | ![墨石暗色主题预览](./docs/screenshots/preview-obsidian.png) |

### 复制一组图案到文章里

打开本地预览的 `/motifs/`（入口在「关于」页，想放进主导航可在 `site.config.ts` 的 `nav` 中添加），输入种子或点「随机种子」。在 8 款篇头曲线和 7 款篇尾印章中各选一款，点「复制文章配置」。例如选择 P-03 和 C-05 后，得到：

```yaml
motif:
  seed: "fourier-01"
  prelude: "wave-packet"
  coda: "fermat-spiral"
```

把整段放进文章开头的两行 `---` 之间，`motif:` 与 `title:` 左对齐。已有 `motif:` 时请替换原段。浏览器禁止写入剪贴板时，页面会展开并选中配置，按 `⌘C` 或 `Ctrl+C` 即可。

![函数图鉴和可复制的文章配置](./docs/screenshots/motif-picker.png)

同一款高斯包络波包，只修改种子：

| `fourier-01` | `fourier-02` |
| :---: | :---: |
| ![种子 01 的篇头](./docs/screenshots/wave-packet-01.png) | ![种子 02 的篇头](./docs/screenshots/wave-packet-02.png) |

---

## English Overview (For Global Developers)

**Astro Blog Theme Hygge** is an editorial minimalist **personal blog template** and **Astro 5 static blog theme** built for technical notes, academic writing, and personal essays:

- **Dual Editorial Palettes**: Warm archival *Xuan-Paper* light mode (`#faf8f4`) & deep *Obsidian* dark mode (`#0c0e11`) with zero-flash theme switching.
- **Deterministic Generative SVG Motifs**: Powered by a 31-bit Park-Miller Lehmer PRNG, every post automatically receives a unique, zero-JS inline `<svg>` mathematical prelude headpiece (8 families: Chebyshev Fan, Gaussian Wave Packet, Recamán Slurs, 3D Ruled Helicoid, Rankine Dipole Flow, etc.) and coda medallion (7 families: Torus Knot, Fermat Phyllotaxis Spiral, Polar Rose, etc.), plus a live `/motifs` picker that copies the exact seed and both family IDs as YAML.
- **100% Self-Hosted & Zero External CDN**: Native **KaTeX** math (`remark-math` + `rehype-katex` with locally bundled `.woff2` fonts), **MDX Islands**, **Shiki** dual-theme syntax highlighting with one-click copy, native image zoom **Lightbox**, on-demand full-text **Search** (`/` or `Ctrl/Cmd+K`, multiple keywords, `#tag` filters, arrow-key navigation), Roman-numeral TOC with ScrollSpy (sidebar on wide screens, collapsible with a floating section capsule on mobile), self-hosted subset title typeface, remembered font size, print styles, configurable time zone, **RSS**, **Sitemap**, and a **GitHub Pages workflow**.
- **Live Example Site**: **https://ljw030710.github.io/**

---

## 一、设计溯源与致敬（Inspirations & Credits）

本模版在重构个人博客的过程中，吸收并融合了 GitHub 多款高星极简博客主题与技术社区排印实验的核心优点：

1. **[satnaing/astro-paper](https://github.com/satnaing/astro-paper)**：借鉴了基于 Astro Content Collections 的纯静态 Markdown 内容组织架构、克制的编辑部式列表层级，以及温润耐读的纸质浅色视觉基调（「宣纸」主题灵感来源）。
2. **[cworld1/astro-theme-pure](https://github.com/cworld1/astro-theme-pure)**：借鉴了面向技术笔记与学术写作的无干扰正文阅读体验，包括 KaTeX 数学公式渲染管线、代码块一键复制交互以及阅读辅助控件。
3. **[adityatelange/hugo-PaperMod](https://github.com/adityatelange/hugo-PaperMod)**：借鉴了极简主义的信息密度控制、零运行时负担的归档/标签结构，以及支持键盘快捷键（`/` 或 `Cmd + K`）唤起的本地即时全文检索体验。
4. **Typst + CeTZ 确定性数学音乐排印美学**（灵感源自 [LINUX DO](https://linux.do/) 社区 `zhecai` 分享的 Typst 0.15 + CeTZ 0.5 函数族图鉴设计）：致敬了「墨石」暗夜排印、古典乐章音程比编号（`OP. 01 · QUINTA · 3:2`）、双栏斜体罗马数字目录（`i`–`viii`），并用 **纯 TypeScript** 在 Astro 构建期实现了 **8 组篇头函数族 + 7 组篇尾几何印章** 矢量 SVG 引擎——无需安装 Typst 编译器，所有插画直接编译为零客户端 JS 的纯净内联 `<svg>`。

---

## 二、核心功能一览

- **数学插画**：使用 31-bit Park-Miller PRNG 生成 SVG。默认按文章 ID 取种子，显式配置种子和图形族后，重命名文章也可保留图案。
- **首页**：每张文章卡片带有该文的篇头曲线缩略图，与文章页的图案一致。
- **长文阅读**：宽屏时目录在左侧栏，跟随滚动并高亮当前章节，手机上可在标题下方展开。超宽公式、表格、代码块独立横向滚动。窄屏支持右下角章节跳转，另有专注模式、代码复制和图片放大。调整后的字号会自动记住，文章也可以直接打印。
- **全文检索**：首次打开搜索时加载本站静态索引。按 `/`、`Cmd+K` 或 `Ctrl+K` 查找已发布文章的标题、摘要、标签、正文、代码和公式源文。多个关键词用空格隔开，输入 `#标签` 只搜标签，用 `↑` `↓` 选择，回车打开。不会执行或索引 MDX 组件逻辑。
- **分享与订阅**：构建时输出 RSS、Sitemap、站点分享图及每篇公开文章的 1200 × 630 PNG 分享图。图中复用文章标题与篇头曲线。中文字体随构建工具安装，无须额外配置在线字体服务。
- **中文排版**：标题使用站酷小薇，构建时只打包标题用到的字，无须手动维护。正文左对齐，支持的浏览器会自动留出中英文间距。
- **静态资源**：示例配图、KaTeX 字体与样式随页面一同构建。自选的外链资源仍需网络访问。
- **功能开关**：在 `src/config/site.config.ts` 的 `features` 中单独开关插画、目录、首字下沉、阅读控件、搜索、代码复制和图片放大。

---

## 三、快速上手指南（两条路线任选）

> 更详细的图文步骤与新手 FAQ 请查看：**[《零基础保姆级建站与写作指南》](./docs/BEGINNER_GUIDE.md)**。

### 路线 A：使用 GitHub Pages 网页发布

1. 点击本仓库右上角绿色 **`Use this template` → `Create a new repository`**，仓库名填 `<你的GitHub用户名>.github.io`，选 **Public** 创建。
2. 进入新仓库 **`Settings` → `Pages`**，将 **Build and deployment → Source** 改为 **`GitHub Actions`**。
3. 在 [站点配置](./src/config/site.config.ts) 修改站名、作者、`siteUrl` 和 `githubUrl`。若使用项目仓库，如 `blog`，保持 `siteUrl` 为域名，另设 `base: '/blog'`。详见下文。
4. 提交到自己的 `main` 后，在 Actions 查看发布是否成功。使用该工作流无需再运行手动部署脚本。

### 路线 B：本地电脑开发与写作（推荐开发者与长期写作者）

先安装 [Node.js](https://nodejs.org/) 和 Git。内置的 GitHub Pages 工作流使用 Node.js 22。

```bash
# 1. 下载模板用于本地试用。已有自己的仓库时，换成自己的仓库地址。
git clone https://github.com/Ljw030710/astro-blog-theme-hygge.git my-blog
cd my-blog

# 2. 安装依赖
npm ci

# 3. 启动本地热更新预览 (http://localhost:4321)
npm run dev

# 4. 另开一个终端，新建文章
npm run new "我的第一篇随笔"

# 5. 在本地运行回归测试，构建与预览正式页面（不会上传）
npm test
npm run build
npm run preview
```

除了 GitHub Pages，你也可以将仓库直接导入 **Vercel**、**Cloudflare Pages** 或 **Netlify**（Build Command 填 `npm run build`，Output Directory 填 `dist`）。

---

## 四、单文件配置与写作参数速查

### 1. 修改全局站点信息（`src/config/site.config.ts`）
以下是部分字段，保留文件中的导航、主题与功能开关。

```ts
export const SITE_CONFIG = {
  title: 'hygge',                                // 博客名称（左侧徽标自动取首字母生成 h′）
  kicker: 'ESSAYS · NOTES · ARCHIVE',            // 首页顶部小标
  subtitle: 'Notes, essays, and quiet explorations.',
  description: 'Notes, essays, and quiet explorations.',
  author: 'Your Name',
  timezone: 'Asia/Shanghai',                     // 文章日期与归档年份使用的时区
  siteUrl: 'https://your-username.github.io',    // 仅域名，发布前务必替换占位符
  base: '/',                                     // 项目站点示例：'/blog'
  githubUrl: 'https://github.com/your-username',
  defaultTheme: 'paper',                         // 默认主题：'paper'（宣纸）或 'obsidian'（墨石）
};
```

| 对外访问地址 | `siteUrl` | `base` |
| --- | --- | --- |
| `https://alice.github.io/` | `https://alice.github.io` | `/` |
| `https://alice.github.io/blog/` | `https://alice.github.io` | `/blog` |
| `https://example.org/` | `https://example.org` | `/` |

导航和 Markdown 站内链接仍写 `/motifs`、`/images/...` 等根路径，模板会添加前缀。自己写的 Astro 组件可用 `sitePath()`（见 `src/lib/paths.ts`）。修改后重启开发服务器。分享图的绝对地址、RSS 和 Sitemap 均使用上表配置。

`timezone` 填 [IANA 时区名](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)，如 `America/New_York`。只写日期的 `2026-12-25` 按 UTC 零点计算，在美洲时区会显示为前一天，请写成带时区的完整时间，如 `2026-12-25T10:00:00-05:00`。

### 2. 文章 Frontmatter 属性表（`src/content/blog/*.md`）

```yaml
---
title: "文章标题"
description: "显示在首页列表与分享卡片中的一句话摘要"
pubDate: 2026-12-23T10:00:00+08:00  # npm run new 会按电脑的本地时区填写
updatedDate: 2026-12-25      # 可选：修订旧文时填写，页面会低调标注“修订于 YYYY/MM/DD”
tags: ["随笔", "算法"]        # 可选：标签数组，自动生成 /tags/xxx 聚合页
draft: false                 # 可选：改为 true 后仅开发模式显示，生产构建排除
opus: 5                      # 可选：自定义乐章编号（如 OP. 05）
motif:                       # 可选：默认无需填写（自动按文件名确定性生成）
  enabled: true              # 设为 false 可在单篇文章关闭数学插画
  seed: "fourier-01"         # 可选：固定种子，避免文件改名后图形变化
  prelude: "chebyshev-fan"   # 钦定某一组篇头函数族 ID（可在 /motifs 页面挑选）
  coda: "torus-knot"         # 钦定某一组篇尾几何印章 ID
---
```

- **插入本地图片**：图片放入 `public/images/posts/`，正文写 `![图片说明](/images/posts/demo.png)`，自动支持点击放大灯箱。
- **数学公式**：行内 `$E = mc^2$`，独立公式块 `$$ ... $$`。
- **MDX 组件**：内置示例导入 Astro 组件。使用 React、Vue 或 Svelte 时，请先安装并配置[相应框架集成](https://docs.astro.build/en/guides/framework-components/)。
- **草稿**：`npm run dev` 在首页、归档、标签页和详情页标注草稿。搜索和 RSS 始终排除草稿。`npm run preview` 展示上次构建的产物，修改发布状态后需要重新构建。公开仓库的源文件仍然可见。

### 3. 发布方式与保护措施

推荐使用内置 GitHub Actions 工作流。只想本地体验时，运行 `npm run dev` 即可。

如需手动发布，`npm run deploy` **会写入远端**，仅供明确使用独立产物分支的维护者。必须通过环境变量 `DEPLOY_REPO` 指定 GitHub SSH 或无凭据 HTTPS 仓库地址。脚本仅更新 `gh-pages`，不用强推，拒绝默认分支为 `gh-pages`、无独立默认分支或已有未知来源产物的仓库。旧版 `deployRepo`、`deployBranch` 已移除。`node scripts/deploy.mjs --check` 只做本地预检，不访问远端。

---

## 五、目录结构与模块化扩展

```text
astro-blog-theme-hygge/
├── .github/workflows/deploy-pages.yml # 免密钥 GitHub Pages 官方自动部署工作流
├── docs/
│   ├── BEGINNER_GUIDE.md              # 零基础小白保姆级图文建站指南
│   └── screenshots/                   # 主题高清预览图
├── public/
│   ├── favicon.svg                    # 站点矢量图标
│   └── images/posts/                  # 文章本地配图目录
├── scripts/
│   ├── new-post.mjs                   # npm run new 新建文章脚手架
│   └── deploy.mjs                     # npm run deploy 静态分支推送脚本
└── src/
    ├── config/site.config.ts          # 全局唯一站点与功能开关配置
    ├── content/blog/                  # 存放所有 .md / .mdx 博客文章
    ├── lib/motifs/                    # 31-bit Park-Miller PRNG 与 15 组数学曲线注册表
    ├── styles/themes.css              # 宣纸 / 墨石主题 CSS 变量表
    ├── components/                    # 导航栏、篇头/篇尾 SVG、目录、全文检索、MDX 组件
    ├── layouts/BaseLayout.astro       # HTML 骨架、SEO Meta 与图片放大灯箱
    └── pages/                         # 首页、文章页、归档、标签、函数图鉴 (/motifs)、关于、404、RSS
```

---

## 六、开源协议（License）

本项目基于 **[MIT License](./LICENSE)** 开源。如果你喜欢这套极简博客主题，欢迎点亮右上角的 **⭐ Star** 支持！
