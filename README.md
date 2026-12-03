# KilosALibras (kilosalibras.com) — convertidor de libras a kilos (Astro + Preact)

Spanish-first converter site built from the niche report (29 Nov 2026).

## Commands
| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Static build to `dist/` (~1,600 pages) |
| `npm run preview` | Serve the build locally |

## Before launch
1. Set the real domain: already set to `https://kilosalibras.com` in `astro.config.mjs` (override with `SITE_URL`). Canonicals, OG, sitemap and robots.txt use it.
2. Replace `CONTACT_EMAIL` in `src/lib/site.ts`.
3. Deploy to Cloudflare Pages (fully static, no adapter needed):
   - Connect the Git repo → Framework preset **Astro**, build command `npm run build`, output directory `dist`.
   - Node version comes from `.node-version` (24). Or upload without Git: `npx wrangler pages deploy dist --project-name kilosalibras`.
   - Add custom domain `kilosalibras.com`, plus `www.kilosalibras.com` with a 301 redirect rule to the apex (Rules → Redirect Rules).
   - `public/_headers` sets long-term caching for hashed assets; `404.html` is served automatically.
4. Add Search Console (Domain property) and submit `/sitemap-index.xml`.

## Structure
- `src/lib/units-core.ts` — unit math (the only data shipped to the browser).
- `src/lib/units.ts` — conversion pairs, values that get their own page, copy.
- `src/lib/content.ts` — per-value page content (steps, contexts, FAQ).
- `src/pages/[slug].astro` — pair hubs (`/kilos-a-libras/`) and value pages (`/25-libras-a-kilos/`).
- `src/pages/index.astro` — main keyword "libras a kilos".
- Guides: peso corporal, mancuernas, equipaje, bebés, cuántas libras es un kilo.
- Blog: Markdown posts in `src/content/blog/` (frontmatter: title, description, keyword, date, excerpt, related).
- Trust pages: acerca-de, contacto, privacidad, terminos, descargo-de-responsabilidad.
- `public/ga.js` (included from `src/layouts/Base.astro`): Google Analytics 4 (`G-8RBJ5B0DRH`), only on the production domain.

## Content rules
- Focus-keyword density 0.45–0.95 % (exact phrase ÷ words in `<main>`); all pages were checked at build time.
- Human, conversational Spanish; value pages rotate 5 intro variants so they don't read alike.

To add a pair or more value pages, edit `PAIRS` in `src/lib/units.ts`; optional value-specific copy goes in `RULES` in `src/lib/content.ts`.

Images: WebP only (`public/og.webp`, `public/logo.webp`); logo/favicon are SVG.
