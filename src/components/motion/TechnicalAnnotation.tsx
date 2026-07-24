'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface TechnicalAnnotationProps {
  index: number;
  label: string;
  annotation: string;
  measure?: string;
  active?: boolean;
  onActivate?: () => void;
  className?: string;
}

/**
 * One labelled layer in an engineering deconstruction: index chip, a thin leader,
 * the layer name, its annotation and an illustrative measure marker.
 */
export function TechnicalAnnotation({
  index,
  label,
  annotation,
  measure,
  active = false,
  onActivate,
  className,
}: TechnicalAnnotationProps) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        'group grid w-full grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-mist/15 py-5 text-left transition-colors',
        active ? 'text-paper' : 'text-mist/60 hover:text-paper',
        className,
      )}
      initial={reduce ? undefined : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: ease.entrance }}
    >
      <span
        className={cn(
          'mt-1 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[0.65rem] transition-colors',
          active ? 'accent-bg text-ink' : 'border border-mist/30 text-mist/60',
        )}
      >
        {String(index).padStart(2, '0')}
      </span>
      <span className="flex items-baseline justify-between gap-4">
        <span className="font-display text-lg font-medium leading-tight">{label}</span>
        {measure ? (
          <span className="shrink-0 font-mono text-xs text-mist/40">≈ {measure}</span>
        ) : null}
      </span>
      <span className="col-start-2 max-w-prose text-sm leading-relaxed text-mist/50">
        {annotation}
      </span>
    </motion.button>
  );
}
