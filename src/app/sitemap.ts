import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { categorySlugs } from '@/data/categories';

const base = 'https://oskarplast.com.mk';

const paths = [
  '',
  '/proizvodi',
  ...categorySlugs.map((s) => `/proizvodi/${s}`),
  '/precistitelna-stanica',
  '/proekti',
  '/za-nas',
  '/kontakt',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
    for (const path of paths) {
      entries.push({
        url: `${base}${prefix}${path}` || base,
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : 0.7,
      });
    }
  }
  return entries;
}
