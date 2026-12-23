import type { APIRoute } from 'astro';

// Allow search engines, Google AdSense crawlers, ChatGPT/OpenAI and social link-preview bots; disallow everyone else.
// Hard enforcement happens in the Cloudflare WAF rule "Block bots (allow search engines + ChatGPT)".
const allowGroups: { comment: string; agents: string[] }[] = [
  {
    comment: 'Search engines and Google ad crawlers',
    agents: [
      'Googlebot',
      'Googlebot-Image',
      'Googlebot-Mobile',
      'Google-InspectionTool',
      'GoogleOther',
      'AdsBot-Google',
      'AdsBot-Google-Mobile',
      'Mediapartners-Google',
      'Bingbot',
      'BingPreview',
      'Slurp',
      'DuckDuckBot',
      'YandexBot',
      'Applebot',
      'Baiduspider',
      'Yeti',
      'Seznambot',
      'Qwantbot',
    ],
  },
  { comment: 'ChatGPT / OpenAI', agents: ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot'] },
  {
    comment: 'Social link previews',
    agents: ['facebookexternalhit', 'WhatsApp', 'Twitterbot', 'TelegramBot', 'LinkedInBot', 'Slackbot'],
  },
];

export const GET: APIRoute = ({ site }) => {
  const groups = allowGroups
    .map((g) => [`# ${g.comment}`, ...g.agents.map((a) => `User-agent: ${a}`), 'Allow: /'].join('\n'))
    .join('\n\n');

  const body = `${groups}\n\n# Everyone else\nUser-agent: *\nDisallow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
