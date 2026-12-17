'use client';
/* Home hero: the aerial film (poster first), the headline that rises line by line, the search bar and the film pause button.
   Scrolling pushes the film in and lets the copy drift up. */
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSearch from './HeroSearch';
import { label } from './ui';

const PAUSE = <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>;
const PLAY = <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5"><path d="M7 5v14l12-7z" /></svg>;

export default function Hero() {
  const sec = useRef(null), media = useRef(null), inner = useRef(null), vid = useRef(null), userPaused = useRef(false);
  const [intro, setIntro] = useState('wait'), [paused, setPaused] = useState(false);

  /* intro and scroll motion */
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setIntro('done'); return; }
    gsap.registerPlugin(ScrollTrigger);
    /* lift the CSS wait state first, so the tweens read the real resting values (gsap.from shows its start state at once) */
    sec.current.dataset.intro = 'done';
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('[data-line]', { yPercent: 110, duration: 1.3, stagger: .14, delay: .15 })
        .from('[data-hin]', { opacity: 0, y: 28, filter: 'blur(10px)', duration: 1.1, stagger: .12, ease: 'power3.out', clearProps: 'filter' }, '-=.9');
      /* film pushes in, copy drifts up and fades */
      gsap.to(media.current, { scale: 1.14, yPercent: 10, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(inner.current, { y: -90, ease: 'none', scrollTrigger: { trigger: sec.current, start: '25% top', end: 'bottom top', scrub: true } });
    }, sec);
    setIntro('done');
    return () => ctx.revert();
  }, []);

  /* film: muted autoplay, plays only while on screen, respects reduced motion and the pause button */
  useEffect(() => {
    const v = vid.current, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    v.muted = true;
    if (reduce) { v.pause(); v.removeAttribute('autoplay'); }
    const sync = () => setPaused(v.paused);
    v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
    const io = new IntersectionObserver(es => es.forEach(e => { if (reduce || userPaused.current) return; e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: .02 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener('play', sync); v.removeEventListener('pause', sync); };
  }, []);
  const toggle = () => { const v = vid.current; if (v.paused) { userPaused.current = false; v.play(); } else { userPaused.current = true; v.pause(); } };

  return (
    <section ref={sec} data-hero data-intro={intro}
      className="relative min-h-[min(100svh,940px)] flex items-center justify-center overflow-hidden bg-ink-deep text-paper isolate
        after:content-[''] after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(to_top,rgba(12,22,40,.88),rgba(12,22,40,.66)_50%,rgba(12,22,40,.7))]">
      <div ref={media} className="absolute inset-0 -z-2 will-change-transform">
        <img className="absolute inset-0 size-full object-cover" src="/assets/video/project-poster.jpg" alt="" aria-hidden="true" fetchPriority="high" />
        <video ref={vid} className="absolute inset-0 size-full object-cover" autoPlay muted loop playsInline preload="auto" poster="/assets/video/project-poster.jpg" aria-label="Aerial film of luxury towers at dusk">
          <source src="/assets/video/project-hd.mp4" type="video/mp4" />
        </video>
      </div>
      <div ref={inner} className="relative w-full max-w-[1040px] pt-[112px] pb-[72px] px-gx flex flex-col items-center text-center">
        <div data-hin className={label('text-paper', true)}>GoRealty Property Hub · Hyderabad</div>
        <h1 className="font-display font-light tracking-[-.01em] text-[length:clamp(58px,8.4vw,128px)] leading-[.92] text-paper mt-[22px] mb-3.5">
          <span className="block overflow-hidden pb-[.06em]"><span data-line className="inline-block">Build your</span></span>
          <span className="block overflow-hidden pb-[.06em]"><span data-line className="inline-block"><em>dream.</em></span></span>
        </h1>
        <div data-hin className="font-display italic font-light text-[length:clamp(22px,2.2vw,30px)] leading-[1.2] text-paper opacity-[.94]">Turning real estate dreams into profitable investments</div>
        <HeroSearch />
      </div>
      <div className="absolute z-2 right-gx bottom-[clamp(36px,6vw,84px)] flex items-center gap-3.5 text-[10px] tracking-[.24em] uppercase text-[rgba(251,248,242,.8)] max-[901px]:hidden">
        <span>Film</span>
        <button type="button" onClick={toggle} aria-label={paused ? 'Play background film' : 'Pause background film'}
          className="size-[42px] border border-[rgba(251,248,242,.22)] rounded-full grid place-items-center text-paper transition-[background-color] duration-300 hover:bg-[rgba(251,248,242,.14)]">
          {paused ? PLAY : PAUSE}
        </button>
      </div>
    </section>
  );
}
