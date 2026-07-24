import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { categories } from '@/data/categories';
import { pick } from '@/lib/content';
import type { Locale } from '@/i18n/routing';
import { navLinks } from '@/config/nav';
import { Phone, Mail, Pin } from '@/components/ui/icons';

export function SiteFooter() {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <footer className="bg-ink text-mist">
      <div className="shell grid gap-12 py-section md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <span className="font-display text-2xl font-extrabold tracking-tighter text-paper">
            OSKAR<span className="accent-text">PLAST</span>
          </span>
          <p className="mt-4 text-sm leading-relaxed text-mist/60">{t('footer.tagline')}</p>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-mist/50">{t('footer.productsTitle')}</h3>
          <ul className="space-y-2.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/proizvodi/${c.slug}`}
                  className="text-sm text-mist/70 transition-colors hover:text-paper"
                >
                  {pick(c.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-mist/50">{t('footer.companyTitle')}</h3>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="text-sm text-mist/70 transition-colors hover:text-paper"
                >
                  {t(`nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-mist/50">{t('footer.contactTitle')}</h3>
          <ul className="space-y-3 text-sm text-mist/70">
            <li className="flex items-start gap-2.5">
              <Pin className="mt-0.5 h-4 w-4 shrink-0 text-concrete" />
              {t('contact.locationValue')}
            </li>
            <li>
              <a href="tel:+38970212813" className="flex items-center gap-2.5 transition-colors hover:text-paper">
                <Phone className="h-4 w-4 shrink-0 text-concrete" /> +389 70 212 813
              </a>
            </li>
            <li>
              <a href="tel:+38970394739" className="flex items-center gap-2.5 transition-colors hover:text-paper">
                <Phone className="h-4 w-4 shrink-0 text-concrete" /> +389 70 394 739
              </a>
            </li>
            <li>
              <a
                href="mailto:oskarplast@yahoo.com"
                className="flex items-center gap-2.5 transition-colors hover:text-paper"
              >
                <Mail className="h-4 w-4 shrink-0 text-concrete" /> oskarplast@yahoo.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-mist/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-mist/40 md:flex-row md:items-center md:justify-between">
          <span>© 1990–2026 Oskarplast. {t('footer.rights')}</span>
          <span className="font-mono uppercase tracking-macro">{t('footer.disclaimer')}</span>
        </div>
      </div>
    </footer>
  );
}
