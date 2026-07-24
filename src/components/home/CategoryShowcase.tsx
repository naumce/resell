'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { categories } from '@/data/categories';
import { getCategoryMedia } from '@/data/media';
import { pick } from '@/lib/content';
import { accentVars } from '@/lib/color';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { ArrowUpRight } from '@/components/ui/icons';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

export function CategoryShowcase() {
  const t = useTranslations('home');
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = categories[active];

  return (
    <Section id="categories">
      <SectionHeading eyebrow={t('categoriesEyebrow')} title={t('categoriesTitle')} className="max-w-2xl" />

      {/* Desktop: hover-driven editorial list + sticky preview */}
      <div className="mt-14 hidden gap-16 lg:grid lg:grid-cols-[1.3fr_1fr]" style={accentVars(current.accent)}>
        <ul>
          {categories.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={`/proizvodi/${c.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center justify-between gap-6 border-b border-ink/10 py-7 transition-colors"
              >
                <span className="flex items-baseline gap-6">
                  <span className="font-mono text-sm text-concrete">0{i + 1}</span>
                  <span
                    className={cn(
                      'font-display text-4xl font-semibold tracking-tight transition-colors xl:text-5xl',
                      i === active ? 'accent-text' : 'text-ink',
                    )}
                  >
                    {pick(c.name, locale)}
                  </span>
                </span>
                <ArrowUpRight
                  className={cn(
                    'h-6 w-6 shrink-0 transition-all duration-300',
                    i === active ? 'accent-text translate-x-0 opacity-100' : 'text-concrete -translate-x-2 opacity-0',
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative">
          <div className="sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4, ease: ease.entrance }}
              >
                <MediaFrame
                  ratio="4:5"
                  src={getCategoryMedia(current.slug).hero?.src}
                  alt={getCategoryMedia(current.slug).hero?.alt}
                  caption={pick(current.name, locale)}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <p className="mt-5 font-mono text-label uppercase tracking-macro text-concrete">
                  {pick(current.eyebrow, locale)}
                </p>
                <p className="mt-2 text-steel">{pick(current.support, locale)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile: stacked cards */}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:hidden">
        {categories.map((c, i) => (
          <Link key={c.slug} href={`/proizvodi/${c.slug}`} style={accentVars(c.accent)} className="group block">
            <MediaFrame
              ratio="4:5"
              src={getCategoryMedia(c.slug).hero?.src}
              alt={getCategoryMedia(c.slug).hero?.alt}
              caption={pick(c.name, locale)}
              sizes="(min-width: 640px) 50vw, 100vw"
            />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-concrete">0{i + 1}</span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{pick(c.name, locale)}</h3>
                <p className="mt-1 text-sm text-steel">{pick(c.eyebrow, locale)}</p>
              </div>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 accent-text" />
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
