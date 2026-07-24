import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import type { MediaAsset } from '@/data/media';
import { pick } from '@/lib/content';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { Reveal } from '@/components/motion/Reveal';
import { Cta } from '@/components/ui/Cta';

interface Props {
  category: Category;
  locale: Locale;
  images?: MediaAsset[];
}

export function ProductRange({ category, locale, images = [] }: Props) {
  const t = useTranslations('sections');
  const tp = useTranslations('placeholder');
  const tc = useTranslations('cta');

  return (
    <Section id="range" className="bg-bone">
      <SectionHeading eyebrow={t('range')} title={pick(category.name, locale)} />

      <ul className="mt-12 border-t border-ink/10">
        {category.products.map((product, i) => (
          <Reveal key={product.id} delay={i * 0.05}>
            <li className="group grid grid-cols-1 items-center gap-6 border-b border-ink/10 py-8 md:grid-cols-[3rem_1fr_12rem_auto] md:gap-10">
              <span className="font-mono text-sm text-concrete">0{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                  {pick(product.name, locale)}
                </h3>
                <p className="mt-1.5 text-steel">{pick(product.use, locale)}</p>
                {product.placeholder ? (
                  <span className="mt-2 inline-block font-mono text-[0.6rem] uppercase tracking-macro text-concrete">
                    {tp('product')}
                  </span>
                ) : null}
              </div>
              <div className="hidden md:block">
                <MediaFrame
                  ratio="3:2"
                  src={images.length ? images[i % images.length]?.src : undefined}
                  alt={images.length ? images[i % images.length]?.alt : undefined}
                  sizes="12rem"
                />
              </div>
              <Cta
                href={{ pathname: '/kontakt', query: { product: category.slug, model: product.id } }}
                variant="ghost"
                magnetic={false}
              >
                {tc('quote')}
              </Cta>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
