'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// All page animations live here. Elements opt in with data attributes:
// data-letter  -> big hero letters rise one by one
// data-figure  -> the photo steps forward
// data-intro / data-nav -> fade in after the title
// data-reveal  -> fades up when scrolled into view
// data-stagger -> its children fade up one after another
// data-marquee -> scrolls sideways forever
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('[data-reveal], [data-stagger] > *', { autoAlpha: 0, y: 32 });

      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('[data-letter]', { yPercent: 110, duration: 1.4, stagger: 0.06 })
        .from('[data-figure]', { autoAlpha: 0, y: 120, scale: 0.94, duration: 1.6 }, 0.35)
        .from('[data-nav]', { autoAlpha: 0, y: -20, duration: 1 }, 0.6)
        .from('[data-intro]', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1 }, 0.9);

      // parallax: the word drifts up slower than the figure as you scroll
      const st = { trigger: '[data-hero-wrap]', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('[data-word]', { yPercent: -60, ease: 'none', scrollTrigger: st });
      gsap.to('[data-figure]', { y: -40, ease: 'none', scrollTrigger: { ...st } });

      gsap.utils.toArray('[data-reveal]').forEach((el) =>
        gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } })
      );
      gsap.utils.toArray('[data-stagger]').forEach((group) =>
        gsap.to(group.children, {
          autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: group, start: 'top 85%' },
        })
      );
      gsap.to('[data-marquee]', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    });
  });
  return null;
}
