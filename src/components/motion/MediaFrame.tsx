'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/cn';
import { ease } from '@/lib/motion';

type Ratio = '16:9' | '4:5' | '1:1' | '3:2' | '21:9';

const ratioClass: Record<Ratio, string> = {
  '16:9': 'aspect-video',
  '4:5': 'aspect-[4/5]',
  '1:1': 'aspect-square',
  '3:2': 'aspect-[3/2]',
  '21:9': 'aspect-[21/9]',
};

interface MediaFrameProps {
  ratio?: Ratio;
  tone?: 'light' | 'dark';
  caption?: string;
  className?: string;
  parallax?: boolean;
  /** When set, a real photo is rendered instead of the placeholder. */
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
}

const corners = (dark: boolean) => (
  <>
    <span aria-hidden className={cn('pointer-events-none absolute left-3 top-3 z-10 h-4 w-4 border-l border-t', dark ? 'border-mist/40' : 'border-ink/25')} />
    <span aria-hidden className={cn('pointer-events-none absolute right-3 top-3 z-10 h-4 w-4 border-r border-t', dark ? 'border-mist/40' : 'border-ink/25')} />
    <span aria-hidden className={cn('pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l', dark ? 'border-mist/40' : 'border-ink/25')} />
    <span aria-hidden className={cn('pointer-events-none absolute bottom-3 right-3 z-10 h-4 w-4 border-b border-r', dark ? 'border-mist/40' : 'border-ink/25')} />
  </>
);

/**
 * Renders a real Oskarplast photo when `src` is given (masked reveal + optional parallax,
 * technical corner ticks), otherwise a clearly-labelled placeholder that is never
 * presented as a real project.
 */
export function MediaFrame({
  ratio = '4:5',
  tone = 'light',
  caption,
  className,
  parallax = false,
  src,
  alt,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
}: MediaFrameProps) {
  const t = useTranslations('placeholder');
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const dark = tone === 'dark';

  // Opacity/scale reveal — the same mechanism the working text reveals use.
  // Crucially it never clips the image to zero area (which previously blocked
  // next/image from loading and left photos permanently hidden).
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, scale: 1.05 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true, amount: 0.2 } as const,
        transition: { duration: 0.9, ease: ease.entrance },
      };

  // Real photo
  if (src) {
    return (
      <figure ref={ref} className={cn('relative overflow-hidden rounded-2xl', ratioClass[ratio], className)}>
        <motion.div className="absolute inset-0" {...reveal}>
          <motion.div style={parallax && !reduce ? { y } : undefined} className="absolute inset-0 scale-105">
            <Image src={src} alt={alt ?? ''} fill sizes={sizes} priority={priority} className="object-cover" />
          </motion.div>
        </motion.div>
        {corners(true)}
      </figure>
    );
  }

  // Placeholder
  return (
    <figure ref={ref} className={cn('relative overflow-hidden rounded-2xl', ratioClass[ratio], className)}>
      <motion.div
        className={cn('absolute inset-0', dark ? 'placeholder-surface--dark' : 'placeholder-surface')}
        {...reveal}
      >
        <motion.div
          style={parallax && !reduce ? { y } : undefined}
          className="absolute inset-0 flex scale-105 flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span className={cn('font-mono text-label uppercase tracking-macro', dark ? 'text-mist/70' : 'text-concrete')}>
            {t('media')}
          </span>
          {caption ? (
            <span className={cn('max-w-[26ch] text-sm leading-snug', dark ? 'text-mist/60' : 'text-steel/80')}>
              {caption}
            </span>
          ) : null}
          <span className={cn('mt-1 rounded-full border px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-macro', dark ? 'border-mist/30 text-mist/70' : 'border-ink/20 text-concrete')}>
            {t('badge')}
          </span>
        </motion.div>
      </motion.div>
      {corners(dark)}
    </figure>
  );
}
