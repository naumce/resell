import type { Locale } from '@/i18n/routing';
import type { Localized } from '@/data/types';

/** Resolve a Localized value for the active locale, falling back to Macedonian (primary). */
export function pick(value: Localized, locale: Locale): string {
  return value[locale] ?? value.mk;
}
