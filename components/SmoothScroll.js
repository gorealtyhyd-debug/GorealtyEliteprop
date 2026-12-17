'use client';
/* Lenis smooth scrolling for every page, driven by the GSAP ticker so ScrollTrigger animations stay in step.
   The instance is kept on window.__lenis (the walkthrough, menus and the header use it). Skipped for reduced motion. */
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function scrollToTarget(target, opts = {}) {
  const l = typeof window !== 'undefined' && window.__lenis;
  if (l) l.scrollTo(target, { offset: 0, duration: 1.4, ...opts });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
    else if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: .075, smoothWheel: true, wheelMultiplier: .95, touchMultiplier: 1.6 });
    window.__lenis = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');
    lenis.on('scroll', ScrollTrigger.update);
    const tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    /* in-page links glide instead of jumping */
    const onClick = e => {
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || a.closest('[data-no-glide]') || e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      const u = new URL(a.href, location.href);
      if (u.pathname !== location.pathname || u.hash.length < 2) return;
      const t = document.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.4 }); }
    };
    document.addEventListener('click', onClick);
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);
  return null;
}
