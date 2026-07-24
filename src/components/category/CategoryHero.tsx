'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import type { MediaAsset } from '@/data/media';
import { pick } from '@/lib/content';
import { accentVars } from '@/lib/color';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Cta } from '@/components/ui/Cta';
import { ArrowRight } from '@/components/ui/icons';

interface Props {
  category: Category;
  locale: Locale;
  index: number;
  image?: MediaAsset;
}

export function CategoryHero({ category, locale, index, image }: Props) {
  const t = useTranslations('cta');
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const primaryKey =
    category.primaryCta === 'consult' ? 'consult' : category.primaryCta === 'discuss' ? 'discuss' : 'quote';

  return (
    <section
      ref={ref}
      style={accentVars(category.accent)}
      className="relative flex min-h-[92vh] items-end overflow-hidden bg-ink text-paper"
    >
      {/* Parallax photo (or placeholder) + light */}
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 z-0">
        {image ? (
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="scale-110 object-cover" />
        ) : (
          <div className="placeholder-surface--dark absolute inset-0 scale-110" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 75% 15%, rgb(var(--accent) / 0.35), transparent 55%), linear-gradient(to top, rgb(12 14 15) 14%, rgb(12 14 15 / 0.35) 70%)',
          }}
        />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        className="relative z-10 shell w-full pb-20 pt-32"
      >
        <div className="flex items-center gap-4">
          <Eyebrow tone="light">{pick(category.eyebrow, locale)}</Eyebrow>
        </div>

        <h1 className="mt-8 max-w-[16ch] text-balance font-display text-display-lg font-semibold leading-[0.94] text-paper">
          <TextReveal text={pick(category.headline, locale)} />
        </h1>

        <Reveal delay={0.35} className="mt-8 max-w-xl">
          <p className="text-lg leading-relaxed text-mist/75">{pick(category.support, locale)}</p>
        </Reveal>

        <Reveal delay={0.5} className="mt-10 flex flex-wrap items-center gap-4">
          <Cta href="/kontakt" variant="primary">
            {t(primaryKey)}
          </Cta>
          <a
            href="#material"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-macro text-mist/70 transition-colors hover:text-paper"
          >
            {t('explore')}
            <ArrowRight className="h-4 w-4 rotate-90 transition-transform group-hover:translate-y-1" />
          </a>
        </Reveal>

        <div className="mt-16 flex items-center gap-6 border-t border-mist/15 pt-5 font-mono text-[0.7rem] uppercase tracking-macro text-mist/40">
          <span>0{index + 1} / 06</span>
          <span>{pick(category.name, locale)}</span>
          <span className="hidden sm:inline">Струга · MK</span>
        </div>
      </motion.div>
    </section>
  );
}
