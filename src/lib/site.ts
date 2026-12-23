export const SITE_NAME = 'KilosALibras';
export const SITE_TAGLINE = 'Convertidor de libras a kilos y más unidades, en español';
export const LOCALE = 'es-MX';
// Create this inbox (e.g. Cloudflare Email Routing) before launch: AdSense/E-E-A-T need a working contact.
export const CONTACT_EMAIL = 'contacto@kilosalibras.com';

// Author shown on blog posts, the About page and in schema (E-E-A-T).
export const AUTHOR = { name: 'Muhammad Shahid', role: 'Desarrollador web', url: '/acerca-de/#autor', website: 'https://muhammadshahid.dev/', sameAs: ['https://muhammadshahid.dev/'] };

// Baseline date the site content was published/updated.
export const CONTENT_UPDATED = '2026-11-29';

// Per-page last meaningful content update dates (shared by sitemap <lastmod> and Article schema dateModified).
export const PAGE_LASTMOD: Record<string, string> = {
  '/contacto/': '2026-12-17',
  '/terminos/': '2026-12-17',
  '/privacidad/': '2026-12-23',
  '/tabla-kilos-a-libras/': '2026-12-23',
  '/tabla-libras-a-kilos/': '2026-12-23',
  '/mancuernas-libras-a-kilos/': '2026-12-23',
  '/libras-a-kilos-bebes/': '2026-12-23',
};

export const getPageLastmod = (pathname: string): string => PAGE_LASTMOD[pathname] ?? CONTENT_UPDATED;
