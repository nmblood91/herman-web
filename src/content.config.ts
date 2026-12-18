import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The plan for a step's or a skill's video: how it's shot, roughly how long,
// and what it covers. Until the video exists (`video` below), the page shows
// this as its placeholder, and `npm run outline` lists it as still to film.
const walkthrough = z.object({
  format: z.enum(['camera', 'screen', 'camera + screen']),
  length: z.string(), // a rough running time, e.g. "4 min"
  beats: z.array(z.string()).min(1),
});

// YouTube video id plus the second the relevant part starts at.
const video = z.object({ id: z.string(), start: z.number().int().nonnegative().default(0), title: z.string().optional() });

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
      video: video.optional(),
      walkthrough: walkthrough.optional(),
      // Skills videos this step relies on, by file name in src/content/skills/.
      // A name that doesn't match a skill fails the build.
      skills: z.array(reference('skills')).default([]),
      // GLB under public/models/, shown in the 3D viewer.
      model: z.object({ src: z.string(), alt: z.string() }).optional(),
      cover: image().optional(),
    }),
});

// Short videos on a technique the build uses: stripping wire, soldering,
// flashing an SD card. Public, unlike the steps, so anyone can learn them
// before buying. A step lists the ones it needs in its `skills`.
export const SKILL_CATEGORIES = [
  'Safety',
  'Low-voltage electronics',
  'Computers and software',
  'Soldering iron',
  '3D printing',
  'Mechanical',
] as const;

const skills = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/skills' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(SKILL_CATEGORIES),
    order: z.number(),
    tools: z.array(z.string()).default([]),
    checklist: z.array(z.string()).default([]),
    video: video.optional(),
    walkthrough,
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

// Nick's video outlines and scripts (docs/nicks-video-outlines/), shown only by the
// dev server at /dev/scripts/. Plain markdown with no frontmatter.
const scripts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './docs/nicks-video-outlines' }),
  schema: z.object({}).passthrough(),
});

export const collections = { steps, skills, faq, scripts };
