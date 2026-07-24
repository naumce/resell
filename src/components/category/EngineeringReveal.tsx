'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import type { MediaAsset } from '@/data/media';
import { pick } from '@/lib/content';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { TechnicalAnnotation } from '@/components/motion/TechnicalAnnotation';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface Props {
  category: Category;
  locale: Locale;
  image?: MediaAsset;
}

export function EngineeringReveal({ category, locale, image }: Props) {
  const t = useTranslations('sections');
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const engineering = category.engineering;
  if (!engineering) return null;

  const layers = engineering.layers;
  const current = layers[active];

  return (
    <section id="engineering" className="relative overflow-hidden bg-ink text-paper py-section">
      <div aria-hidden className="technical-grid absolute inset-0 opacity-60" />
      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Sticky visual */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-mist/15 placeholder-surface--dark">
              {image ? (
                <>
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover opacity-40" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
                </>
              ) : null}
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-macro text-mist/50">
                  <span>{pick(category.name, locale)}</span>
                  <span>
                    {String(active + 1).padStart(2, '0')} / {String(layers.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-col items-start">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={reduce ? undefined : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, ease: ease.entrance }}
                    >
                      <span className="accent-text font-display text-[5rem] font-extrabold leading-none">
                        {String(active + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-paper">
                        {pick(current.label, locale)}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist/60">
                        {pick(current.annotation, locale)}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Layer bars */}
                <div className="flex flex-col gap-1.5">
                  {layers.map((layer, i) => (
                    <button
                      key={layer.id}
                      type="button"
                      aria-label={pick(layer.label, locale)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group flex items-center gap-3"
                    >
                      <span className="w-6 font-mono text-[0.65rem] text-mist/40">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'h-1 flex-1 origin-left rounded-full transition-all duration-300',
                          i === active ? 'accent-bg' : 'bg-mist/15 group-hover:bg-mist/30',
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* corner ticks */}
              <span aria-hidden className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-mist/40" />
              <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-mist/40" />
            </div>
          </div>

          {/* Annotated layer list */}
          <div>
            <Eyebrow tone="light">{t('engineering')}</Eyebrow>
            <TextReveal
              as="h2"
              text={pick(engineering.title, locale)}
              className="mt-5 block text-balance font-display text-display-sm font-semibold leading-[1.05] text-paper"
            />
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-mist/60">
              {pick(engineering.body, locale)}
            </p>

            <div className="mt-10">
              {layers.map((layer, i) => (
                <TechnicalAnnotation
                  key={layer.id}
                  index={i + 1}
                  label={pick(layer.label, locale)}
                  annotation={pick(layer.annotation, locale)}
                  measure={layer.measure}
                  active={i === active}
                  onActivate={() => setActive(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
