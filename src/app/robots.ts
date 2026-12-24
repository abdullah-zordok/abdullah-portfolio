import type { MetadataRoute } from 'next';
import { indexable, site } from '@/lib/page-metadata';
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: '*', disallow: '/' } };
  // Let search crawlers read the page-level noindex on non-public content.
  return { rules: { userAgent: '*', allow: '/' }, sitemap: site + '/sitemap.xml' };
}
