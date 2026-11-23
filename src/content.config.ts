/**
 * Insights articles. Each article is a Markdown file in
 * src/content/insights/<language>/<slug>.md, e.g. en/my-article.md.
 * A translation uses the same file name in another language folder.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { INSIGHT_CATEGORIES } from './config/sectors';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    category: z.enum(INSIGHT_CATEGORIES),
    tags: z.array(z.string()).default([]),
    /** Only set real publication dates. Leave empty until actually published. */
    datePublished: z.coerce.date().optional(),
    dateModified: z.coerce.date().optional(),
    author: z.string().default('RBLS HOLDINGS'),
    /** Optional photo key from src/config/images.ts (e.g. "solarAerial"). */
    image: z.string().optional(),
    /** Featured articles are listed first (e.g. on the home page). */
    featured: z.boolean().default(false),
    /** Drafts are not built or listed. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
