import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// Set your real domain here (or SITE_URL env var) before deploying:
// canonicals, Open Graph URLs, sitemap and robots.txt are built from it.
const SITE = process.env.SITE_URL ?? 'https://kilosalibras.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    preact(),
    sitemap({
      filter: (page) => !/\/404(\.html|\/)?$/.test(new URL(page).pathname),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.changefreq = 'monthly';
        item.priority = path === '/' ? 1.0 : /^\/[a-z-]+\/$/.test(path) ? 0.8 : 0.6;
        return item;
      },
    }),
  ],
});
