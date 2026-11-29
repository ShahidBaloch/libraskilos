import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { PAIRS, valueSlug, isIndexable } from './src/lib/units.ts';

// Set your real domain here (or SITE_URL env var) before deploying:
// canonicals, Open Graph URLs, sitemap and robots.txt are built from it.
const SITE = process.env.SITE_URL ?? 'https://kilosalibras.com';

// Date the site content was last meaningfully updated. Bump it when you change
// page content (not on every deploy) so <lastmod> stays truthful.
const CONTENT_UPDATED = '2026-11-29';

// Blog posts carry their own date / updated in frontmatter.
const blogDates = Object.fromEntries(
  fs.readdirSync('./src/content/blog').filter((f) => f.endsWith('.md')).map((f) => {
    const src = fs.readFileSync(`./src/content/blog/${f}`, 'utf8');
    const d = (src.match(/^updated:\s*(\S+)/m) || src.match(/^date:\s*(\S+)/m) || [])[1];
    return [`/blog/${f.replace(/\.md$/, '')}/`, d];
  }),
);

// Low-demand value pages are noindex, so keep them out of the sitemap too.
const excluded = new Set(
  PAIRS.flatMap((p) => p.values.filter((n) => !isIndexable(p, n)).map((n) => `/${valueSlug(p, n)}/`)),
);

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    preact(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !/\/404(\.html|\/)?$/.test(path) && !excluded.has(path);
      },
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.lastmod = new Date(blogDates[path] ?? CONTENT_UPDATED).toISOString();
        delete item.changefreq;
        delete item.priority;
        return item;
      },
    }),
  ],
});
