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

export function ProductStory({ category, locale, image }: Props) {
  const t = useTranslations('sections');

  return (
    <Section id="product">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionHeading
            eyebrow={t('object')}
            title={pick(category.object.title, locale)}
            intro={pick(category.object.body, locale)}
          />
        </div>
        <div className="lg:col-span-7">
          <MediaFrame
            ratio="4:5"
            parallax
            src={image?.src}
            alt={image?.alt}
            caption={pick(category.name, locale)}
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
        {category.object.details.map((detail, i) => (
          <Reveal key={detail.id} delay={i * 0.08} className="bg-paper p-7">
            <span className="font-mono text-xs text-concrete">0{i + 1}</span>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink">
              {pick(detail.label, locale)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-steel">{pick(detail.text, locale)}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
