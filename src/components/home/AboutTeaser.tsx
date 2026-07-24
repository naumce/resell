import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';
import { Cta } from '@/components/ui/Cta';

export function AboutTeaser() {
  const t = useTranslations('home');
  const ta = useTranslations('about');

  const facts = [
    { label: ta('facts.founded'), value: ta('facts.foundedValue') },
    { label: ta('facts.facility'), value: ta('facts.facilityValue') },
    { label: ta('facts.material'), value: ta('facts.materialValue') },
    { label: ta('facts.location'), value: ta('facts.locationValue') },
  ];

  return (
    <Section className="bg-bone">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>{t('aboutEyebrow')}</Eyebrow>
          <TextReveal
            as="h2"
            text={t('aboutTitle')}
            className="mt-5 block max-w-[16ch] text-balance font-display text-display-sm font-semibold leading-[1.02] text-ink md:text-display-md"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-steel">{t('aboutBody')}</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-8">
            <Cta href="/za-nas" variant="secondary">
              {t('aboutLink')}
            </Cta>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 self-start">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-bone p-7">
              <span className="font-mono text-[0.65rem] uppercase tracking-macro text-concrete">
                {fact.label}
              </span>
              <p className="mt-3 font-display text-xl font-semibold leading-tight text-ink">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
