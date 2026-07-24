'use client';

import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import { pick } from '@/lib/content';

interface Props {
  category: Category;
  locale: Locale;
}

export function CategorySubNav({ category, locale }: Props) {
  const t = useTranslations('sections');

  const links: { href: string; label: string }[] = [
    { href: '#product', label: t('object') },
    { href: '#outcome', label: t('outcome') },
    { href: '#material', label: t('material') },
  ];
  if (category.engineering) links.push({ href: '#engineering', label: t('engineering') });
  if (category.configurator) links.push({ href: '#customization', label: t('customization') });
  links.push({ href: '#range', label: t('range') });
  links.push({ href: '#contact', label: t('contact') });

  return (
    <div className="sticky top-[4.5rem] z-30 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="shell flex items-center gap-6 overflow-x-auto py-3.5">
        <span className="shrink-0 font-display text-sm font-semibold text-ink">
          {pick(category.name, locale)}
        </span>
        <nav className="flex items-center gap-5">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 font-mono text-[0.68rem] uppercase tracking-macro text-concrete transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
