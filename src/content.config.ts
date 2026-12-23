import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    opus: z.number().optional(),
    // 插件化题头/尾饰控制：可按文章覆盖种子或指定特定数学函数族，也可单独关闭
    motif: z
      .object({
        enabled: z.boolean().default(true),
        seed: z.string().optional(),
        prelude: z.string().optional(),
        coda: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { blog };
