'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { ease } from '@/lib/motion';

interface Step {
  title: string;
  text: string;
}

interface Props {
  dark?: boolean;
}

export function ProcessTimeline({ dark = true }: Props) {
  const t = useTranslations('process');
  const steps = t.raw('steps') as Step[];
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 70%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const textMuted = dark ? 'text-mist/60' : 'text-steel';
  const titleColor = dark ? 'text-paper' : 'text-ink';

  return (
    <section
      id="process"
      className={dark ? 'bg-ink text-paper py-section' : 'bg-paper text-ink py-section'}
    >
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone={dark ? 'light' : 'dark'}>{t('eyebrow')}</Eyebrow>
          <TextReveal
            as="h2"
            text={t('title')}
            className={`mt-5 block text-balance font-display text-display-sm font-semibold leading-[1.05] md:text-display-md ${titleColor}`}
          />
          <p className={`mt-6 max-w-sm text-lg leading-relaxed ${textMuted}`}>{t('subtitle')}</p>
        </div>

        <div ref={ref} className="relative pl-10">
          {/* Track + progress fill */}
          <div className={`absolute bottom-2 left-[0.6rem] top-2 w-px ${dark ? 'bg-mist/15' : 'bg-ink/10'}`} />
          <motion.div
            aria-hidden
            style={reduce ? undefined : { scaleY: lineScale }}
            className="absolute bottom-2 left-[0.6rem] top-2 w-px origin-top accent-bg"
          />

          <ol className="space-y-10">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={0.02 * i}>
                <li className="relative">
                  <span
                    className={`absolute -left-[2.35rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border font-mono text-[0.6rem] ${
                      dark ? 'border-mist/30 bg-ink text-mist/70' : 'border-ink/20 bg-paper text-concrete'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <h3 className={`font-display text-xl font-semibold ${titleColor}`}>{step.title}</h3>
                  <p className={`mt-1.5 max-w-md text-sm leading-relaxed ${textMuted}`}>{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
