import type { Variants, Transition } from 'framer-motion';

/**
 * Shared motion tokens. Consistent easing + duration across the whole site so
 * every interaction feels like the same hand. Controlled acceleration, natural deceleration.
 */
export const ease = {
  entrance: [0.16, 1, 0.3, 1] as const,
  signature: [0.65, 0.05, 0, 1] as const,
  exit: [0.7, 0, 0.84, 0] as const,
};

export const duration = {
  fast: 0.35,
  base: 0.6,
  slow: 0.9,
  cinematic: 1.2,
};

export const revealTransition: Transition = {
  duration: duration.slow,
  ease: ease.entrance,
};

/** Fade + rise, used for editorial text and section entrances. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

/** Stagger container for lists of rising children. */
export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Viewport config for scroll-triggered reveals — fire once, a little before fully in view. */
export const inView = {
  once: true,
  amount: 0.25,
  margin: '0px 0px -10% 0px',
} as const;
