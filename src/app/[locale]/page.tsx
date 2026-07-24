import { setRequestLocale } from 'next-intl/server';
import { HomeHero } from '@/components/home/HomeHero';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { AboutTeaser } from '@/components/home/AboutTeaser';
import { ProcessTimeline } from '@/components/category/ProcessTimeline';
import { QuoteCta } from '@/components/category/QuoteCta';

type Params = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HomeHero />
      <CategoryShowcase />
      <AboutTeaser />
      <ProcessTimeline dark />
      <QuoteCta ctaKey="quote" />
    </>
  );
}
