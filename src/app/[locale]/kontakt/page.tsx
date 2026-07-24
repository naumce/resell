import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { Phone, Mail, Pin } from '@/components/ui/icons';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: `${t('eyebrow')} · Oskarplast`, description: t('intro') };
}

const phones = [
  { label: 'Blagoja', tel: '+38970212813', display: '+389 70 212 813' },
  { label: 'Kristijan', tel: '+38970394739', display: '+389 70 394 739' },
  { label: null, tel: '+38977916600', display: '+389 77 916 600' },
];

export default async function ContactPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <Suspense fallback={<div className="h-96" aria-hidden />}>
            <QuoteForm />
          </Suspense>

          <aside className="space-y-8">
            <div>
              <Eyebrow>{t('phoneTitle')}</Eyebrow>
              <ul className="mt-4 space-y-2.5">
                {phones.map((p) => (
                  <li key={p.tel}>
                    <a
                      href={`tel:${p.tel}`}
                      className="group inline-flex items-center gap-3 text-ink transition-colors hover:accent-text"
                    >
                      <Phone className="h-4 w-4 text-concrete" />
                      <span className="font-display text-lg">{p.display}</span>
                      {p.label ? (
                        <span className="font-mono text-[0.65rem] uppercase tracking-macro text-concrete">
                          {p.label}
                        </span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Eyebrow>{t('emailTitle')}</Eyebrow>
              <a
                href="mailto:oskarplast@yahoo.com"
                className="mt-4 inline-flex items-center gap-3 text-ink transition-colors hover:accent-text"
              >
                <Mail className="h-4 w-4 text-concrete" />
                <span className="font-display text-lg">oskarplast@yahoo.com</span>
              </a>
            </div>

            <div>
              <Eyebrow>{t('locationTitle')}</Eyebrow>
              <p className="mt-4 flex items-start gap-3 text-ink">
                <Pin className="mt-1 h-4 w-4 shrink-0 text-concrete" />
                {t('locationValue')}
              </p>
            </div>

            <div>
              <Eyebrow>{t('hoursTitle')}</Eyebrow>
              <p className="mt-4 text-ink">{t('hoursValue')}</p>
            </div>

            <MediaFrame ratio="16:9" caption={t('locationValue')} />
          </aside>
        </div>
      </Section>
    </>
  );
}
