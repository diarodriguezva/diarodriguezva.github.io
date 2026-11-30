import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const media = z.object({
  file: z.string().optional(),
  youtube: z.string().regex(/^[\w-]{11}$/).optional(),
});

const papers = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    venueShort: z.string(),
    year: z.number().int(),
    type: z.enum(['journal', 'conference', 'workshop', 'patent']),
    award: z.string().optional(),
    pdf: z.string().optional(),
    doi: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
    image: z.string().optional(),
    teaser: z.string().optional(),
    video: media.optional(),
    talk: media.optional(),
    featured: z.boolean().optional(),
    bibtex: z.string(),
  }),
});

export const collections = { papers };
