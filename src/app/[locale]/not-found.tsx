import { Link } from '@/i18n/navigation';
import { ArrowRight } from '@/components/ui/icons';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-ink text-paper">
      <div className="shell">
        <span className="accent-text font-display text-display-lg font-extrabold">404</span>
        <p className="mt-4 max-w-md text-lg text-mist/70">
          Страницата не постои · Faqja nuk ekziston · Page not found
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-macro text-mist transition-colors hover:text-paper"
        >
          Oskarplast
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
