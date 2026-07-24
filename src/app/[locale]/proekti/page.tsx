import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { categories } from '@/data/categories';
import { getCategoryMedia } from '@/data/media';
import { pick } from '@/lib/content';
import type { Locale } from '@/i18n/routing';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/ui/Section';
import { ProjectGrid, type ProjectItem } from '@/components/projects/ProjectGrid';
import { QuoteCta } from '@/components/category/QuoteCta';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'projects' });
  return { title: `${t('title')} · Oskarplast`, description: t('intro') };
}

export default async function ProjectsPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'projects' });

  const items: ProjectItem[] = categories.flatMap((c) => {
    const gallery = getCategoryMedia(c.slug).gallery;
    return c.projects.map((p, i) => {
      const photo = gallery.length ? gallery[i % gallery.length] : undefined;
      return {
        id: `${c.slug}-${p.id}`,
        sector: p.sector,
        title: pick(p.title, loc),
        summary: pick(p.summary, loc),
        tag: pick(c.name, loc),
        src: photo?.src,
        alt: photo?.alt,
      };
    });
  });

  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <Section>
        <ProjectGrid items={items} showFilters />
      </Section>
      <QuoteCta ctaKey="consult" />
    </>
  );
}
