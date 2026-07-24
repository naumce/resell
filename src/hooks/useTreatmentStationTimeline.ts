'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from '@/lib/smoothScrollStore';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * One controlled master timeline (pinned + scrubbed) drives every reveal/focus
 * state and the text cross-fades. Looping motion (bubbles, flow dashes) runs on
 * independent tweens whose visibility is gated by the timeline — this keeps a
 * single ScrollTrigger per element and avoids conflicts. gsap.context/matchMedia
 * handle cleanup and React Strict Mode double-invocation.
 */
export function useTreatmentStationTimeline(
  sectionRef: RefObject<HTMLElement | null>,
  pinnedRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const pinned = pinnedRef.current;
    if (!section || !pinned) return;

    const lenis = getLenis();
    const onScroll = () => ScrollTrigger.update();
    lenis?.on('scroll', onScroll);

    const mm = gsap.matchMedia(section);

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        const q = gsap.utils.selector(section);
        const texts = q('[data-step]');
        const { isDesktop, reduce } = ctx.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
          reduce: boolean;
        };

        // Reduced motion: full static cross-section, all text shown, no pin/loops.
        if (reduce) {
          gsap.set(
            q(
              '#interior, #inlet-system, #distributor, #aeration-system, #outlet-system, #blower-system, #dimensions, #callouts, #legend',
            ),
            { autoAlpha: 1 },
          );
          gsap.set(texts, { autoAlpha: 1, y: 0 });
          return;
        }

        // --- element groups ---
        const interior = q('#interior');
        const inletFlow = q('#inlet-flow');
        const inletParticles = q('#inlet-particles');
        const aerationFlow = q('#aeration-flow');
        const outletWater = q('#outlet-water');
        const bubbles = q('#air-bubbles circle');
        const sediment = q('#sediment-particles');
        const sedimentCircles = q('#sediment-particles circle');

        const focusables = q(
          '#inlet-system, #distributor, #settling-zone, #sludge-zone, #filter-media, #support-media, #aeration-system, #blower-system, #outlet-system, #water-left, #water-right',
        );
        const dim = (active: Element[]) => (i: number, el: Element) =>
          active.includes(el) ? 1 : 0.25;

        // --- initial states ---
        gsap.set(texts, { autoAlpha: 0, y: 20 });
        gsap.set(texts[0], { autoAlpha: 1, y: 0 });
        gsap.set(outletWater, { strokeDasharray: '14 18' });
        gsap.from(q('#ts-svg'), { autoAlpha: 0, y: 24, duration: 0.9, ease: 'power2.out' });

        // --- independent looping motion (visibility gated by timeline) ---
        bubbles.forEach((b) => {
          gsap.to(b, {
            y: -gsap.utils.random(28, 58),
            duration: gsap.utils.random(2, 3.6),
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: gsap.utils.random(0, 2),
          });
        });
        gsap.to(inletFlow, { strokeDashoffset: -34, duration: 1.1, ease: 'none', repeat: -1 });
        gsap.to(aerationFlow, { strokeDashoffset: -24, duration: 1, ease: 'none', repeat: -1 });
        gsap.to(outletWater, { strokeDashoffset: -32, duration: 1.2, ease: 'none', repeat: -1 });

        // --- text cross-fade helper ---
        const crossfade = (at: string, from: number, to: number) => {
          tl.to(texts[from], { autoAlpha: 0, y: -16, duration: 0.4 }, at);
          tl.to(texts[to], { autoAlpha: 1, y: 0, duration: 0.5 }, `${at}+=0.15`);
        };

        // --- master timeline ---
        const tl = gsap.timeline({
          defaults: { ease: 'power1.inOut' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            // Slightly heavier scrub so a fast flick "catches up" smoothly
            // instead of racing the animation 1:1.
            scrub: 1.2,
            pin: pinned,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            // Settle onto the nearest stage when scrolling stops, so each stage
            // gets a chance to land and be read. Soft (does not lock the scroll).
            snap: {
              snapTo: 'labels',
              duration: { min: 0.25, max: 0.6 },
              delay: 0.06,
              ease: 'power1.inOut',
            },
          },
        });

        tl.addLabel('intro', 0);
        tl.to({}, { duration: 0.8 }); // intro hold

        // STAGE 2 — cutaway
        tl.addLabel('cutaway');
        tl.to(interior, { autoAlpha: 1, duration: 0.6 }, 'cutaway');
        tl.to(
          q('#inlet-system, #distributor, #outlet-system, #aeration-system, #blower-system'),
          { autoAlpha: 1, duration: 0.6, stagger: 0.06 },
          'cutaway',
        );
        crossfade('cutaway', 0, 1);
        tl.to({}, { duration: 0.8 });

        // STAGE 3 — inlet
        tl.addLabel('inlet');
        tl.to(focusables, { autoAlpha: dim(q('#inlet-system, #distributor')), duration: 0.5 }, 'inlet');
        tl.to([...inletFlow, ...inletParticles], { autoAlpha: 1, duration: 0.4 }, 'inlet');
        crossfade('inlet', 1, 2);
        tl.to({}, { duration: 0.8 });

        // STAGE 4 — sedimentation
        tl.addLabel('sed');
        tl.to([...inletFlow, ...inletParticles], { autoAlpha: 0, duration: 0.3 }, 'sed');
        tl.to(
          focusables,
          { autoAlpha: dim(q('#settling-zone, #sludge-zone, #water-left, #water-right')), duration: 0.5 },
          'sed',
        );
        tl.fromTo(
          sedimentCircles,
          { autoAlpha: 0, y: -8 },
          { autoAlpha: 1, y: 150, duration: 1.1, stagger: 0.05, ease: 'power1.in' },
          'sed',
        );
        crossfade('sed', 2, 3);
        tl.to({}, { duration: 0.8 });

        // STAGE 5 — filter media
        tl.addLabel('filter');
        tl.to(focusables, { autoAlpha: dim(q('#filter-media, #support-media')), duration: 0.5 }, 'filter');
        tl.to(sediment, { autoAlpha: 0.45, duration: 0.4 }, 'filter');
        crossfade('filter', 3, 4);
        tl.to({}, { duration: 0.8 });

        // STAGE 6 — aeration
        tl.addLabel('aer');
        tl.to(focusables, { autoAlpha: dim(q('#aeration-system, #blower-system')), duration: 0.5 }, 'aer');
        tl.to(aerationFlow, { autoAlpha: 1, duration: 0.4 }, 'aer');
        crossfade('aer', 4, 5);
        tl.to({}, { duration: 0.8 });

        // STAGE 7 — outlet
        tl.addLabel('out');
        tl.to(aerationFlow, { autoAlpha: 0, duration: 0.3 }, 'out');
        tl.to(focusables, { autoAlpha: dim(q('#outlet-system, #water-right')), duration: 0.5 }, 'out');
        crossfade('out', 5, 6);
        tl.to({}, { duration: 0.8 });

        // STAGE 8 — complete technical overview
        tl.addLabel('overview');
        tl.to(focusables, { autoAlpha: 1, duration: 0.5 }, 'overview');
        tl.to(sediment, { autoAlpha: 1, duration: 0.4 }, 'overview');
        tl.fromTo(q('#dimensions > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.03 }, 'overview');
        tl.set(q('#dimensions'), { autoAlpha: 1 }, 'overview');
        tl.fromTo(q('#callouts > *'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.02 }, 'overview+=0.3');
        tl.set(q('#callouts'), { autoAlpha: 1 }, 'overview');
        // Opacity only — these rows are positioned via a transform attribute,
        // which a GSAP y-tween would overwrite and collapse them together.
        tl.fromTo(q('#legend > g'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.03 }, 'overview+=0.5');
        tl.set(q('#legend'), { autoAlpha: 1 }, 'overview');
        crossfade('overview', 6, 7);
        tl.to({}, { duration: 0.9 });

        // STAGE 9 — final / CTA
        tl.addLabel('final');
        crossfade('final', 7, 8);
        tl.to({}, { duration: isDesktop ? 0.7 : 0.5 });

        ScrollTrigger.refresh();
      },
    );

    // Refresh once fonts/images settle.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      lenis?.off('scroll', onScroll);
      mm.revert();
    };
  }, [sectionRef, pinnedRef]);
}
