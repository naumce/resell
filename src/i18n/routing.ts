import { defineRouting } from 'next-intl/routing';

/**
 * Locale configuration.
 * Macedonian (mk) is the primary/default language and is not prefixed differently,
 * Albanian (sq) and English (en) are added via the same routing tree — no redesign needed.
 */
export const routing = defineRouting({
  locales: ['mk', 'sq', 'en'],
  defaultLocale: 'mk',
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];

export const localeNames: Record<Locale, { native: string; short: string }> = {
  mk: { native: 'Македонски', short: 'МК' },
  sq: { native: 'Shqip', short: 'SQ' },
  en: { native: 'English', short: 'EN' },
};
