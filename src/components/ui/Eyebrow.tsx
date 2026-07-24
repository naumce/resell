import { cn } from '@/lib/cn';

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}

/** Small mono label with a leading rule — the section index marker used throughout. */
export function Eyebrow({ children, className, tone = 'dark' }: EyebrowProps) {
  const light = tone === 'light';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 font-mono text-label uppercase',
        light ? 'text-mist/70' : 'text-concrete',
        className,
      )}
    >
      <span aria-hidden className={cn('h-px w-8', light ? 'bg-mist/40' : 'bg-ink/25')} />
      {children}
    </span>
  );
}
