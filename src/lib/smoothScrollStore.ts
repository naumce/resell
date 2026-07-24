import type Lenis from 'lenis';

/**
 * Holds the active Lenis instance so GSAP ScrollTrigger can sync to it
 * (via `lenis.on('scroll', ScrollTrigger.update)`), without importing GSAP
 * into the global smooth-scroll component. Null when reduced motion is on.
 */
let current: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  current = instance;
}

export function getLenis(): Lenis | null {
  return current;
}
