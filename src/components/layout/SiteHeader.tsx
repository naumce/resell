'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { navLinks } from '@/config/nav';
import { cn } from '@/lib/cn';
import { Wordmark } from './Wordmark';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNavigation } from './MobileNavigation';
import { Cta } from '@/components/ui/Cta';
import { Menu, Close } from '@/components/ui/icons';

export function SiteHeader() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Solid bar (dark text) once scrolled or when the mobile menu is open; light over hero at top.
  const solid = scrolled;
  const tone: 'light' | 'dark' = solid ? 'dark' : 'light';

  function isActive(href: string) {
    return pathname === href || (href !== '/' && pathname.startsWith(href));
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500',
          solid
            ? 'border-b border-ink/10 bg-paper/85 backdrop-blur-md'
            : 'bg-gradient-to-b from-ink/50 to-transparent',
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Wordmark tone={tone} />

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  'relative font-mono text-xs uppercase tracking-macro transition-colors',
                  tone === 'light'
                    ? 'text-mist/80 hover:text-paper'
                    : 'text-steel hover:text-ink',
                  isActive(link.href) && (tone === 'light' ? 'text-paper' : 'text-ink'),
                )}
              >
                {t(link.key)}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1.5 left-0 h-px w-full accent-bg" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <LanguageSwitcher tone={tone} />
            </div>
            <div className="hidden lg:block">
              <Cta href="/kontakt" variant="primary" className="px-5 py-2.5" showArrow={false}>
                {t('quote')}
              </Cta>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t('close') : t('menu')}
              aria-expanded={menuOpen}
              className={cn(
                'relative z-50 flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden',
                menuOpen
                  ? 'border-mist/30 text-paper'
                  : tone === 'light'
                    ? 'border-mist/30 text-paper'
                    : 'border-ink/20 text-ink',
              )}
            >
              {menuOpen ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
