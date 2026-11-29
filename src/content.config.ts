import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(70).max(165),
    keyword: z.string(),            // focus keyword (density target 0.45–0.95 %)
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    excerpt: z.string(),
    related: z.array(z.string()).default([]), // internal links shown under the post
  }),
});

export const collections = { blog };
