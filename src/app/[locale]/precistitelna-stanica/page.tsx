import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { pick } from '@/lib/content';
import { treatmentSteps, treatmentEyebrow } from '@/data/treatmentStationSteps';
import { PageHero } from '@/components/layout/PageHero';
import { TreatmentStationSection } from '@/components/treatment/TreatmentStationSection';

const pageTitle = {
  mk: 'Пречистителна станица',
  sq: 'Stacion trajtimi',
  en: 'Wastewater treatment station',
};

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  return {
    title: `${pick(pageTitle, loc)} · Oskarplast`,
    description: pick(treatmentSteps[0].description, loc),
  };
}

export default async function TreatmentStationPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  return (
    <>
      <PageHero
        eyebrow={pick(treatmentEyebrow, loc)}
        title={pick(pageTitle, loc)}
        intro={pick(treatmentSteps[0].description, loc)}
      />
      <TreatmentStationSection />
    </>
  );
}
