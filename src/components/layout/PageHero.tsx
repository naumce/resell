import { Eyebrow } from '@/components/ui/Eyebrow';
import { TextReveal } from '@/components/motion/TextReveal';
import { Reveal } from '@/components/motion/Reveal';

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
}

/** Dark title band for secondary pages — keeps the transparent header legible at the top. */
export function PageHero({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-40 text-paper">
      <div aria-hidden className="placeholder-surface--dark absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 80% at 80% 0%, rgb(var(--accent) / 0.28), transparent 55%)',
        }}
      />
      <div className="shell relative">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <TextReveal
          as="h1"
          text={title}
          className="mt-6 block max-w-[18ch] text-balance font-display text-display-lg font-semibold leading-[0.96] text-paper"
        />
        {intro ? (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist/70">{intro}</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
