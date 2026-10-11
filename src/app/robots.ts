import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Robots rules are crawl guidance, not access control. Protected routes
      // must continue to rely on their existing authentication checks.
      disallow: ['/admin', '/dashboard', '/api/', '/document-preview'],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
