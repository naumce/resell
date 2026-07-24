'use client';

import { useRef } from 'react';
import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import {
  treatmentSteps,
  treatmentCtaLabel,
  treatmentEyebrow,
} from '@/data/treatmentStationSteps';
import { pick } from '@/lib/content';
import { accentVars } from '@/lib/color';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { useTreatmentStationTimeline } from '@/hooks/useTreatmentStationTimeline';
import { TreatmentStationGraphic } from './TreatmentStationGraphic';
import { TreatmentStationStep } from './TreatmentStationStep';
import './treatment-station.css';

export function TreatmentStationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const locale = useLocale() as Locale;

  useTreatmentStationTimeline(sectionRef, pinnedRef);

  return (
    <section
      ref={sectionRef}
      className="ts-section relative bg-paper"
      style={accentVars('#2E8C7A')}
      aria-label={pick(treatmentEyebrow, locale)}
    >
      <div ref={pinnedRef} className="ts-pinned">
        <div className="shell absolute inset-x-0 top-6 z-10">
          <Eyebrow>{pick(treatmentEyebrow, locale)}</Eyebrow>
        </div>

        <div className="shell grid w-full items-center gap-8 lg:grid-cols-[minmax(0,60%)_1fr] lg:gap-14">
          <div className="ts-graphic relative">
            <TreatmentStationGraphic />
          </div>
          <div className="ts-steps">
            {treatmentSteps.map((step, i) => (
              <TreatmentStationStep
                key={step.key}
                step={step}
                index={i}
                locale={locale}
                isFinal={step.key === 'final'}
                ctaLabel={pick(treatmentCtaLabel, locale)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
