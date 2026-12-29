import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { SITE_CONFIG } from './src/config/site.config';
import { base, remarkSitePaths } from './src/lib/paths';
import { remarkSearchText } from './src/lib/searchText';

export default defineConfig({
  site: SITE_CONFIG.siteUrl,
  base,
  devToolbar: {
    enabled: false,
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath, remarkSitePaths, remarkSearchText],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light-default',
        dark: 'vitesse-dark',
      },
      wrap: false,
    },
  },
});
