'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import type { ProjectSector } from '@/data/types';
import { MediaFrame } from '@/components/motion/MediaFrame';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

export interface ProjectItem {
  id: string;
  sector: ProjectSector;
  title: string;
  summary: string;
  tag?: string;
  src?: string;
  alt?: string;
}

interface Props {
  items: ProjectItem[];
  showFilters?: boolean;
}

export function ProjectGrid({ items, showFilters = false }: Props) {
  const t = useTranslations('projects');
  const tp = useTranslations('placeholder');
  const [sector, setSector] = useState<ProjectSector | 'all'>('all');

  const sectors = useMemo<(ProjectSector | 'all')[]>(
    () => ['all', ...Array.from(new Set(items.map((i) => i.sector)))],
    [items],
  );
  const filtered = sector === 'all' ? items : items.filter((i) => i.sector === sector);

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap gap-2.5">
          {sectors.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              className={cn(
                'rounded-full border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-macro transition-all',
                s === sector
                  ? 'border-transparent accent-bg text-paper'
                  : 'border-ink/15 text-steel hover:border-ink/40',
              )}
            >
              {t(`sectors.${s}`)}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: ease.entrance, delay: (i % 3) * 0.05 }}
              className="group"
            >
              <MediaFrame ratio="4:5" src={item.src} alt={item.alt} caption={item.title} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              <div className="mt-4">
                <span className="font-mono text-[0.65rem] uppercase tracking-macro text-concrete">
                  {t(`sectors.${item.sector}`)}
                  {item.tag ? ` · ${item.tag}` : ''}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-steel">{item.summary}</p>
                <span className="mt-2 inline-block font-mono text-[0.55rem] uppercase tracking-macro text-concrete/70">
                  {tp('badge')}
                </span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
