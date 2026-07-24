import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { categories } from '@/data/categories';
import { getCategoryMedia } from '@/data/media';
import { pick } from '@/lib/content';
import { accentVars } from '@/lib/color';
import type { Locale } from '@/i18n/routing';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/ui/Section';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { Reveal } from '@/components/motion/Reveal';
import { ArrowUpRight } from '@/components/ui/icons';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });
  return { title: `${t('title')} · Oskarplast`, description: t('intro') };
}

export default async function ProductsPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'products' });

  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <Section>
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 0.08}>
              <Link href={`/proizvodi/${c.slug}`} style={accentVars(c.accent)} className="group block">
                <MediaFrame
                  ratio="3:2"
                  src={getCategoryMedia(c.slug).hero?.src}
                  alt={getCategoryMedia(c.slug).hero?.alt}
                  caption={pick(c.name, loc)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-concrete">0{i + 1}</span>
                    <h2 className="mt-1.5 font-display text-3xl font-semibold text-ink transition-colors group-hover:accent-text">
                      {pick(c.name, loc)}
                    </h2>
                    <p className="mt-1 text-concrete">{pick(c.eyebrow, loc)}</p>
                    <p className="mt-3 max-w-md text-steel">{pick(c.support, loc)}</p>
                  </div>
                  <ArrowUpRight className="mt-2 h-6 w-6 shrink-0 text-concrete transition-all duration-300 group-hover:accent-text group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
