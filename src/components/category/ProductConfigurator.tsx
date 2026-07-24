'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import { pick } from '@/lib/content';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Cta } from '@/components/ui/Cta';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface Props {
  category: Category;
  locale: Locale;
}

export function ProductConfigurator({ category, locale }: Props) {
  const t = useTranslations('sections');
  const tp = useTranslations('placeholder');
  const tc = useTranslations('cta');
  const config = category.configurator;

  const initial = useMemo(() => {
    const map: Record<string, string> = {};
    config?.options.forEach((o) => {
      map[o.id] = o.values[0]?.id ?? '';
    });
    return map;
  }, [config]);

  const [selection, setSelection] = useState<Record<string, string>>(initial);
  if (!config) return null;

  const summary = config.options
    .map((o) => {
      const val = o.values.find((v) => v.id === selection[o.id]);
      return val ? `${pick(o.title, locale)}: ${pick(val.label, locale)}` : null;
    })
    .filter(Boolean) as string[];

  return (
    <Section id="customization">
      <SectionHeading
        eyebrow={t('customization')}
        title={pick(config.title, locale)}
        intro={pick(config.body, locale)}
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-8">
          {config.options.map((option) => (
            <div key={option.id} className="border-t border-ink/10 pt-6">
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {pick(option.title, locale)}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {option.values.map((value) => {
                  const selected = selection[option.id] === value.id;
                  return (
                    <button
                      key={value.id}
                      type="button"
                      onClick={() => setSelection((s) => ({ ...s, [option.id]: value.id }))}
                      className={cn(
                        'rounded-full border px-4 py-2 text-sm transition-all duration-200',
                        selected
                          ? 'border-transparent accent-bg text-paper'
                          : 'border-ink/15 text-steel hover:border-ink/40',
                      )}
                    >
                      {pick(value.label, locale)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Summary panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-ink/10 bg-bone p-7">
            <span className="inline-flex rounded-full border border-ink/15 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-macro text-concrete">
              {tp('illustrative')}
            </span>
            <ul className="mt-5 space-y-3">
              {config.options.map((option) => {
                const val = option.values.find((v) => v.id === selection[option.id]);
                return (
                  <li key={option.id} className="flex items-baseline justify-between gap-4 border-b border-ink/5 pb-3">
                    <span className="text-sm text-concrete">{pick(option.title, locale)}</span>
                    <motion.span
                      key={val?.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: ease.entrance }}
                      className="text-right text-sm font-medium text-ink"
                    >
                      {val ? pick(val.label, locale) : '—'}
                    </motion.span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-7">
              <Cta
                href={{ pathname: '/kontakt', query: { product: category.slug, config: summary.join(' · ') } }}
                variant="primary"
                className="w-full"
              >
                {tc('consult')}
              </Cta>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
