'use client';
/* A search-bar menu (Location, Type): a pill button with a small label, and a dark list under it (or above it when there is no room).
   The wheel or a finger over the open list scrolls the list, never the page, and the list is never taller than the space it has.
   options: [{ group } | { v, label, side }]; value: the chosen v. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function SearchSelect({ label, shown, options, value, onPick, open, setOpen, alignRight = false, menuLabel }) {
  const wrap = useRef(null), menu = useRef(null), btn = useRef(null);
  const [up, setUp] = useState(false), [maxH, setMaxH] = useState(380);

  /* keep the list inside the screen (and inside any box that clips it) */
  useLayoutEffect(() => {
    if (!open) return;
    const fit = () => {
      let bottom = innerHeight;
      for (let p = wrap.current.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowY === 'hidden') bottom = Math.min(bottom, p.getBoundingClientRect().bottom);
      const r = btn.current.getBoundingClientRect(), below = bottom - r.bottom - 22, above = r.top - 96, u = below < 120 && above > below;
      setUp(u); setMaxH(Math.max(130, Math.min(380, u ? above : below)));
    };
    fit(); addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, [open]);

  /* wheel and touch scroll the list only */
  useEffect(() => {
    const m = menu.current;
    const stuck = dy => { const max = m.scrollHeight - m.clientHeight; return max <= 1 || (dy < 0 && m.scrollTop <= 0) || (dy > 0 && m.scrollTop >= max - 1); };
    const wheel = e => { e.stopPropagation(); if (stuck(e.deltaY)) e.preventDefault(); };
    let y0 = 0;
    const ts = e => { y0 = e.touches[0].clientY; e.stopPropagation(); };
    const tm = e => { const y = e.touches[0].clientY, dy = y0 - y; y0 = y; e.stopPropagation(); if (e.cancelable && stuck(dy)) e.preventDefault(); };
    m.addEventListener('wheel', wheel, { passive: false }); m.addEventListener('touchstart', ts, { passive: true }); m.addEventListener('touchmove', tm, { passive: false });
    return () => { m.removeEventListener('wheel', wheel); m.removeEventListener('touchstart', ts); m.removeEventListener('touchmove', tm); };
  }, []);

  /* opening puts the focus on the chosen option */
  useEffect(() => {
    if (!open) return;
    const opts = [...menu.current.querySelectorAll('[role=option]')];
    (opts.find(x => x.getAttribute('aria-checked') === 'true') || opts[0])?.focus({ preventScroll: true });
  }, [open]);

  const keys = e => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!d) return;
    e.preventDefault();
    const opts = [...menu.current.querySelectorAll('[role=option]')], i = opts.indexOf(document.activeElement);
    opts[(i + d + opts.length) % opts.length].focus();
  };

  return (
    <div ref={wrap} data-hsel className="relative flex-none max-[761px]:flex-[1_1_45%]">
      <button ref={btn} type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`relative flex flex-col items-start justify-center gap-px h-[54px] max-[761px]:h-[50px] max-[761px]:w-full pl-[22px] pr-[42px] rounded-full text-white text-left transition-colors duration-300 hover:bg-white/12 ${open ? 'bg-white/12' : ''}
          after:content-[''] after:absolute after:right-5 after:top-1/2 after:chev after:opacity-80 after:transition-transform after:duration-[350ms] after:ease-lux ${open ? 'after:rotate-[225deg] after:-mt-px' : 'after:rotate-45 after:-mt-[5px]'}`}>
        <small className="text-[9.5px] tracking-[.24em] uppercase opacity-72">{label}</small>
        <b className="font-normal text-[15px] whitespace-nowrap">{shown}</b>
      </button>
      <div ref={menu} role="listbox" aria-label={menuLabel || label} data-lenis-prevent onKeyDown={keys} style={{ maxHeight: maxH }}
        className={`hmenu absolute z-5 min-w-[250px] max-[761px]:min-w-0 max-[761px]:w-[calc(100vw-56px)] p-2 rounded-[18px] whitespace-nowrap bg-[rgba(12,22,40,.985)] border border-white/22 shadow-[0_30px_60px_-28px_rgba(0,0,0,.7)] text-left overflow-y-auto overscroll-contain
          ${alignRight ? 'left-0 max-[761px]:left-auto max-[761px]:right-0' : 'left-0'} ${up ? 'bottom-[calc(100%+12px)]' : 'top-[calc(100%+12px)]'}
          ${open ? 'opacity-100 visible translate-y-0 transition-[opacity,transform] duration-[250ms,400ms] ease-lux' : 'opacity-0 invisible -translate-y-1.5 transition-[opacity,transform,visibility] duration-[250ms,400ms,0s] delay-[0s,0s,250ms] ease-lux'}`}>
        {options.map((o, k) => o.group
          ? <div key={'g' + k} className="px-3.5 pt-2.5 pb-1.5 text-[9.5px] tracking-[.28em] uppercase text-brass-lt">{o.group}</div>
          : <button key={o.v} type="button" role="option" aria-checked={o.v === value} onClick={() => onPick(o.v)}
              className={`group flex justify-between items-baseline gap-[18px] w-full px-3.5 py-2.5 rounded-[10px] text-[15px] text-left transition-colors duration-200 focus-visible:outline-0
                ${o.v === value ? 'bg-[rgba(251,248,242,.94)] text-ink' : 'text-white hover:bg-white/10 focus-visible:bg-white/10'}`}>
              {o.label}{o.side !== undefined && <span className={`text-[10px] tracking-[.18em] uppercase whitespace-nowrap ${o.v === value ? 'opacity-75' : 'opacity-60'}`}>{o.side}</span>}
            </button>)}
      </div>
    </div>
  );
}
