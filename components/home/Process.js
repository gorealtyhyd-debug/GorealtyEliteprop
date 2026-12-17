'use client';
/* Process: the film with the current step on it, and a glass panel listing all ten steps.
   It keeps moving 01 to 10 and round again while the section is on screen; a click restarts the wait.
   Phone: the steps sit in a glass bottom sheet under the step. Tablet (700-980px): the sheet becomes a glass column on the right. */
import { useEffect, useRef, useState } from 'react';
import { display, label } from './ui';

/* [phase, step, description, what the client receives] */
const STEPS = [
  ['Discover', 'Understand your needs & budget', 'A detailed conversation on goals, locations, configuration, timelines and a comfortable budget.', 'Requirement brief'],
  ['Discover', 'Market & investment analysis', 'Registry-backed price trends, absorption, infrastructure and rental yields for every micro-market.', 'Micro-market report'],
  ['Discover', 'Curated property shortlist', 'Only projects that clear our filters on builder record, approvals, location and value.', 'Handpicked shortlist'],
  ['Evaluate', 'Detailed presentation', 'Project, amenities and location side by side — layouts, specifications and true cost of ownership.', 'Comparison deck'],
  ['Evaluate', 'Site visits & builder meetings', 'Escorted visits in Hyderabad or live virtual tours for NRIs, with access to developer leadership.', 'In person or virtual'],
  ['Evaluate', 'Legal due diligence & RERA', 'Title, approvals, RERA registration and timelines checked independently before anything is signed.', 'Verified checklist'],
  ['Secure', 'Negotiation & home-loan help', 'Best price, floor-rise and payment plan negotiated for you, with loan offers from leading banks.', 'Best deal & loan sanction'],
  ['Secure', 'Booking & registration', 'Agreement review, documentation, stamp duty and SRO registration — with PoA support for NRIs.', 'Registered sale deed'],
  ['Own', 'Snag inspection & handover', 'A professional snag inspection before handover, so the home is exactly as promised.', 'Keys in hand'],
  ['Own', 'After-sales: lease, interiors, resale', 'Tenants, interiors and resale handled — for as long as you own.', 'Lifetime support'],
];
const PH = [['Discover', 0, 2, 'I'], ['Evaluate', 3, 5, 'II'], ['Secure', 6, 7, 'III'], ['Own', 8, 9, 'IV']];
const DUR = 3800;
const nn = i => String(i + 1).padStart(2, '0'), phOf = i => PH.findIndex(p => i >= p[1] && i <= p[2]);

/* layout ranges: P = phone (sheet), T = tablet (column), S = both small layouts */
const HEAD = `${display} text-white`;

export default function Process() {
  const sec = useRef(null), list = useRef(null), vid = useRef(null), api = useRef({});
  const [cur, setCur] = useState(0), [shown, setShown] = useState(0), [swap, setSwap] = useState(false), [run, setRun] = useState(false);

  /* step timer */
  useEffect(() => {
    const s = { cur: 0, vis: false, tm: 0, left: DUR, t0: 0, sw: 0 }, el = sec.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stop = () => { if (!s.tm) return; clearTimeout(s.tm); s.tm = 0; s.left = Math.max(500, s.left - (performance.now() - s.t0)); setRun(false); };
    const go = () => { if (s.tm || reduce || !s.vis || el.querySelector(':focus-visible')) return; s.t0 = performance.now(); setRun(true); s.tm = setTimeout(() => { s.tm = 0; set(s.cur + 1); }, s.left); };
    const centre = (i, smooth) => { const L = list.current, it = L.querySelectorAll('[data-st]')[i]; if (L.scrollHeight > L.clientHeight + 2) L.scrollTo({ top: it.offsetTop - (L.clientHeight - it.offsetHeight) / 2, behavior: smooth ? 'smooth' : 'auto' }); };
    function set(i) {
      i = (i % 10 + 10) % 10; if (i === s.cur) return;
      s.cur = i; clearTimeout(s.tm); s.tm = 0; s.left = DUR; go();
      setCur(i); centre(i, true);
      setSwap(true); clearTimeout(s.sw); s.sw = setTimeout(() => { setShown(i); setSwap(false); }, 220);
    }
    api.current.set = set;
    centre(0, false);
    const io = new IntersectionObserver(e => { s.vis = e[0].isIntersecting; s.vis ? go() : stop(); }, { threshold: .2 });
    io.observe(el);
    const fin = () => { if (el.querySelector(':focus-visible')) stop(); }, fout = () => setTimeout(go, 0);
    el.addEventListener('focusin', fin); el.addEventListener('focusout', fout);
    return () => { io.disconnect(); clearTimeout(s.tm); clearTimeout(s.sw); el.removeEventListener('focusin', fin); el.removeEventListener('focusout', fout); };
  }, []);

  /* film: ultra-HD on screens that can show it, HD otherwise; plays only while the section is on screen */
  useEffect(() => {
    const v = vid.current, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const big = screen.width * (devicePixelRatio || 1) > 1920 && !(navigator.connection && navigator.connection.saveData);
    v.muted = true;
    v.src = `/assets/video/${v.dataset.film}-${big ? 'uhd' : 'hd'}.mp4`;
    const io = new IntersectionObserver(es => es.forEach(e => { if (reduce) return; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const set = i => api.current.set && api.current.set(i);
  const s = STEPS[shown], k = phOf(cur), play = run ? '[animation-play-state:running]' : '[animation-play-state:paused]', playAfter = run ? 'after:[animation-play-state:running]' : 'after:[animation-play-state:paused]';
  const sw = `transition-[opacity,transform,translate] duration-[300ms,400ms,400ms] ease-lux ${swap ? 'opacity-0 translate-y-2' : ''}`;

  return (
    <section ref={sec} id="process" data-dark aria-label="Our process"
      className="relative overflow-hidden text-white isolate bg-ink-deep flex min-h-[clamp(700px,100vh,900px)]
        max-[700px]:flex-col max-[700px]:min-h-0 max-[700px]:pt-[clamp(88px,12vw,104px)] min-[700px]:max-[981px]:min-h-[620px]">
      <div data-m="psfilm" aria-hidden="true"
        className="absolute inset-0 -z-1 will-change-transform after:content-[''] after:absolute after:inset-0
          after:bg-[linear-gradient(to_top,rgba(12,22,40,.72),rgba(12,22,40,0)_55%),linear-gradient(270deg,rgba(12,22,40,.55),rgba(12,22,40,.3)_60%,rgba(12,22,40,.6))]
          max-[981px]:after:bg-[linear-gradient(180deg,rgba(12,22,40,.66),rgba(12,22,40,.42)_45%,rgba(12,22,40,.82))]">
        <img src="/assets/video/patio-poster.jpg" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
        <video ref={vid} data-film="patio" muted loop playsInline preload="none" poster="/assets/video/patio-poster.jpg" className="absolute inset-0 size-full object-cover" />
      </div>

      <div className="flex-1 min-w-0 relative flex flex-col justify-end p-[clamp(40px,5vw,72px)]
        max-[700px]:min-h-0 max-[700px]:justify-start max-[700px]:px-gx max-[700px]:pt-0 max-[700px]:pb-[26px]
        min-[700px]:max-[981px]:px-gx min-[700px]:max-[981px]:pt-[104px] min-[700px]:max-[981px]:pb-12">
        <div className="hidden max-[981px]:block max-[700px]:mb-[22px] min-[700px]:max-[981px]:mb-auto">
          <div className={label('text-white/85')}>Our process</div>
          <h2 className={`${HEAD} text-[length:clamp(34px,6vw,50px)] mt-3.5`}>A full <em>circle</em> of care.</h2>
        </div>
        <span aria-hidden="true"
          className={`absolute left-[clamp(32px,5vw,72px)] top-[clamp(56px,7vw,96px)] font-display font-light text-[length:clamp(200px,24vw,350px)] leading-[.8] text-white/7 [-webkit-text-stroke:1.4px_rgba(255,255,255,.9)] lining-nums drop-shadow-[0_4px_22px_rgba(6,12,24,.55)] pointer-events-none
            max-[981px]:static max-[981px]:mb-3.5 max-[700px]:text-[length:clamp(108px,20vw,150px)] min-[700px]:max-[981px]:text-[200px] ${sw}`}>{nn(shown)}</span>
        <div aria-live="polite">
          <span className={`text-[10px] tracking-[.3em] uppercase text-white/85 ${sw}`}>Phase {PH[phOf(shown)][3]} · {s[0]}</span>
          <h3 className={`font-display font-light text-[length:clamp(38px,4.4vw,66px)] leading-none mt-2.5 [text-shadow:0_2px_30px_rgba(0,0,0,.5)] ${sw}`}>{s[1]}</h3>
          <p className={`max-w-[46ch] text-white/93 mt-3 min-h-[3.3em] max-[981px]:min-h-0 [text-shadow:0_1px_16px_rgba(0,0,0,.6)] ${sw}`}>{s[2]}</p>
          <div className={`inline-flex gap-2 items-center mt-3.5 text-[10px] tracking-[.24em] uppercase text-white/80 ${sw}`}>You receive · <b className="font-medium text-[#C9A877]">{s[3]}</b></div>
          <div className="flex gap-2.5 mt-[22px] items-center max-[981px]:hidden">
            {[['Previous step', '←', -1], ['Next step', '→', 1]].map(([l, ch, d]) => (
              <button key={d} type="button" aria-label={l} onClick={() => set(cur + d)}
                className="size-[46px] rounded-full border border-current text-[17px] text-white transition-[background-color,color] duration-300 hover:bg-white hover:text-ink">{ch}</button>
            ))}
            <span className="text-[11px] tracking-[.24em] ml-2.5 opacity-80">{nn(cur)} / 10</span>
            <i aria-hidden="true" className="relative flex-1 max-w-[150px] h-px ml-2 bg-white/30 overflow-hidden">
              <i key={cur} className={`absolute inset-0 bg-white origin-left [transform:scaleX(0)] animate-[psbar_3.8s_linear_forwards] ${play}`} />
            </i>
          </div>
        </div>
      </div>

      <aside className="flex-none w-[min(520px,100%)] flex flex-col justify-center py-[clamp(48px,5vw,76px)] px-[clamp(24px,3.2vw,48px)] home-glass border-l
        [@media(max-height:820px)_and_(min-width:981px)]:py-8
        max-[700px]:w-full max-[700px]:rounded-t-[26px] max-[700px]:border-x max-[700px]:border-t max-[700px]:px-gx max-[700px]:pt-2.5 max-[700px]:pb-4
        max-[700px]:before:content-[''] max-[700px]:before:block max-[700px]:before:w-10 max-[700px]:before:h-1 max-[700px]:before:rounded max-[700px]:before:bg-white/50 max-[700px]:before:mx-auto max-[700px]:before:mb-3
        min-[700px]:max-[981px]:w-[330px] min-[700px]:max-[981px]:pt-[104px] min-[700px]:max-[981px]:px-[22px] min-[700px]:max-[981px]:pb-8">
        <div className={`${label('text-white/85')} max-[981px]:hidden`}>Our process</div>
        <h2 className={`${HEAD} text-[length:clamp(32px,3.3vw,50px)] mt-5 max-[981px]:hidden`}>A full <em>circle</em> of care.</h2>
        <div role="group" aria-label="Phases" className="flex gap-1.5 mt-[22px] max-[981px]:mt-0 max-[981px]:gap-[5px] min-[700px]:max-[981px]:flex-wrap">
          {PH.map((p, j) => (
            <button key={p[0]} type="button" aria-pressed={j === k} onClick={() => set(p[1])}
              className={`home-glass border flex-1 text-center uppercase whitespace-nowrap rounded-full text-[9.5px] tracking-[.14em] py-2.5 px-1 transition-[background-color,color] duration-[400ms]
                max-[981px]:text-[9px] max-[981px]:tracking-[.12em] max-[981px]:py-[9px] max-[981px]:px-0.5 max-[700px]:flex-[1_1_0] min-[700px]:max-[981px]:flex-[1_1_40%]
                ${j === k ? '[--hg-bg:var(--color-paper)] text-ink' : 'text-white'}`}>{p[3]} · {p[0]}</button>
          ))}
        </div>
        <div ref={list} className="mt-4 border-t border-white/20 max-[981px]:mt-2.5 max-[981px]:border-t-0
          max-[700px]:relative max-[700px]:max-h-[236px] max-[700px]:overflow-y-auto max-[700px]:[scrollbar-width:none] max-[700px]:[&::-webkit-scrollbar]:hidden max-[700px]:[mask-image:linear-gradient(transparent,#000_12%,#000_88%,transparent)]">
          {STEPS.map((st, i) => (
            <button key={i} data-st type="button" onClick={() => set(i)} aria-current={i === cur ? 'step' : undefined}
              className={`relative flex gap-3.5 items-baseline w-full text-left py-[11px] px-3 border-b border-white/20 transition-[color,background-color] duration-[400ms] [@media(max-height:820px)_and_(min-width:981px)]:py-2
                ${i === cur
                  ? `bg-[rgba(251,248,242,.96)] text-ink after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-brass after:origin-left after:[transform:scaleX(0)] after:animate-[psbar_3.8s_linear_forwards] ${playAfter}`
                  : `${i < cur ? 'text-white/92' : 'text-white/68'} hover:text-white`}`}>
              <span className="text-[11px] tracking-[.18em] flex-none lining-nums">{nn(i)}</span>
              <b className="font-normal text-[15px]">{st[1]}</b>
            </button>
          ))}
        </div>
      </aside>
    </section>
  );
}
