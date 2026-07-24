import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getCategory, categories } from '@/data/categories';
import { getCategoryMedia } from '@/data/media';
import { pick } from '@/lib/content';
import { accentVars } from '@/lib/color';
import type { Locale } from '@/i18n/routing';
import { CategoryHero } from '@/components/category/CategoryHero';
import { CategorySubNav } from '@/components/category/CategorySubNav';
import { ProductStory } from '@/components/category/ProductStory';
import { OutcomeSection } from '@/components/category/OutcomeSection';
import { MaterialExplorer } from '@/components/category/MaterialExplorer';
import { EngineeringReveal } from '@/components/category/EngineeringReveal';
import { ProductConfigurator } from '@/components/category/ProductConfigurator';
import { ProductRange } from '@/components/category/ProductRange';
import { CategoryProjects } from '@/components/category/CategoryProjects';
import { ProcessTimeline } from '@/components/category/ProcessTimeline';
import { QuoteCta } from '@/components/category/QuoteCta';
import { TreatmentStationTeaser } from '@/components/treatment/TreatmentStationTeaser';

type Params = { params: Promise<{ locale: string; category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  const name = pick(cat.name, locale as Locale);
  return {
    title: `${name} · Oskarplast`,
    description: pick(cat.support, locale as Locale),
  };
}

export default async function CategoryPage({ params }: Params) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  const cat = getCategory(category);
  if (!cat) notFound();

  const loc = locale as Locale;
  const index = categories.findIndex((c) => c.slug === cat.slug);
  const media = getCategoryMedia(cat.slug);

  return (
    <div style={accentVars(cat.accent)}>
      <CategoryHero category={cat} locale={loc} index={index} image={media.hero} />
      <CategorySubNav category={cat} locale={loc} />
      <ProductStory category={cat} locale={loc} image={media.object} />
      <OutcomeSection category={cat} locale={loc} image={media.outcome} />
      <MaterialExplorer category={cat} locale={loc} image={media.material} />
      <EngineeringReveal category={cat} locale={loc} image={media.material ?? media.object} />
      <ProductConfigurator category={cat} locale={loc} />
      <ProductRange category={cat} locale={loc} images={media.gallery} />
      <CategoryProjects category={cat} locale={loc} />
      {cat.slug === 'rezervoari' ? <TreatmentStationTeaser /> : null}
      <ProcessTimeline dark={false} />
      <QuoteCta ctaKey={cat.primaryCta} />
    </div>
  );
}
