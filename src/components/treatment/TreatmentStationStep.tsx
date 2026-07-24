import type { Locale } from '@/i18n/routing';
import type { TreatmentStep } from '@/data/treatmentStationSteps';
import { pick } from '@/lib/content';
import { Cta } from '@/components/ui/Cta';

interface Props {
  step: TreatmentStep;
  index: number;
  locale: Locale;
  isFinal?: boolean;
  ctaLabel?: string;
}

/**
 * A single stage's text block. Visibility is driven by the GSAP master timeline
 * (via the `data-step` hook); this component is presentational markup only.
 */
export function TreatmentStationStep({ step, index, locale, isFinal = false, ctaLabel }: Props) {
  return (
    <div data-step={index} className="ts-step">
      {step.number ? (
        <span className="font-mono text-sm uppercase tracking-macro accent-text">{step.number}</span>
      ) : (
        <span className="block h-px w-10 accent-bg" aria-hidden />
      )}
      <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.05] text-ink md:text-4xl">
        {pick(step.title, locale)}
      </h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-steel">{pick(step.description, locale)}</p>
      {isFinal && ctaLabel ? (
        <div className="mt-7">
          <Cta href="/kontakt" variant="primary">
            {ctaLabel}
          </Cta>
        </div>
      ) : null}
    </div>
  );
}
