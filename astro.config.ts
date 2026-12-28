import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://champ96k.com',
  trailingSlash: 'never',
  integrations: [mdx(), sitemap({ changefreq: 'weekly', priority: 0.7, lastmod: new Date() })],
  build: {
    assets: '_assets',
    inlineStylesheets: 'auto',
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});