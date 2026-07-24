import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Cta } from '@/components/ui/Cta';
import { Phone, Mail } from '@/components/ui/icons';

interface Props {
  ctaKey?: 'quote' | 'consult' | 'discuss';
}

export function QuoteCta({ ctaKey = 'consult' }: Props) {
  const t = useTranslations('contact');
  const tc = useTranslations('cta');

  return (
    <Section dark id="contact">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow tone="light">{t('eyebrow')}</Eyebrow>
          <TextReveal
            as="h2"
            text={t('title')}
            className="mt-5 block max-w-[15ch] text-balance font-display text-display-md font-semibold leading-[0.98] text-paper"
          />
        </div>
        <div className="flex flex-col justify-end">
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-mist/70">{t('intro')}</p>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Cta href="/kontakt" variant="primary">
              {tc(ctaKey)}
            </Cta>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-mist/15 pt-6 font-mono text-sm text-mist/60 sm:flex-row sm:gap-10">
            <a href="tel:+38970212813" className="inline-flex items-center gap-2 transition-colors hover:text-paper">
              <Phone className="h-4 w-4" /> +389 70 212 813
            </a>
            <a
              href="mailto:oskarplast@yahoo.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-paper"
            >
              <Mail className="h-4 w-4" /> oskarplast@yahoo.com
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
