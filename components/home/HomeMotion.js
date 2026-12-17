'use client';
/* Scroll-linked motion for parts of the home page that are otherwise static (skipped for reduced motion):
   the cities backdrop drifts sideways, the about photo drifts inside its circle, the process film eases in. */
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function HomeMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-m="citybg"]', { xPercent: 0 }, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '#cities', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.utils.toArray('[data-px]').forEach(img => gsap.fromTo(img, { yPercent: 0 }, { yPercent: +img.dataset.px, ease: 'none', scrollTrigger: { trigger: img.closest('figure'), start: 'top bottom', end: 'bottom top', scrub: true } }));
      gsap.fromTo('[data-m="psfilm"]', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#process', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    /* recalculate trigger positions once fonts and images have settled */
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);
  return null;
}
