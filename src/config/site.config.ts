export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface ThemePreset {
  id: 'paper' | 'obsidian';
  label: string;
  mode: 'light' | 'dark';
  description: string;
}

/**
 * 全局唯一站点配置文件 (Single Source of Truth)
 * Fork 或克隆本模版后，只需修改下方字段即可变成你自己的个人博客。
 */
export const SITE_CONFIG = {
  // 1. 基础站点信息
  title: 'hygge',
  kicker: 'ESSAYS · NOTES · ARCHIVE',
  subtitle: 'Notes, essays, and quiet explorations.',
  description: 'Notes, essays, and quiet explorations.',
  author: 'Your Name',
  timezone: 'Asia/Shanghai', // 文章日期与归档年份统一使用此时区

  // 2. 线上域名与个人主页（用于 RSS、Sitemap、Canonical 和分享图）
  siteUrl: 'https://your-username.github.io',
  base: '/', // 如果部署在 https://用户名.github.io/blog/，改成 '/blog'
  githubUrl: 'https://github.com/your-username',

  // 3. 默认主题：'paper'（宣纸书卷 · 浅色）或 'obsidian'（墨石暗夜 · 深色）
  defaultTheme: 'paper' as ThemePreset['id'],

  // 4. 左侧主导航栏
  nav: [
    { label: '文章', href: '/' },
    { label: '归档', href: '/archives' },
    { label: '关于', href: '/about' },
  ] satisfies NavItem[],

  // 5. 主题预设列表（对应 src/styles/themes.css 中的 data-theme 变量）
  themes: [
    {
      id: 'paper',
      label: '宣纸书卷',
      mode: 'light',
      description: '温润纸感底色与长文舒适阅读体验',
    },
    {
      id: 'obsidian',
      label: '墨石暗夜',
      mode: 'dark',
      description: '致敬 Typst 暗色排印美学，深邃低噪点墨黑底色配珊瑚朱砂谐波节点',
    },
  ] satisfies ThemePreset[],

  // 6. 模块化功能开关
  features: {
    motifs: true,          // 自动为每篇文章生成确定性数学函数篇头 (Prelude) 与篇尾 (Coda)
    toc: true,             // 宽屏侧栏目录，窄屏为文章顶部目录与右下角章节胶囊
    dropCap: true,         // 正文首段首字下沉排印
    readingControls: true, // 字号调节 (A- / A+)、专注阅读模式与链接复制
    search: true,          // 本地即时全文检索（快捷键 / 或 Cmd+K）
    codeCopy: true,        // 代码块右上角一键复制
    lightbox: true,        // 文章配图点击全屏放大灯箱
  },
};
