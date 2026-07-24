import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/motion/Reveal';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { siteMedia } from '@/data/media';
import { ProcessTimeline } from '@/components/category/ProcessTimeline';
import { QuoteCta } from '@/components/category/QuoteCta';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: `${t('title')} · Oskarplast`, description: t('lead') };
}

export default async function AboutPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });

  const facts = [
    { label: t('facts.founded'), value: t('facts.foundedValue') },
    { label: t('facts.facility'), value: t('facts.facilityValue') },
    { label: t('facts.material'), value: t('facts.materialValue') },
    { label: t('facts.location'), value: t('facts.locationValue') },
  ];
  const capabilities = t.raw('capabilities') as string[];

  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('lead')} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="max-w-prose text-xl leading-relaxed text-steel">{t('body')}</p>

            <div className="mt-10">
              <Eyebrow>{t('capabilitiesTitle')}</Eyebrow>
              <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 border-t border-ink/10 pt-3 text-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full accent-bg" />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              ratio="4:5"
              parallax
              src={siteMedia.facility.src}
              alt={siteMedia.facility.alt}
              caption={t('facts.facilityValue')}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>

        <div className="mt-16">
          <Eyebrow>{t('factsTitle')}</Eyebrow>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <Reveal key={fact.label}>
                <div className="border-t border-ink/15 pt-5">
                  <span className="font-mono text-[0.65rem] uppercase tracking-macro text-concrete">
                    {fact.label}
                  </span>
                  <p className="mt-3 font-display text-2xl font-semibold leading-tight text-ink">
                    {fact.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <ProcessTimeline dark />
      <QuoteCta ctaKey="quote" />
    </>
  );
}
