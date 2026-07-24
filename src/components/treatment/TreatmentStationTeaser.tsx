import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { pick } from '@/lib/content';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Cta } from '@/components/ui/Cta';

const copy = {
  eyebrow: {
    mk: 'Интерактивен технички приказ',
    sq: 'Përshkrim teknik interaktiv',
    en: 'Interactive technical walkthrough',
  },
  title: {
    mk: 'Погледнете како работи пречистителната станица',
    sq: 'Shihni si funksionon stacioni i trajtimit',
    en: 'See how the treatment station works',
  },
  cta: {
    mk: 'Отворете го приказот',
    sq: 'Hapni përshkrimin',
    en: 'Open the walkthrough',
  },
};

/** Entry point from the Tanks category into the pinned treatment-station page. */
export function TreatmentStationTeaser() {
  const locale = useLocale() as Locale;
  return (
    <Section dark>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow tone="light">{pick(copy.eyebrow, locale)}</Eyebrow>
          <TextReveal
            as="h2"
            text={pick(copy.title, locale)}
            className="mt-5 block max-w-2xl text-balance font-display text-display-sm font-semibold leading-[1.05] text-paper md:text-display-md"
          />
        </div>
        <Cta href="/precistitelna-stanica" variant="primary">
          {pick(copy.cta, locale)}
        </Cta>
      </div>
    </Section>
  );
}
