import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Search engines and AI search/answer crawlers are welcome.
        userAgent: [
          '*',
          'Googlebot',
          'Bingbot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
        ],
        allow: '/',
        disallow: ['/api/', '/dashboard', '/admin'],
      },
      {
        // AI model-training crawlers: our original content is not
        // licensed for training use. See Terms of Service.
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'anthropic-ai',
          'CCBot',
          'Google-Extended',
          'Applebot-Extended',
          'Meta-ExternalAgent',
          'Bytespider',
          'Diffbot',
          'cohere-ai',
        ],
        disallow: '/',
      },
    ],
    sitemap: 'https://thepassportsexperts.com/sitemap.xml',
  };
}
