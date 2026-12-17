'use client';
/* The gallery strip (old .ga): the chosen photo grows to full height in the middle; arrows, a click or a swipe move it. */
import { useEffect, useRef, useState } from 'react';
import { I, W, H2, K } from './ui';

export default function Gallery({ items }) {
  const [cur, setCur] = useState(1 % items.length), strip = useRef(null), figs = useRef([]), t = useRef(0), curR = useRef(cur);
  const n = items.length;

  /* centre photo i in the strip */
  const center = (i, smooth) => {
    const gs = strip.current, f = figs.current[i]; if (!gs || !f) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    gs.scrollTo({ left: f.offsetLeft - gs.offsetLeft + f.offsetWidth / 2 - gs.clientWidth / 2, behavior: smooth && !reduce ? 'smooth' : 'auto' });
  };
  const go = (i, smooth = true) => {
    i = (i + n) % n; curR.current = i; setCur(i); center(i, smooth);
    clearTimeout(t.current); if (smooth) t.current = setTimeout(() => center(i, true), 420);   /* again once the photo has finished growing */
  };

  useEffect(() => {
    const gs = strip.current; let touching = false, s2 = 0;
    go(curR.current, false);
    const again = () => go(curR.current, false);
    const onTouch = () => { touching = true; };
    /* after a swipe, the photo nearest the middle becomes the chosen one */
    const onScroll = () => { if (!touching) return; clearTimeout(s2); s2 = setTimeout(() => { touching = false; const m = gs.scrollLeft + gs.clientWidth / 2; let b = 0, bd = 1e9; figs.current.forEach((f, i) => { const d = Math.abs(f.offsetLeft - gs.offsetLeft + f.offsetWidth / 2 - m); if (d < bd) { bd = d; b = i; } }); curR.current = b; setCur(b); }, 140); };
    gs.addEventListener('touchstart', onTouch, { passive: true }); gs.addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', again); addEventListener('load', again);
    return () => { gs.removeEventListener('touchstart', onTouch); gs.removeEventListener('scroll', onScroll); removeEventListener('resize', again); removeEventListener('load', again); clearTimeout(s2); clearTimeout(t.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const AR = 'size-14 rounded-full border border-current grid place-items-center transition-[background-color,color] duration-300 hover:bg-ink hover:text-paper';
  return (
    <section id="gallery" className="bg-sand py-(--gap) overflow-hidden">
      <div className={`${W} flex justify-between items-end`}>
        <h2 className={H2}>The <em>gallery</em></h2>
        <div className="flex gap-2.5 max-[701px]:hidden">
          <button type="button" aria-label="Previous photo" onClick={() => go(cur - 1)} className={AR}><I k="l" /></button>
          <button type="button" aria-label="Next photo" onClick={() => go(cur + 1)} className={AR}><I k="r" /></button>
        </div>
      </div>
      <div ref={strip} data-lenis-prevent-touch className="flex gap-[clamp(12px,1.7vw,24px)] items-center overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-[calc(50vw-min(330px,40vw))] h-[clamp(300px,39vw,540px)] max-[701px]:h-[300px]">
        {items.map((g, i) => (
          <figure key={i} ref={e => { figs.current[i] = e; }} onClick={() => go(i)}
            className={`flex-none rounded-[6px] overflow-hidden snap-center transition-[width,height] duration-700 ease-lux cursor-pointer ${i === cur ? 'w-[min(660px,80vw)] h-full' : 'w-[min(380px,56vw)] h-[72%]'}`}>
            <img src={g.src} alt={g.alt} loading={g.lazy ? 'lazy' : undefined} className="size-full object-cover" />
          </figure>
        ))}
      </div>
      <div className="flex justify-between items-baseline gap-5 w-[min(660px,80vw)] mx-auto mt-5">
        <b className="font-display italic font-normal text-[clamp(24px,2.3vw,31px)] leading-[1.1]">{items[cur].cap}</b>
        <span className={`${K} text-ink-mid`}>{cur + 1} of {n}</span>
      </div>
    </section>
  );
}
