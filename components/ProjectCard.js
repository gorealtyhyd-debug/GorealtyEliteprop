'use client';
/* GoRealty project card (design B3 "paper and sand"): photo carousel on top, details below on a soft paper, sand and brass blur.
   Used on the home rows and the Apartments and Villas pages.
   cardItem(row, type, n) (lib/cards.js) turns a row of lib/listings.js into a card object; <ProjectCard card={...} /> draws it.
   pre: start hidden and rise in when scrolled into view; eager: load the first photo straight away. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { waLink } from '@/lib/cards';
export { cardItem, cardGrid, waLink } from '@/lib/cards';

export default function ProjectCard({ card: c, pre = false, eager = false, delay = 0, id, className = '' }) {
  const router = useRouter();
  const [i, setI] = useState(0), [shown, setShown] = useState(!pre);
  const ref = useRef(null), x0 = useRef(null), swiped = useRef(0);
  const n = c.im.length, set = k => setI(((k % n) + n) % n);
  const dated = /\d{4}/.test(c.poss);
  const chips = [c.size && `${c.size} sq ft`, c.poss && (dated ? `Completion ${c.poss}` : c.poss)].filter(Boolean);

  useEffect(() => {
    if (!pre || matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(true); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }), { rootMargin: '0px 0px -6% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [pre]);

  /* the whole card opens the project page; a swipe on the photos does not */
  const open = e => {
    if (!c.page || e.target.closest('a,button') || Date.now() - swiped.current < 400) return;
    if (e.ctrlKey || e.metaKey) window.open(c.page, '_blank', 'noopener'); else router.push(c.page);
  };
  const stop = e => { e.preventDefault(); e.stopPropagation(); };

  return (
    <article ref={ref} id={id} onClick={open} style={{ transitionDelay: shown && delay ? delay + 'ms' : undefined }}
      className={`group/gc @container relative min-w-0 flex flex-col rounded-[22px] overflow-hidden isolate bg-paper text-ink border border-line shadow-[0_30px_60px_-44px_rgba(12,22,40,.55)]
        transition-[transform,box-shadow,opacity] duration-[600ms] ease-lux hover:-translate-y-1 hover:shadow-[0_40px_70px_-40px_rgba(12,22,40,.6)]
        ${shown ? '' : 'opacity-0 translate-y-[22px]'} ${c.page ? 'cursor-pointer' : ''} ${className}`}>
      {/* photo */}
      <div className="relative flex-none aspect-[4/3.45] overflow-hidden bg-sand">
        <div tabIndex={n > 1 ? 0 : undefined} role={n > 1 ? 'region' : undefined} aria-roledescription={n > 1 ? 'carousel' : undefined} aria-label={n > 1 ? 'Photos of ' + c.n : undefined}
          className="peer absolute inset-0 overflow-hidden touch-pan-y select-none -outline-offset-[3px]"
          onPointerDown={e => { x0.current = e.clientX; }}
          onPointerUp={e => { if (x0.current === null || n < 2) return; const dx = e.clientX - x0.current; x0.current = null; if (Math.abs(dx) > 10) swiped.current = Date.now(); if (Math.abs(dx) > 36) set(i + (dx < 0 ? 1 : -1)); }}
          onPointerCancel={() => { x0.current = null; }}
          onKeyDown={e => { if (e.key === 'ArrowRight') set(i + 1); if (e.key === 'ArrowLeft') set(i - 1); if (e.key === 'Enter' && c.page && e.target === e.currentTarget) router.push(c.page); }}>
          <div className="flex h-full transition-transform duration-[600ms] ease-lux" style={{ transform: `translateX(${-100 * i}%)` }}>
            {c.im.map((s, j) => (
              <div key={j} className="flex-none w-full h-full">
                <img src={s} alt={j ? '' : c.n} loading={eager && !j ? 'eager' : 'lazy'} decoding="async" draggable="false" className="w-full h-full object-cover pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
        {!c.own && <span className="absolute left-3 top-3 z-4 text-[8px] tracking-[.16em] uppercase text-white bg-[rgba(12,22,40,.55)] px-2 py-1 rounded-full backdrop-blur-[6px] whitespace-nowrap">Representative image</span>}
        {n > 1 && <>
          <div className="absolute right-3 top-3.5 z-4 flex gap-1.5 items-center">
            {c.im.map((_, j) => <button key={j} type="button" aria-label={`Photo ${j + 1} of ${n}`} onClick={e => { stop(e); set(j); }}
              className={`h-1.5 rounded-md p-0 shadow-[0_0_6px_rgba(0,0,0,.35)] transition-[width,background-color] duration-[350ms] ease-lux ${j === i ? 'w-[18px] bg-white' : 'w-1.5 bg-white/60'}`} />)}
          </div>
          {[['left-2.5', -1, 'Previous photo', '‹'], ['right-2.5', 1, 'Next photo', '›']].map(([pos, d, label, ch]) => (
            <button key={d} type="button" aria-label={label} onClick={e => { stop(e); set(i + d); }}
              className={`absolute ${pos} top-1/2 z-4 size-[30px] -mt-[15px] rounded-full grid place-items-center bg-[rgba(251,248,242,.92)] text-ink text-[16px] leading-none shadow-[0_8px_18px_-10px_rgba(12,22,40,.6)]
                opacity-0 transition-[opacity,transform] duration-300 hover:scale-[1.08] group-hover/gc:opacity-100 peer-focus-visible:opacity-100 touch:opacity-100`}>{ch}</button>
          ))}
        </>}
      </div>
      {/* details */}
      <div className="relative flex-1 flex flex-col px-[18px] py-4 @max-[301px]:p-[13px] z-1">
        <div aria-hidden="true" className="absolute inset-0 -z-1 overflow-hidden bg-paper
          before:content-[''] before:absolute before:rounded-full before:blur-[34px] before:w-[80%] before:h-[120%] before:-left-[25%] before:-top-[40%] before:bg-[rgba(232,222,205,.95)]
          after:content-[''] after:absolute after:rounded-full after:blur-[34px] after:w-[70%] after:h-[110%] after:-right-[25%] after:-bottom-[50%] after:bg-[rgba(201,168,119,.35)]" />
        <h3 title={c.n} className="font-display font-normal text-[25px] @max-[301px]:text-[21px] leading-[1.1] whitespace-nowrap overflow-hidden text-ellipsis pb-[.16em] -mb-[.16em]">
          {c.page ? <Link href={c.page}>{c.n}</Link> : c.n}
        </h3>
        {c.by && <p title={c.by} className="mt-1 text-[9.5px] tracking-[.2em] uppercase text-ink-mid whitespace-nowrap overflow-hidden text-ellipsis">{c.by}</p>}
        <p className="mt-[9px] text-[12.5px] @max-[301px]:text-[11.5px] leading-[1.35]">{c.cfg || 'Configuration on request'}</p>
        {chips.length > 0 && <div className="flex flex-wrap gap-[5px] mt-[9px]">{chips.map(t => <span key={t} className="text-[11px] @max-[301px]:text-[10px] px-[9px] @max-[301px]:px-[7px] py-[3px] @max-[301px]:py-0.5 rounded-full border border-[rgba(21,35,61,.25)] whitespace-nowrap">{t}</span>)}</div>}
        <div className="flex justify-between items-center gap-2 mt-3 pt-3 border-t border-line">
          <span className="min-w-0 text-[9px] tracking-[.12em] uppercase text-ink-mid whitespace-nowrap overflow-hidden text-ellipsis before:content-[''] before:inline-block before:size-[5px] before:rounded-full before:bg-rera before:mr-1.5 before:align-middle">
            {c.reg ? 'RERA ' + c.reg : c.rera ? 'RERA registered' : 'RERA on request'}
          </span>
          {(() => {
            const cls = 'flex-none inline-flex items-center gap-2 h-8 pl-3.5 pr-[5px] rounded-full bg-ink text-paper text-[10px] tracking-[.18em] uppercase transition-colors duration-300 hover:bg-ink-deep @max-[301px]:h-7 @max-[301px]:pl-[11px] @max-[301px]:pr-1 @max-[301px]:text-[9px] @max-[241px]:p-0 @max-[241px]:w-7 @max-[241px]:justify-center @max-[241px]:text-[0px] @max-[241px]:gap-0';
            const arrow = <i className="size-6 @max-[301px]:size-5 rounded-full grid place-items-center not-italic bg-paper text-ink">→</i>;
            return c.page
              ? <Link className={cls} href={c.page} aria-label={'Explore ' + c.n}>Explore{arrow}</Link>
              : <a className={cls} href={waLink(`Hello GoRealty, I would like details of ${c.n}.`)} target="_blank" rel="noopener" aria-label={`Explore ${c.n}: ask on WhatsApp`}>Explore{arrow}</a>;
          })()}
        </div>
      </div>
    </article>
  );
}
