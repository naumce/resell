'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { navLinks } from '@/config/nav';
import { ease } from '@/lib/motion';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ArrowUpRight, Phone } from '@/components/ui/icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

const panel = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: ease.entrance, staggerChildren: 0.06, delayChildren: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: ease.exit } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.entrance } },
  exit: { opacity: 0 },
};

export function MobileNavigation({ open, onClose }: Props) {
  const t = useTranslations('nav');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={panel}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-40 flex flex-col bg-ink px-gutter pb-10 pt-24 text-paper lg:hidden"
        >
          <nav className="flex flex-1 flex-col justify-center gap-1">
            {navLinks.map((link, i) => (
              <motion.div key={link.key} variants={item}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-baseline gap-4 border-b border-mist/10 py-4 font-display text-4xl font-semibold tracking-tighter text-paper transition-colors hover:text-resin-bright"
                >
                  <span className="font-mono text-sm text-concrete">0{i + 1}</span>
                  {t(link.key)}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div variants={item} className="flex items-center justify-between gap-4">
            <a
              href="tel:+38970212813"
              className="inline-flex items-center gap-2 font-mono text-sm text-mist"
            >
              <Phone className="h-4 w-4" /> +389 70 212 813
            </a>
            <LanguageSwitcher tone="light" />
          </motion.div>
          <motion.div variants={item}>
            <Link
              href="/kontakt"
              onClick={onClose}
              className="mt-6 flex items-center justify-between rounded-2xl accent-bg px-6 py-4 font-mono text-xs uppercase tracking-macro text-paper"
            >
              {t('quote')}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
