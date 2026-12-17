'use client';
/* Amenities, design A4 "pins on the building" (old .am): pins on an aerial photo, a card with the chosen place.
   It moves on by itself while on screen, until the visitor picks one; then the photo leans towards the pin. */
import { useEffect, useRef, useState } from 'react';
import { I, H2, K } from './ui';

export default function Amenities({ a }) {
  const items = a.items, n = items.length;
  const [cur, setCur] = useState(0), [ar, setAr] = useState(1.5), [look, setLook] = useState({ s: 1, ox: '50%', oy: '50%' }), [px, setPx] = useState(0);
  const sec = useRef(null), box = useRef(null), inn = useRef(null), im0 = useRef(null), list = useRef(null), btns = useRef([]), held = useRef(false), tm = useRef(0);

  const set = (i, user) => {
    const k = (i + n) % n, p = items[k], reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCur(k);
    if (user) { held.current = true; clearInterval(tm.current); if (!reduce && innerWidth > 760) setLook({ s: 1.12, ox: p.x + '%', oy: p.y + '%' }); }
    /* on narrow screens the photo is wider than the box: slide it so the pin stays in view */
    const w = inn.current.offsetWidth, ov = Math.max(0, (w - box.current.clientWidth) / 2);
    setPx(ov > 60 ? Math.max(-ov, Math.min(ov, (50 - p.x) / 100 * w)) : 0);
    const l = btns.current[k], lb = list.current;
    if (l && lb.scrollWidth > lb.clientWidth) lb.scrollTo({ left: l.offsetLeft - lb.clientWidth / 2 + l.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  const curR = useRef(0); curR.current = cur;

  useEffect(() => {
    const im = im0.current, fit = () => im.naturalWidth && setAr(im.naturalWidth / im.naturalHeight);
    if (im.complete) fit(); else im.addEventListener('load', fit);
    set(0);
    let io;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver(es => { clearInterval(tm.current); if (es[0].isIntersecting && !held.current) tm.current = setInterval(() => set(curR.current + 1), 4200); }, { threshold: .4 });
      io.observe(sec.current);
    }
    return () => { im.removeEventListener('load', fit); if (io) io.disconnect(); clearInterval(tm.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section ref={sec} id="amenities" data-dark className="relative h-[min(100svh,940px)] min-h-[760px] overflow-hidden isolate text-white bg-ink-deep max-[761px]:h-auto max-[761px]:min-h-0 max-[761px]:pb-[26px]">
      <div ref={box} className="absolute inset-0 -z-1 overflow-hidden [container-type:size] max-[761px]:relative max-[761px]:inset-auto max-[761px]:h-[560px]">
        <div ref={inn} style={{ '--ar': ar, '--s': look.s, '--px': px + 'px', transformOrigin: `${look.ox} ${look.oy}` }}
          className="absolute left-1/2 top-1/2 w-[max(100cqw,calc(100cqh*var(--ar)))] h-[max(100cqh,calc(100cqw/var(--ar)))] [transform:translate(calc(-50%_+_var(--px)),-50%)_scale(var(--s))] transition-transform duration-[1600ms] ease-lux motion-reduce:transition-none before:content-[''] before:absolute before:inset-[-20%] before:z-1 before:pointer-events-none before:bg-[linear-gradient(180deg,rgba(12,22,40,.86),transparent_40%,rgba(12,22,40,.4))]">
          <img ref={im0} src={a.img} alt={a.alt} className="block size-full object-cover" />
          {items.map((p, i) => (
            <button key={p.t} type="button" aria-pressed={i === cur} aria-label={p.t} onClick={() => set(i, true)} style={{ left: p.x + '%', top: p.y + '%' }}
              className="group absolute z-2 flex items-center gap-[11px] [transform:translate(-24px,-50%)_scale(calc(1/var(--s)))] origin-[24px_50%] transition-transform duration-[1600ms] ease-lux text-white motion-reduce:transition-none">
              <i className={`relative size-12 flex-none rounded-full grid place-items-center transition-[background-color,color] duration-[350ms] before:content-[''] before:absolute before:inset-0 before:rounded-full before:shadow-[0_0_0_0_rgba(251,248,242,.55)] before:animate-[amp_2.6s_infinite] motion-reduce:before:animate-none ${i === cur ? 'bg-[linear-gradient(130deg,#C9A877,#E9D3A8)] text-ink-deep' : 'bg-paper text-ink'}`}><I k={p.k} /></i>
              <span className={`px-4 py-[7px] rounded-full bg-[rgba(12,22,40,.68)] backdrop-blur-[10px] text-[15px] whitespace-nowrap ${i === cur ? '' : 'max-[761px]:hidden'}`}>{p.t}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="absolute z-3 left-gx top-[clamp(64px,8vw,96px)] pointer-events-none">
        <span className={`${K} text-[#E9D3A8]`}>Amenities</span>
        <h2 className={`${H2} mt-3`}>Find your <em>place.</em></h2>
      </div>
      <div aria-live="polite" className="absolute z-4 right-gx bottom-[clamp(24px,5vw,60px)] w-[360px] rounded-[24px] overflow-hidden bg-paper text-ink shadow-[0_40px_80px_-30px_#000] max-[761px]:relative max-[761px]:right-auto max-[761px]:bottom-auto max-[761px]:w-auto max-[761px]:-mt-16 max-[761px]:mx-gx">
        <div className="relative h-[216px] overflow-hidden max-[761px]:h-[200px]">
          {items.map((p, i) => <img key={i} src={p.img} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover transition-opacity duration-[600ms] ${i === cur ? 'opacity-100' : 'opacity-0'}`} />)}
        </div>
        <div className="px-6 pt-5 pb-[22px] grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 items-center">
          <b className="font-display font-normal text-[32px] leading-[1.1]">{items[cur].t}</b>
          <p className="col-start-1 text-ink-mid text-[15.5px]">{items[cur].p}</p>
          <button type="button" aria-label="Next amenity" onClick={() => set(cur + 1, true)} className="row-start-1 row-end-3 col-start-2 size-[50px] rounded-full border border-line grid place-items-center transition-[background-color,color] duration-300 hover:bg-ink hover:text-paper"><I k="r" /></button>
        </div>
      </div>
      <div ref={list} role="group" aria-label="Amenities" className="hidden max-[761px]:flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-4 px-gx">
        {items.map((p, i) => <button key={p.t} ref={e => { btns.current[i] = e; }} type="button" aria-pressed={i === cur} onClick={() => set(i, true)} className="flex-none h-[46px] px-[18px] rounded-full border border-white/30 text-[15px] aria-pressed:bg-paper aria-pressed:text-ink">{p.t}</button>)}
      </div>
      <p className="absolute z-3 left-gx bottom-[clamp(24px,5vw,60px)] max-w-[24em] text-[13px] text-[rgba(251,248,242,.75)] max-[761px]:static max-[761px]:pt-4 max-[761px]:px-gx">Amenities as seen in the developer’s images; to be confirmed against the brochure.</p>
    </section>
  );
}
