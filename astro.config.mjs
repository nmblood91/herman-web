// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// The domain is still pending. Set SITE_URL in .env (or the deploy secrets)
// once it is known; canonical URLs and the sitemap-style links use it.
const site = env.SITE_URL || process.env.SITE_URL || 'https://example.com';

export default defineConfig({
  site,
  output: 'static',
  integrations: [mdx(), react()],
  vite: {
    plugins: [tailwindcss()],
    // model-viewer is one large chunk, but it's lazy-loaded only on steps
    // that show a 3D model, so its size doesn't affect other pages.
    build: { chunkSizeWarningLimit: 1200 },
  },
});
