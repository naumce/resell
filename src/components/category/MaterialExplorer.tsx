import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import type { MediaAsset } from '@/data/media';
import { pick } from '@/lib/content';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { Reveal } from '@/components/motion/Reveal';

interface Props {
  category: Category;
  locale: Locale;
  image?: MediaAsset;
}

export function MaterialExplorer({ category, locale, image }: Props) {
  const t = useTranslations('sections');

  return (
    <Section id="material" className="bg-bone">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <MediaFrame
            ratio="1:1"
            parallax
            src={image?.src}
            alt={image?.alt}
            caption={pick(category.material.title, locale)}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <SectionHeading
            eyebrow={t('material')}
            title={pick(category.material.title, locale)}
            intro={pick(category.material.body, locale)}
          />
        </div>
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {category.material.traits.map((trait, i) => (
          <Reveal key={trait.id} delay={i * 0.06}>
            <div className="border-t border-ink/15 pt-5">
              <span className="font-mono text-xs text-concrete">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                {pick(trait.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{pick(trait.note, locale)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
