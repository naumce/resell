import { cn } from '@/lib/cn';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  dark?: boolean;
  bleed?: boolean;
}

/** Standard vertical section rhythm. `bleed` skips the centered shell for full-width content. */
export function Section({ children, id, className, dark = false, bleed = false }: SectionProps) {
  return (
    <section id={id} className={cn('py-section', dark && 'bg-ink text-paper', className)}>
      {bleed ? children : <div className="shell">{children}</div>}
    </section>
  );
}
