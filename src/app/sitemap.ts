import type { MetadataRoute } from 'next';
import { indexable, site } from '@/lib/page-metadata';
import { offers, servicePath } from '@/data/services';
import { guides, guidePath } from '@/data/guides';
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site || !indexable) return [];
  const paths = ['', '/contact', '/services', '/insights',
    ...offers.map(o => servicePath(o.id)), ...guides.map(guidePath)];
  return paths.flatMap(path => {
    const en = site + (path || '/');
    const ar = site + '/ar' + path;
    return [en, ar].map(url => ({ url, alternates: { languages: { en, ar, 'x-default': en } } }));
  });
}
