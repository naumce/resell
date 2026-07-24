import { Eyebrow } from './Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'dark',
  align = 'left',
  className,
}: SectionHeadingProps) {
  const light = tone === 'light';
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? <Eyebrow tone={light ? 'light' : 'dark'}>{eyebrow}</Eyebrow> : null}
      <TextReveal
        as="h2"
        text={title}
        className={cn(
          'mt-5 text-balance font-display text-display-sm font-semibold leading-[1.02] md:text-display-md',
          light ? 'text-paper' : 'text-ink',
        )}
      />
      {intro ? (
        <Reveal delay={0.1}>
          <p
            className={cn(
              'mt-6 max-w-prose text-lg leading-relaxed',
              align === 'center' && 'mx-auto',
              light ? 'text-mist/70' : 'text-steel',
            )}
          >
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
