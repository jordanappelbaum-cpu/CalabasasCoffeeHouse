import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/schema';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot'], allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
