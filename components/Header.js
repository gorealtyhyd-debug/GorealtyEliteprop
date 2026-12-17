'use client';
/* Site header: a glass capsule over the hero that becomes one full-width glass bar after scrolling.
   Dark glass over dark areas (anything marked data-dark, and the hero), light glass over paper.
   Below 1240px the whole header is the capsule and the Projects links move into the phone menu.
   Props: home (links point at sections of this page), current ('about' | 'apartments' | 'villas' | 'projects' | 'faq'), light (start in light glass). */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import MobileMenu from './MobileMenu';
import { openEnquireModal } from './EnquireModal';
import { useMedia } from './useMedia';

/* glass colours for each state; desktop and tablet differ a little (tablet glass is the whole header) */
function glassVars(lt, scr, tab) {
  const v = lt
    ? { '--g-bg': 'rgba(251,248,242,.64)', '--g-bd': 'rgba(21,35,61,.12)', '--g-sh': 'inset 0 1px 0 rgba(255,255,255,.75),0 20px 44px -28px rgba(12,22,40,.4)', '--chip-bg': 'var(--color-ink)', '--chip-fg': 'var(--color-paper)', '--hov': 'rgba(21,35,61,.07)' }
    : { '--g-bg': 'rgba(255,255,255,.12)', '--g-bd': 'rgba(255,255,255,.3)', '--g-sh': 'inset 0 1px 0 rgba(255,255,255,.25),0 24px 46px -28px rgba(0,0,0,.6)', '--chip-bg': 'var(--color-paper)', '--chip-fg': 'var(--color-ink)', '--hov': 'rgba(255,255,255,.14)' };
  if (scr) {
    Object.assign(v, lt
      ? { '--g-bg': 'rgba(251,248,242,.74)', '--g-bd': 'rgba(21,35,61,.1)', '--hov': 'rgba(21,35,61,.06)', '--h-sh': '0 18px 40px -28px rgba(12,22,40,.35)' }
      : { '--g-bg': 'rgba(12,22,40,.52)', '--g-bd': 'rgba(255,255,255,.12)', '--hov': 'rgba(255,255,255,.1)', '--h-sh': '0 18px 40px -28px rgba(0,0,0,.6)' });
    if (tab) Object.assign(v, lt
      ? { '--g-bg': 'rgba(251,248,242,.56)', '--g-bd': 'rgba(255,255,255,.7)', '--h-sh': 'inset 0 1px 0 rgba(255,255,255,.8),0 18px 40px -26px rgba(12,22,40,.45)' }
      : { '--g-bg': 'rgba(12,22,40,.42)', '--g-bd': 'rgba(255,255,255,.18)', '--h-sh': 'inset 0 1px 0 rgba(255,255,255,.14),0 18px 40px -26px rgba(0,0,0,.7)' });
  } else if (tab && lt) Object.assign(v, { '--g-bg': 'rgba(251,248,242,.6)', '--g-bd': 'rgba(255,255,255,.75)', '--g-sh': 'inset 0 1px 0 rgba(255,255,255,.9),0 22px 44px -28px rgba(12,22,40,.45)' });
  return v;
}

const PHONE = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z';

export default function Header({ home = false, current = '', light = false }) {
  const [lt, setLt] = useState(light), [scr, setScr] = useState(false), [menu, setMenu] = useState(false), [dd, setDd] = useState(false), [on, setOn] = useState('');
  const tab = useMedia('(max-width: 1240px)');
  const ref = useRef(null), ddT = useRef(0);
  const h = id => (home ? '#' : '/#') + id;

  /* dark or light glass, capsule or bar */
  useEffect(() => {
    let q = false;
    const upd = () => {
      q = false; const el = ref.current; if (!el) return;
      const hero = document.querySelector('[data-hero]');
      setScr(hero ? hero.getBoundingClientRect().bottom < 90 : scrollY > 40);
      const y = el.offsetHeight - 22, dark = [...document.querySelectorAll('[data-dark],[data-hero]')];
      setLt(!dark.some(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; }));
    };
    const req = () => { if (!q) { q = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('load', upd); upd();
    const late = setTimeout(upd, 300);
    return () => { removeEventListener('scroll', req); removeEventListener('resize', req); removeEventListener('load', upd); clearTimeout(late); };
  }, []);

  /* home page: the nav link of the section on screen is lit */
  useEffect(() => {
    if (!home) return;
    const ids = ['cities', 'process', 'partners', 'reviews'];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]);

  /* Projects menu: hover, click, Escape, click elsewhere */
  useEffect(() => {
    if (!dd) return;
    const key = e => { if (e.key === 'Escape') setDd(false); };
    const click = e => { if (!e.target.closest('[data-dd]')) setDd(false); };
    addEventListener('keydown', key); addEventListener('click', click);
    return () => { removeEventListener('keydown', key); removeEventListener('click', click); };
  }, [dd]);
  const ddOpen = v => { clearTimeout(ddT.current); setDd(v); };
  const hover = typeof window !== 'undefined' && matchMedia('(hover: hover)').matches;

  const link = 'relative inline-flex items-center gap-2 px-[15px] py-2.5 rounded-full whitespace-nowrap transition-[background-color,color] duration-[350ms] ease-lux hover:bg-(--hov)';
  const lit = scr
    ? "after:content-[''] after:absolute after:left-1/2 after:bottom-px after:size-1 after:rounded-full after:bg-brass-lt after:-translate-x-1/2 after:shadow-[0_0_10px_2px_rgba(201,168,119,.7)]"
    : 'bg-(--chip-bg) text-(--chip-fg) hover:bg-(--chip-bg)';
  const chip = lt
    ? 'tab:bg-white/55 tab:border-[rgba(21,35,61,.12)] tab:shadow-[inset_0_1px_0_#fff]'
    : 'tab:bg-white/16 tab:border-white/30 tab:shadow-[inset_0_1px_0_rgba(255,255,255,.3)]';
  const roundBtn = `size-[46px] rounded-full glass tab:backdrop-blur-none tab:backdrop-saturate-100 ${chip}`;
  const NavA = ({ id, children }) => <a href={h(id)} className={`${link} ${on === id ? lit : ''}`}>{children}</a>;

  return (
    <>
      <header ref={ref} id="hdr" data-lt={lt} data-scr={scr}
        style={{ ...glassVars(lt, scr, tab), boxShadow: scr ? 'var(--h-sh)' : tab ? 'var(--g-sh)' : undefined }}
        className={`fixed z-40 grid grid-cols-[1fr_auto_1fr] tab:grid-cols-[1fr_auto] items-center gap-4 pointer-events-none *:pointer-events-auto
          transition-[color,padding,height,background-color,border-color,box-shadow,left,right,top,border-radius] duration-500 ease-lux
          ${lt ? 'text-ink' : 'text-white'}
          before:content-[''] before:absolute before:left-1/2 before:-bottom-px before:w-[360px] before:max-w-[60vw] before:h-px before:-translate-x-1/2 before:pointer-events-none before:bg-[linear-gradient(90deg,transparent,#E9D3A8,transparent)] before:shadow-[0_0_18px_3px_rgba(201,168,119,.5)] before:transition-opacity before:duration-[600ms]
          after:content-[''] after:absolute after:left-1/2 after:top-full after:w-[640px] after:max-w-[90vw] after:h-[140px] after:-translate-x-1/2 after:pointer-events-none after:bg-[conic-gradient(from_180deg_at_50%_0,transparent_140deg,rgba(230,200,140,.55)_180deg,transparent_220deg)] after:[mask-image:linear-gradient(#000,transparent_90%)] after:blur-[6px] after:transition-opacity after:duration-[600ms]
          ${scr
            ? `inset-x-0 top-0 h-[72px] px-gx bg-(--g-bg) border-b border-(--g-bd) backdrop-blur-[22px] backdrop-saturate-[1.6] before:opacity-100 ${lt ? 'after:opacity-40' : 'after:opacity-55'}
               tab:h-[68px] tab:pl-gx tab:pr-[max(14px,calc(var(--spacing-gx)-10px))] tab:backdrop-blur-[24px] tab:backdrop-saturate-[1.8] phone:h-[62px]`
            : `inset-x-0 top-0 pt-[18px] px-gx before:opacity-0 after:opacity-0 phone:pt-3
               tab:left-[clamp(10px,2.4vw,28px)] tab:right-[clamp(10px,2.4vw,28px)] tab:top-[clamp(10px,1.8vw,18px)] tab:h-[66px] tab:pt-0 tab:pl-6 tab:pr-[9px] tab:rounded-full tab:bg-(--g-bg) tab:border tab:border-(--g-bd) tab:backdrop-blur-[20px] tab:backdrop-saturate-[1.6]
               phone:h-[60px] phone:pl-[18px] phone:pr-1.5`}`}>

        <Link href={home ? '#top' : '/'} aria-label="GoRealty Property Hub — home"
          className={`justify-self-start inline-grid items-center h-12 px-[22px] rounded-full border border-transparent transition-[margin,background-color,border-color,box-shadow] duration-500 ease-lux
            ${lt && !scr ? 'ml-0 glass' : '-ml-[22px]'} tab:m-0 tab:p-0 tab:no-glass`}>
          <img className={`col-start-1 row-start-1 h-6 w-auto transition-opacity duration-[350ms] phone:h-[22px] ${lt ? 'opacity-0' : ''}`} src="/assets/img/logo-white.webp" alt="GoRealty" />
          <img className={`col-start-1 row-start-1 h-6 w-auto transition-opacity duration-[350ms] phone:h-[22px] ${lt ? '' : 'opacity-0'}`} src="/assets/img/logo-navy.webp" alt="" aria-hidden="true" />
        </Link>

        <nav aria-label="Primary" className={`relative justify-self-center flex gap-0.5 p-1.5 rounded-full text-[12px] tracking-[.16em] uppercase tab:hidden ${scr ? 'no-glass' : 'glass'}`}>
          <Link href="/about" className={`${link} ${current === 'about' ? lit : ''}`}>About</Link>
          <NavA id="cities">Cities</NavA>
          <div data-dd className="relative" onMouseEnter={() => hover && ddOpen(true)} onMouseLeave={() => { if (hover) ddT.current = setTimeout(() => setDd(false), 180); }}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDd(false); }}>
            <button type="button" aria-haspopup="true" aria-expanded={dd} onClick={() => ddOpen(!dd)}
              className={`${link} uppercase tracking-[.16em] ${['apartments', 'villas', 'projects'].includes(current) ? lit : ''}`}>
              Projects<i aria-hidden="true" className={`chev transition-transform duration-[400ms] ease-lux ${dd ? 'rotate-[225deg] -translate-x-px -translate-y-px' : 'rotate-45 -translate-x-px -translate-y-px'}`} />
            </button>
            <div className={`absolute left-1/2 top-[calc(100%+16px)] w-[400px] max-w-[calc(100vw-40px)] p-2 rounded-[20px] bg-[rgba(251,248,242,.97)] border border-[rgba(21,35,61,.08)] backdrop-blur-[24px] backdrop-saturate-[1.6] text-ink normal-case tracking-normal whitespace-normal
                shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_40px_80px_-32px_rgba(6,12,24,.55),0_12px_24px_-16px_rgba(6,12,24,.3)]
                before:content-[''] before:absolute before:inset-x-0 before:-top-[18px] before:h-[18px]
                after:content-[''] after:absolute after:inset-x-6 after:top-0 after:h-px after:bg-[linear-gradient(90deg,transparent,var(--color-brass-lt),transparent)]
                ${dd ? 'opacity-100 visible -translate-x-1/2 transition-[opacity,transform] duration-[280ms,450ms] ease-lux' : 'opacity-0 invisible -translate-x-1/2 -translate-y-1.5 transition-[opacity,transform,visibility] duration-[280ms,450ms,0s] delay-[0s,0s,280ms] ease-lux'}`}>
              {[['apartments', '/assets/img/stock/39135603.jpg', 'Apartments', 'Sky homes and high-rise living'], ['villas', '/assets/img/stock/10647324.jpg', 'Villas', 'Gated communities and triplex homes']].map(([k, img, t, s], i) => (
                <Link key={k} href={'/' + k} onClick={() => setDd(false)} aria-current={current === k ? 'page' : undefined}
                  className={`group grid grid-cols-[72px_1fr_34px] items-center gap-4 p-2.5 rounded-[14px] transition-colors duration-300 hover:bg-paper-2 focus-visible:bg-paper-2 focus-visible:outline-0 ${i ? 'mt-0.5' : ''}`}>
                  <img src={img} alt="" loading="lazy" className="w-[72px] h-14 rounded-[10px] object-cover" />
                  <span><b className={`block font-display font-normal text-[25px] leading-[1.05] text-ink ${current === k ? 'italic' : ''}`}>{t}</b><small className="block mt-[3px] text-[12.5px] leading-[1.35] text-ink-mid">{s}</small></span>
                  <i aria-hidden="true" className="size-[34px] rounded-full grid place-items-center not-italic text-[14px] text-ink opacity-35 -translate-x-1.5 transition-[opacity,transform,background-color,color] duration-300 ease-lux group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-ink group-hover:text-paper group-focus-visible:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:bg-ink group-focus-visible:text-paper">→</i>
                </Link>
              ))}
              <div className="flex justify-between items-center mx-1 mt-1.5 mb-0.5 px-2.5 pt-3 pb-1.5 border-t border-line text-[10px] tracking-[.22em] uppercase text-ink-mid">
                <span>Open plots · Commercial</span><em className="not-italic text-brass">Coming soon</em>
              </div>
            </div>
          </div>
          <NavA id="process">Process</NavA>
          <NavA id="partners">Builders</NavA>
          <NavA id="reviews">Reviews</NavA>
          <Link href="/faq" className={`${link} ${current === 'faq' ? lit : ''}`}>FAQs</Link>
        </nav>

        <div className="justify-self-end flex gap-2.5 tab:gap-2 items-center">
          <a href="tel:+919989860099" aria-label="Call +91 99898 60099" className={`grid place-items-center ${roundBtn}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="size-4"><path d={PHONE} /></svg>
          </a>
          <button type="button" onClick={() => openEnquireModal()} className="inline-flex items-center justify-center rounded-full uppercase whitespace-nowrap h-[46px] px-6 text-[11px] tracking-[.2em] bg-(--chip-bg) text-(--chip-fg) transition-colors duration-[400ms] phone:hidden">Enquire now</button>
          <button type="button" aria-label="Open menu" onClick={() => setMenu(true)} className={`hidden tab:inline-flex items-center justify-center ${roundBtn}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-[18px]"><path d="M3 8h18M3 16h18" /></svg>
          </button>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} home={home} current={current} />
    </>
  );
}
