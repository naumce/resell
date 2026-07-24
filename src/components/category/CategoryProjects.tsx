import { useTranslations } from 'next-intl';
import type { Category } from '@/data/types';
import type { Locale } from '@/i18n/routing';
import { getCategoryMedia } from '@/data/media';
import { pick } from '@/lib/content';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectGrid, type ProjectItem } from '@/components/projects/ProjectGrid';
import { Cta } from '@/components/ui/Cta';

interface Props {
  category: Category;
  locale: Locale;
}

export function CategoryProjects({ category, locale }: Props) {
  const t = useTranslations('sections');
  const tn = useTranslations('nav');

  const gallery = getCategoryMedia(category.slug).gallery;
  const items: ProjectItem[] = category.projects.map((p, i) => {
    const photo = gallery[i % gallery.length];
    return {
      id: p.id,
      sector: p.sector,
      title: pick(p.title, locale),
      summary: pick(p.summary, locale),
      src: photo?.src,
      alt: photo?.alt,
    };
  });

  if (items.length === 0) return null;

  return (
    <Section id="projects">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={t('projects')} title={pick(category.name, locale)} className="max-w-xl" />
        <Cta href="/proekti" variant="ghost" magnetic={false}>
          {tn('projects')}
        </Cta>
      </div>
      <div className="mt-12">
        <ProjectGrid items={items} />
      </div>
    </Section>
  );
}
