'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { categories } from '@/data/categories';
import { siteMedia } from '@/data/media';
import { pick } from '@/lib/content';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Cta } from '@/components/ui/Cta';
import { ArrowRight } from '@/components/ui/icons';

export function HomeHero() {
  const t = useTranslations('home');
  const tn = useTranslations('nav');
  const tc = useTranslations('cta');
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-end overflow-hidden bg-ink text-paper">
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 z-0">
        <Image
          src={siteMedia.hero.src}
          alt={siteMedia.hero.alt}
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(110% 80% at 70% 20%, rgb(var(--accent) / 0.32), transparent 55%), linear-gradient(to top, rgb(12 14 15) 18%, rgb(12 14 15 / 0.45) 72%)',
          }}
        />
      </motion.div>

      <motion.div style={reduce ? undefined : { y: contentY, opacity: fade }} className="relative z-10 shell w-full pb-16 pt-32">
        <Eyebrow tone="light">{t('eyebrow')}</Eyebrow>

        <h1 className="mt-8 max-w-[20ch] text-balance font-display text-display-xl font-semibold leading-[0.92] text-paper">
          <TextReveal text={t('headline')} />
        </h1>

        <Reveal delay={0.4} className="mt-8 max-w-2xl">
          <p className="text-lg leading-relaxed text-mist/75 md:text-xl">{t('support')}</p>
        </Reveal>

        <Reveal delay={0.55} className="mt-10 flex flex-wrap items-center gap-4">
          <Cta href="/proizvodi" variant="primary">
            {tn('products')}
          </Cta>
          <Cta href="/kontakt" variant="ghost" magnetic={false} className="text-mist hover:text-paper">
            {tc('quote')}
          </Cta>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-mist/15 pt-5 font-mono text-[0.68rem] uppercase tracking-macro text-mist/40">
          {categories.map((c, i) => (
            <span key={c.slug} className="inline-flex items-center gap-6">
              {i > 0 && <span className="text-mist/20">/</span>}
              {pick(c.name, locale)}
            </span>
          ))}
        </div>
      </motion.div>

      <span className="pointer-events-none absolute bottom-8 right-gutter hidden items-center gap-2 font-mono text-[0.65rem] uppercase tracking-macro text-mist/40 lg:flex">
        <ArrowRight className="h-4 w-4 rotate-90" /> scroll
      </span>
    </section>
  );
}
