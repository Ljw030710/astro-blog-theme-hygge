# Astro Blog Theme Hygge — 极简个人博客模板 & 静态博客主题

<p align="left">
  <a href="https://ljw030710.github.io/"><img src="https://img.shields.io/badge/Live_Demo-ljw030710.github.io-c4452d?style=flat-square" alt="Live Demo" /></a>
  <a href="https://astro.build"><img src="https://img.shields.io/badge/Astro-5.x-ff5d01?style=flat-square&logo=astro&logoColor=white" alt="Astro 5" /></a>
  <a href="./docs/BEGINNER_GUIDE.md"><img src="https://img.shields.io/badge/Beginner_Friendly-5分钟零代码建站-2ea44f?style=flat-square" alt="5-Min Zero-Code Setup" /></a>
  <img src="https://img.shields.io/badge/KaTeX_Math-100%25_Local_Zero_CDN-1d1e20?style=flat-square" alt="Zero External CDN" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License" /></a>
</p>

**Astro Blog Theme Hygge** 是一套轻量、高颜值、高可扩展的 **开源个人博客模板 / Astro 5 静态博客主题**（Minimalist Personal Blog Theme & Static Blog Template for GitHub Pages / Vercel / Cloudflare Pages）。

它融合了 **「宣纸（Paper）」与「墨石（Obsidian）」双主题纸墨排印**，以及基于 **31-bit Park-Miller PRNG** 的 **确定性数学音乐函数插画系统**——无需手绘配图，每一篇文章在编译时都会自动生成独一无二的篇头几何曲线与篇尾印章，同时保持 **0 外部 CDN 依赖** 与毫秒级静态加载速度。

> **第一次搭建个人博客？没用过终端或代码模版？**
> 请直接点击阅读：**[《零基础保姆级建站指南：纯网页 5 分钟免装软件上线 / 电脑本地写作双路线》](./docs/BEGINNER_GUIDE.md)**！

---

## 在线真实博客实例（Live Blog Showcase）

点击下方链接可直接体验作者使用本模版日常维护的**真实线上个人博客**（包含完整文章阅读、宣纸/墨石主题切换、全文检索与 15 组交互式函数图鉴）：

- **博客首页真实示例**：**https://ljw030710.github.io/**
- **长文阅读排印示例（双栏目录 / 代码高亮 / 图片点击放大灯箱）**：**https://ljw030710.github.io/posts/llama-factory-qwen2-vl/**
- **15 组确定性数学函数族实时交互图鉴**：**https://ljw030710.github.io/motifs/**

### 视觉界面预览（Screenshots）

| 宣纸书卷（Paper · 默认浅色主题） | 墨石暗夜（Obsidian · 深色主题） |
| :---: | :---: |
| ![宣纸浅色主题预览](./docs/screenshots/preview-paper.png) | ![墨石暗色主题预览](./docs/screenshots/preview-obsidian.png) |

**确定性数学音乐函数族图鉴与实时种子实验室（`/motifs`）**：

![确定性数学音乐函数族图鉴](./docs/screenshots/preview-motifs.png)

---

## English Overview (For Global Developers)

**Astro Blog Theme Hygge** is an editorial minimalist **personal blog template** and **Astro 5 static blog theme** built for technical notes, academic writing, and personal essays:

- **Dual Editorial Palettes**: Warm archival *Xuan-Paper* light mode (`#faf8f4`) & deep *Obsidian* dark mode (`#0c0e11`) with zero-flash theme switching.
- **Deterministic Generative SVG Motifs**: Powered by a 31-bit Park-Miller Lehmer PRNG, every post automatically receives a unique, zero-JS inline `<svg>` mathematical prelude headpiece (8 families: Chebyshev Fan, Gaussian Wave Packet, Recamán Slurs, 3D Ruled Helicoid, Rankine Dipole Flow, etc.) and coda medallion (7 families: Torus Knot, Fermat Phyllotaxis Spiral, Polar Rose, etc.), plus a live interactive `/motifs` seed playground.
- **100% Self-Hosted & Zero External CDN**: Native **KaTeX** math (`remark-math` + `rehype-katex` with locally bundled `.woff2` fonts), **MDX Islands**, **Shiki** dual-theme syntax highlighting with one-click copy, native image zoom **Lightbox**, instant client-side **Search** (`/` or `Cmd+K`), Roman-numeral TOC + floating ScrollSpy section capsule, **RSS**, **Sitemap**, and **Zero-Config GitHub Pages Actions**.
- **Live Example Site**: **https://ljw030710.github.io/**

---

## 一、设计溯源与致敬（Inspirations & Credits）

本模版在重构个人博客的过程中，吸收并融合了 GitHub 多款高星极简博客主题与技术社区排印实验的核心优点：

1. **[satnaing/astro-paper](https://github.com/satnaing/astro-paper)**：借鉴了基于 Astro Content Collections 的纯静态 Markdown 内容组织架构、克制的编辑部式列表层级，以及温润耐读的纸质浅色视觉基调（「宣纸」主题灵感来源）。
2. **[cworld1/astro-theme-pure](https://github.com/cworld1/astro-theme-pure)**：借鉴了面向技术笔记与学术写作的无干扰正文阅读体验，包括 KaTeX 数学公式渲染管线、代码块一键复制交互以及阅读辅助控件。
3. **[adityatelange/hugo-PaperMod](https://github.com/adityatelange/hugo-PaperMod)**：借鉴了极简主义的信息密度控制、零运行时负担的归档/标签结构，以及支持键盘快捷键（`/` 或 `Cmd + K`）唤起的本地即时全文检索体验。
4. **Typst + CeTZ 确定性数学音乐排印美学**（灵感源自 Linux.do 社区 `zhecai` 分享的 Typst 0.15 + CeTZ 0.5 函数族图鉴设计）：致敬了「墨石」暗夜排印、古典乐章音程比编号（`OP. 01 · QUINTA · 3:2`）、双栏斜体罗马数字目录（`i`–`viii`），并用 **纯 TypeScript** 在 Astro 构建期实现了 **8 组篇头函数族 + 7 组篇尾几何印章** 矢量 SVG 引擎——无需安装 Typst 编译器，所有插画直接编译为零客户端 JS 的纯净内联 `<svg>`。

---

## 二、核心功能一览

- **零门槛一键建站**：内置官方 GitHub Pages 自动构建工作流（`.github/workflows/deploy-pages.yml`），点击右上角 `Use this template` 后无需配置任何密钥即可在网页端自动上线。
- **宣纸 / 墨石双主题无闪烁切换**：所有色彩抽离在 `src/styles/themes.css`，新增自定义配色只需 15 行 CSS 变量。
- **确定性数学篇头与篇尾 + `/motifs` 实时实验室**：8 种篇头曲线 + 7 种篇尾几何徽章，支持按文章自定义种子、钦定曲线族或单独关闭。
- **100% 零外部 CDN 依赖**：KaTeX 数学公式样式、`.woff2` 字体与文章图片全部本地打包，国内及离线网络环境秒开。
- **精良的长文阅读手感**：
  - 顶部双栏罗马数字目录 + 向下滚动后右下角浮现的 **`● 目录 | ↑` 悬浮章节胶囊**（支持 ScrollSpy 当前章节实时高亮）；
  - 精准中英文字数统计、预计阅读时长与 `修订于 YYYY/MM/DD` 标记；
  - `专注模式`、`A- / A+` 字号无级缩放、代码块一键复制、文章配图点击全屏放大灯箱（Lightbox）；
  - `/` 或 `Cmd + K` 即时全文检索、RSS 订阅源（`/rss.xml`）、Sitemap、Open Graph 分享卡片与支持旧博客链接自动跳转的 `404` 页面。

---

## 三、快速上手指南（两条路线任选）

> 更详细的图文步骤与新手 FAQ 请查看：**[《零基础保姆级建站与写作指南》](./docs/BEGINNER_GUIDE.md)**。

### 路线 A：5 分钟纯网页免装软件上线（推荐纯新手）
1. 点击本仓库右上角绿色 **`Use this template` → `Create a new repository`**，仓库名填 `<你的GitHub用户名>.github.io`，选 **Public** 创建。
2. 进入新仓库 **`Settings` → `Pages`**，将 **Build and deployment → Source** 改为 **`GitHub Actions`**。
3. 在网页上打开 **[`src/config/site.config.ts`](./src/config/site.config.ts)** 点击右上角铅笔图标，修改你的博客名称与用户名并点击 **`Commit changes...`**。
4. 等待约 1 分钟，直接访问 `https://<你的GitHub用户名>.github.io` 即可看到你的博客正式上线！之后直接在网页端往 `src/content/blog/` 新建 `.md` 文件即可自动发文章。

### 路线 B：本地电脑开发与写作（推荐开发者与长期写作者）

确保已安装 **Node.js 20+**（macOS 可执行 `brew install node`，Windows 可在 [nodejs.org](https://nodejs.org/) 下载 LTS 安装包）：

```bash
# 1. 克隆你的仓库到本地
git clone https://github.com/Ljw030710/astro-blog-theme-hygge.git my-blog
cd my-blog

# 2. 安装依赖
npm install

# 3. 启动本地热更新预览 (http://localhost:4321)
npm run dev

# 4. 一键新建带日期模板的文章
npm run new "我的第一篇随笔"

# 5. 构建生产静态网页 (输出至 dist/)
npm run build
```

除了 GitHub Pages，你也可以将仓库直接导入 **Vercel**、**Cloudflare Pages** 或 **Netlify**（Build Command 填 `npm run build`，Output Directory 填 `dist`）。

---

## 四、单文件配置与写作参数速查

### 1. 修改全局站点信息（`src/config/site.config.ts`）
你永远只需要修改这一个配置文件即可完成全站个性化：

```ts
export const SITE_CONFIG = {
  title: 'hygge',                                // 博客名称（左侧徽标自动取首字母生成 h′）
  kicker: 'ESSAYS · NOTES · ARCHIVE',            // 首页顶部小标
  subtitle: 'Notes, essays, and quiet explorations.',
  description: 'Notes, essays, and quiet explorations.',
  author: 'Your Name',
  siteUrl: 'https://your-username.github.io',
  githubUrl: 'https://github.com/your-username',
  defaultTheme: 'paper',                         // 默认主题：'paper'（宣纸）或 'obsidian'（墨石）
};
```

### 2. 文章 Frontmatter 属性表（`src/content/blog/*.md`）

```yaml
---
title: "文章标题"
description: "显示在首页列表与分享卡片中的一句话摘要"
pubDate: 2026-12-23T10:00:00+08:00
updatedDate: 2026-12-25      # 可选：修订旧文时填写，页面会低调标注“修订于 YYYY/MM/DD”
tags: ["随笔", "算法"]        # 可选：标签数组，自动生成 /tags/xxx 聚合页
draft: false                 # 可选：设为 true 时仅本地可见，线上构建自动隐藏
opus: 5                      # 可选：自定义乐章编号（如 OP. 05）
motif:                       # 可选：默认无需填写（自动按文件名确定性生成）
  enabled: true              # 设为 false 可在单篇文章关闭数学插画
  prelude: "chebyshev-fan"   # 钦定某一组篇头函数族 ID（可在 /motifs 页面挑选）
  coda: "torus-knot"         # 钦定某一组篇尾几何印章 ID
---
```

- **插入本地图片**：图片放入 `public/images/posts/`，正文写 `![图片说明](/images/posts/demo.png)`，自动支持点击放大灯箱。
- **数学公式**：行内 `$E = mc^2$`，独立公式块 `$$ ... $$`。
- **嵌入交互组件**：将文章后缀改为 `.mdx`，即可直接导入 React / Vue / Svelte / Astro 组件群岛。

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
