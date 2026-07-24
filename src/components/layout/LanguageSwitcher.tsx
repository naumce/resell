'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, localeNames, type Locale } from '@/i18n/routing';
import { Globe } from '@/components/ui/icons';
import { cn } from '@/lib/cn';

interface Props {
  tone?: 'light' | 'dark';
}

export function LanguageSwitcher({ tone = 'dark' }: Props) {
  const active = useLocale() as Locale;
  const t = useTranslations('language');
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function switchTo(next: Locale) {
    setOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  const light = tone === 'light';

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('label')}
        aria-expanded={open}
        className={cn(
          'flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-macro transition-colors',
          light
            ? 'border-mist/30 text-mist hover:border-mist/60 hover:text-paper'
            : 'border-ink/20 text-steel hover:border-ink/50 hover:text-ink',
        )}
      >
        <Globe className="h-3.5 w-3.5" />
        {localeNames[active].short}
      </button>

      {open && (
        <div
          className="absolute right-0 top-full z-50 mt-2 min-w-[9rem] overflow-hidden rounded-xl border border-ink/10 bg-paper py-1 shadow-xl shadow-ink/10"
        >
          {routing.locales.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => switchTo(loc)}
              className={cn(
                'flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors hover:bg-bone',
                loc === active ? 'text-ink' : 'text-steel',
              )}
            >
              {localeNames[loc].native}
              <span className="font-mono text-[0.65rem] uppercase tracking-macro text-concrete">
                {localeNames[loc].short}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
