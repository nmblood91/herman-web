import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One guide step per file. Which tracks a step belongs to, and in what order,
// is set in src/data/tracks.ts, so a step can be shared between tracks.
const steps = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/steps' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      time: z.string(), // e.g. "20 min"
      tools: z.array(z.string()).default([]),
      parts: z.array(z.string()).default([]),
      // Ticked off in the browser; progress is saved per step.
      checklist: z.array(z.string()).default([]),
      // YouTube video id plus the second this step's part starts at.
      video: z.object({ id: z.string(), start: z.number().int().nonnegative().default(0), title: z.string().optional() }).optional(),
      // GLB under public/models/, shown in the 3D viewer.
      model: z.object({ src: z.string(), alt: z.string() }).optional(),
      cover: image().optional(),
    }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    category: z.enum(['The product', 'Buying', 'Building', 'Using Herman']),
    order: z.number(),
  }),
});

export const collections = { steps, faq };
