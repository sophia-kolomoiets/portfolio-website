import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    tags: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    description: z.string(),
    type: z.string(),
    role: z.string(),
    timeline: z.string(),
    stack: z.string(),
    problem: z.string(),
    outcome: z.string(),
    keyNumber: z.string().optional(),
    keyNumberLabel: z.string().optional(),
    liveUrl: z.string().optional(),
    liveLabel: z.string().optional(),
    externalUrl: z.string().optional(),
  }),
});

export const collections = { work };
