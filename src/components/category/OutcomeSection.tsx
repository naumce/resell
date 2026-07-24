import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import type { MediaAsset } from '@/data/media';
import { pick } from '@/lib/content';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { MediaFrame } from '@/components/motion/MediaFrame';

interface Props {
  category: Category;
  locale: Locale;
  image?: MediaAsset;
}

export function OutcomeSection({ category, locale, image }: Props) {
  const t = useTranslations('sections');

  return (
    <Section dark id="outcome">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Eyebrow tone="light">{t('outcome')}</Eyebrow>
          <TextReveal
            as="h2"
            text={pick(category.outcome.body, locale)}
            className="mt-6 block max-w-2xl text-balance font-display text-display-sm font-semibold leading-[1.05] text-paper md:text-[2.75rem]"
          />
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {category.outcome.points.map((point, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <li className="flex items-start gap-3 border-t border-mist/15 pt-4 text-mist/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full accent-bg" />
                  <span className="leading-snug">{pick(point, locale)}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <MediaFrame
            ratio="3:2"
            tone="dark"
            parallax
            src={image?.src}
            alt={image?.alt}
            caption={pick(category.outcome.title, locale)}
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
        </div>
      </div>
    </Section>
  );
}
