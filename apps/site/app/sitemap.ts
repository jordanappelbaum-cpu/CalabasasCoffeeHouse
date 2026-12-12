import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/schema';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/menu', '/story', '/visit', '/terms', '/privacy'].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: p === '/menu' ? 'weekly' : 'monthly',
    priority: p === '' ? 1 : 0.6,
  }));
}
