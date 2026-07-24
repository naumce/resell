import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

interface Props {
  tone?: 'light' | 'dark';
  className?: string;
}

/** Two-tone wordmark with a small moulded-shell mark. */
export function Wordmark({ tone = 'dark', className }: Props) {
  const light = tone === 'light';
  return (
    <Link href="/" aria-label="Oskarplast" className={cn('group inline-flex items-center gap-2.5', className)}>
      <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden>
        <rect x="1" y="1" width="30" height="30" rx="9" fill="none" stroke="rgb(var(--accent))" strokeWidth="1.5" />
        <path
          d="M7 20c2.2 0 2.2 2 4.5 2s2.3-2 4.5-2 2.2 2 4.5 2 2.3-2 4.5-2"
          fill="none"
          stroke="rgb(var(--accent))"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <ellipse cx="16" cy="13" rx="6.5" ry="4" fill="none" stroke="rgb(var(--accent))" strokeWidth="1.6" />
      </svg>
      <span
        className={cn(
          'font-display text-lg font-extrabold tracking-tighter transition-colors',
          light ? 'text-paper' : 'text-ink',
        )}
      >
        OSKAR<span className="accent-text">PLAST</span>
      </span>
    </Link>
  );
}
