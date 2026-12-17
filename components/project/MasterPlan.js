'use client';
/* Master plan (old .mp): the site plan with zoom (buttons, pinch, wheel-free drag) and full screen.
   CINQ adds numbered pins and a list: choosing a tower zooms to it and shows its homes. Brochure pages show the plan alone. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { I, W, H2, K, NOTE, MPH, MPH_P } from './ui';

export default function MasterPlan({ m }) {
  const pins = m.kind === 'pins', items = pins ? m.items : [];
  const box = useRef(null), inn = useRef(null), v = useRef({ s: 1, x: .5, y: .5 }), pts = useRef(new Map()), moved = useRef(0), pinch = useRef(null);
  const [cur, setCur] = useState(-1), [zoomed, setZoomed] = useState(false), [grab, setGrab] = useState(false);

  /* keep the plan inside the box, then move it there */
  const draw = useCallback(() => {
    const b = box.current, el = inn.current; if (!b || !el) return;
    const V = v.current, w = el.offsetWidth, h = el.offsetHeight, BW = b.clientWidth, BH = b.clientHeight;
    const lim = (c, a, bb) => { const k = bb / 2 / (a * V.s); return k >= .5 ? .5 : Math.max(k, Math.min(1 - k, c)); };
    V.x = lim(V.x, w, BW); V.y = lim(V.y, h, BH);
    el.style.setProperty('--s', V.s); el.style.transform = `translate(${BW / 2 - V.x * w * V.s}px,${BH / 2 - V.y * h * V.s}px) scale(${V.s})`;
    setZoomed(V.s > 1.02);
  }, []);
  const pick = i => {
    const c = cur === i ? -1 : i, it = items[c]; setCur(c);
    Object.assign(v.current, it ? { s: it.z, x: it.x, y: it.y } : { s: 1, x: .5, y: .5 }); draw();
    return c;
  };
  /* a choice in the list on a narrow screen: bring the plan into view */
  const pickFromList = i => {
    const c = pick(i), q = box.current.getBoundingClientRect();
    if (c >= 0 && innerWidth <= 1080 && (q.top < 60 || q.bottom > innerHeight)) {
      const top = scrollY + q.top - 84, l = window.__lenis;
      if (l) l.scrollTo(top); else scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };
  const zoom = d => { const V = v.current; V.s = Math.max(1, Math.min(4, V.s * (d > 0 ? 1.5 : 1 / 1.5))); draw(); };
  const full = () => document.fullscreenElement ? document.exitFullscreen() : box.current.requestFullscreen && box.current.requestFullscreen();

  useEffect(() => {
    const b = box.current, P = pts.current, V = v.current;
    const down = e => { if (e.target.closest('[data-ui]')) { moved.current = 0; return; } P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) moved.current = 0; if (P.size === 2) { const [a, c] = [...P.values()]; pinch.current = { d: Math.hypot(a[0] - c[0], a[1] - c[1]), s: V.s }; moved.current = 99; } };
    const move = e => { const o = P.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; P.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch.current && P.size === 2) { setGrab(true); const [a, c] = [...P.values()]; V.s = Math.max(1, Math.min(4, pinch.current.s * Math.hypot(a[0] - c[0], a[1] - c[1]) / pinch.current.d)); draw(); }
      else if (P.size === 1) { moved.current += Math.abs(dx) + Math.abs(dy); if (V.s > 1.02 && moved.current > 8) { setGrab(true); const el = inn.current; V.x -= dx / (el.offsetWidth * V.s); V.y -= dy / (el.offsetHeight * V.s); draw(); } } };
    const up = e => { P.delete(e.pointerId); if (P.size < 2) pinch.current = null; if (!P.size) setGrab(false); };
    /* a drag is not a click on a pin */
    const click = e => { if (moved.current > 8) { e.stopPropagation(); e.preventDefault(); } };
    const touch = e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); };
    const fs = () => setTimeout(draw, 80);
    b.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    b.addEventListener('click', click, true); b.addEventListener('touchstart', touch, { passive: false }); addEventListener('resize', draw); document.addEventListener('fullscreenchange', fs);
    draw();
    return () => { b.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); b.removeEventListener('click', click, true); b.removeEventListener('touchstart', touch); removeEventListener('resize', draw); document.removeEventListener('fullscreenchange', fs); };
  }, [draw]);

  const CTL = 'h-[46px] min-w-[46px] rounded-full grid place-items-center text-ink bg-[rgba(251,248,242,.88)] border border-[rgba(21,35,61,.16)] shadow-[0_12px_26px_-14px_rgba(12,22,40,.5)]';
  const PIN = 'absolute size-11 -mt-[22px] -ml-[22px] rounded-full grid place-items-center font-display text-[25px] leading-none [font-feature-settings:"lnum"_1] border-2 border-white shadow-[0_12px_22px_-8px_rgba(12,22,40,.6)] [transform:scale(calc(1/var(--s)))] transition-[background-color,color,opacity,transform] duration-[300ms,300ms,400ms,1000ms] ease-lux hover:bg-[linear-gradient(130deg,#C9A877,#E9D3A8)] hover:text-ink-deep max-[701px]:size-8 max-[701px]:-mt-4 max-[701px]:-ml-4 max-[701px]:text-[19px] max-[701px]:after:content-[""] max-[701px]:after:absolute max-[701px]:after:-inset-[7px] max-[701px]:after:rounded-full motion-reduce:transition-none';
  const pinLook = (it, on) => on ? 'bg-[linear-gradient(130deg,#C9A877,#E9D3A8)] text-ink-deep' : it.n ? 'bg-ink text-paper' : 'bg-paper text-ink';
  const icon = it => it.n || <I k={it.k} className="size-5 max-[701px]:size-4" />;

  const plan = (
    <div ref={box} className={`relative overflow-hidden rounded-[30px] bg-white select-none isolate [&:fullscreen]:rounded-none [&:fullscreen]:w-screen [&:fullscreen]:h-screen [&:fullscreen]:aspect-auto max-[701px]:-mx-gx max-[701px]:rounded-none
      ${pins ? 'aspect-[1200/903]' : 'aspect-[16/10]'} ${zoomed ? 'cursor-grab touch-none' : 'touch-pan-y'} ${grab ? 'cursor-grabbing' : ''}`}>
      <div ref={inn} style={pins ? undefined : { aspectRatio: `${m.w}/${m.h}` }}
        className={`[--s:1] absolute left-0 top-0 w-full origin-top-left motion-reduce:transition-none ${pins ? 'aspect-[1200/903]' : ''} ${grab ? 'transition-none [&>*]:transition-none' : 'transition-transform duration-1000 ease-lux'}`}>
        <img src={m.img} width={m.w} height={m.h} loading="lazy" decoding="async" draggable="false" alt={m.alt} className={`w-full h-full block pointer-events-none ${pins ? '' : 'object-contain'}`} />
        {items.map((it, i) => [it.at, it.at2].filter(Boolean).map((at, k) => (
          <button key={`${i}-${k}`} type="button" aria-pressed={cur === i} aria-label={it.t} style={at} onClick={() => pick(i)} className={`${PIN} ${pinLook(it, cur === i)}`}>{icon(it)}</button>
        )))}
        {items.map((it, i) => (it.homes || []).map(h => (
          <span key={`${i}${h.l}`} style={h.at} className={`absolute pl-[9px] pr-[11px] py-1 rounded-full bg-paper text-ink text-[14px] leading-[1.35] whitespace-nowrap shadow-[0_8px_18px_-8px_rgba(12,22,40,.5)] [transform:translate(-50%,-50%)_scale(calc(1/var(--s)))] pointer-events-none transition-[opacity,transform] duration-[500ms,1000ms] delay-[200ms,0ms] ease-lux max-[701px]:text-[12.5px] max-[701px]:px-2 max-[701px]:py-[3px] motion-reduce:transition-none ${cur === i ? 'opacity-100' : 'opacity-0'}`}>
            <b className="font-display font-medium text-[18px] text-[#80653A] mr-[7px] max-[701px]:text-[15px] max-[701px]:mr-1">{h.l}</b>{h.sft} sft
          </span>
        )))}
      </div>
      <div data-ui className="absolute right-4 bottom-4 flex gap-2 max-[701px]:right-3 max-[701px]:bottom-3">
        <button type="button" aria-label="Zoom in" onClick={() => zoom(1)} className={CTL}><I k="plus" /></button>
        <button type="button" aria-label="Zoom out" onClick={() => zoom(-1)} className={CTL}><I k="minus" /></button>
        <button type="button" aria-label="Full screen" onClick={full} className={CTL}><I k="full" /></button>
      </div>
      <button data-ui type="button" onClick={() => pick(cur < 0 ? -1 : cur)} className={`${CTL} absolute left-4 bottom-4 px-5 text-[14.5px] transition-[opacity,visibility] duration-300 max-[701px]:left-3 max-[701px]:bottom-3 ${zoomed ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>Whole plan</button>
    </div>
  );

  return (
    <section id="master" className="bg-paper-2 py-(--gap)">
      <div className={W}>
        <div className={MPH}>
          <div><span className={`${K} text-ink-mid`}>Master plan</span><h2 className={`${H2} mt-3`}>{pins ? <>Five towers, <em>one garden.</em></> : <>The whole <em>site.</em></>}</h2></div>
          <p className={MPH_P}>{pins ? 'Choose a tower to see its four homes on each floor, with the size and the side they face.' : 'Drag to move, use + and − to zoom, or open it full screen.'}</p>
        </div>
        {pins ? (
          <div className="grid grid-cols-[minmax(0,1fr)_372px] gap-[clamp(24px,3vw,48px)] items-start max-[1081px]:grid-cols-1">
            {plan}
            <div className="max-[1081px]:columns-2 max-[1081px]:gap-x-10 max-[701px]:columns-1">
              {items.map((it, i) => (
                <div key={it.t} className={`border-t border-line last:border-b max-[1081px]:break-inside-avoid max-[1081px]:not-last:border-b-0`}>
                  <button type="button" aria-expanded={cur === i} onClick={() => pickFromList(i)} className="w-full min-h-[60px] flex items-center gap-4 text-left">
                    <i className={`flex-none size-9 rounded-full grid place-items-center not-italic font-display text-[21px] leading-none [font-feature-settings:"lnum"_1] transition-[background-color,color] duration-300 ${cur === i ? 'bg-[linear-gradient(130deg,#C9A877,#E9D3A8)] text-ink-deep border border-transparent' : it.n ? 'bg-ink text-paper' : 'text-ink border border-line'}`}>{it.n || <I k={it.k} className="size-[18px]" />}</i>
                    <span className="font-display text-[25px] leading-[1.1] flex-1">{it.t}</span>
                    {it.range && <small className="text-[13.5px] text-ink-mid whitespace-nowrap">{it.range}</small>}
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-[550ms] ease-lux motion-reduce:transition-none ${cur === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className={`overflow-hidden min-h-0 transition-[visibility] duration-500 ${cur === i ? 'visible' : 'invisible'}`}>
                      {it.homes
                        ? <ul className="pl-[52px] pb-[18px]">{it.homes.map(h => <li key={h.l} className="grid grid-cols-[26px_1fr_auto] items-baseline py-[7px] text-[15.5px]"><b className="font-display font-medium text-[20px] text-[#80653A]">{h.l}</b><span className="text-ink-mid">{h.face}</span><em className="not-italic">{h.sft} sft</em></li>)}</ul>
                        : <p className="pl-[52px] pb-[18px] text-ink-mid">{it.p}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : plan}
        <p className={`${NOTE} text-ink-mid mt-[22px]`}>{pins ? 'Developer’s master plan, 4 BHK homes only. Sizes are read from the plan; please confirm them with our team before booking.' : 'Developer’s master plan, from the brochure.'}</p>
      </div>
    </section>
  );
}
