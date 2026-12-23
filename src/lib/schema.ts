// JSON-LD builders (Technical SEO).
import type { Faq } from './content';
import { CONTACT_EMAIL, SITE_NAME } from './site';

const ctx = 'https://schema.org';

export const faqSchema = (faqs: Faq[]) => ({
  '@context': ctx,
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
  })),
});

export const websiteSchema = (url: string) => ({
  '@context': ctx,
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: ['Kilos a Libras', 'kilosalibras.com'],
  url,
  inLanguage: 'es',
});

export const orgSchema = (url: string) => ({
  '@context': ctx,
  '@type': 'Organization',
  name: SITE_NAME,
  url,
  logo: new URL('/logo.webp', url).href,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: CONTACT_EMAIL,
    availableLanguage: 'es',
  },
});
