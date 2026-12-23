// Google AdSense configuration and ad-free route gating.
export const ADSENSE_PUBLISHER_ID = 'pub-1493183147218727';
export const ADSENSE_CLIENT_ID = `ca-${ADSENSE_PUBLISHER_ID}`;
export const ADSENSE_ENABLED = true;

// Trust, legal and error pages remain ad-free for policy compliance and UX.
export const AD_FREE_PREFIXES = [
  '/privacidad',
  '/terminos',
  '/contacto',
  '/descargo-de-responsabilidad',
  '/acerca-de',
  '/404',
];

export function isAdFreePath(pathname: string, noindex = false): boolean {
  if (noindex) return true;
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return AD_FREE_PREFIXES.some((prefix) => clean === prefix || clean.startsWith(`${prefix}/`));
}
