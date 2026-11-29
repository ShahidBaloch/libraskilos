// JSON-LD builders (Technical SEO).
import type { Faq } from './content';
import { SITE_NAME } from './site';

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

export const howToSchema = (name: string, steps: string[]) => ({
  '@context': ctx,
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s.replace(/<[^>]+>/g, '') })),
});

export const appSchema = (name: string, url: string, description: string) => ({
  '@context': ctx,
  '@type': 'WebApplication',
  name,
  url,
  description,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  inLanguage: 'es',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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
});
