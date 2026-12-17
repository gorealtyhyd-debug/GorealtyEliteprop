'use client';
/* Hero search: Location and Type menus; no suggestion list while typing.
   On Search, a project whose name matches (allowing small spelling mistakes) opens its page directly;
   anything else (a builder, locality, "3 BHK") opens the Apartments or Villas page with that search. */
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import D from '@/lib/listings';

const LOC = { hyd: 'Hyderabad', blr: 'Bangalore', pun: 'Pune', che: 'Chennai', dxb: 'Dubai' };
const MENUS = {
  loc: { label: 'Location', aria: 'Location', opts: [['India'], ['hyd', 'Hyderabad, Telangana', 'Live'], ['blr', 'Bangalore, Karnataka', 'On request'], ['pun', 'Pune, Maharashtra', 'Coming soon'], ['che', 'Chennai, Tamil Nadu', 'Coming soon'], ['United Arab Emirates'], ['dxb', 'Dubai', 'On request']] },
  type: { label: 'Type', aria: 'Property type', opts: [['all', 'All'], ['apartments', 'Apartments'], ['villas', 'Villas']] },
};

/* spelling-tolerant name match */
const norm = s => s.toLowerCase().replace(/[—–-]/g, ' ').replace(/[^a-z0-9 ]/g, '').replace(/\b(by|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
const lev = (a, b) => { const m = a.length, n = b.length, d = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= n; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[n]; };
const score = (qq, name) => {
  const n = norm(name); if (!qq) return 0; if (n === qq) return 1;
  const words = n.split(' '); let best = 1 - lev(qq, n) / Math.max(qq.length, n.length);
  for (let k = 1; k <= words.length; k++) for (let s = 0; s + k <= words.length; s++) { const part = words.slice(s, s + k).join(' '); best = Math.max(best, (1 - lev(qq, part) / Math.max(qq.length, part.length)) * (part.length >= 4 ? .98 : .8)); }
  return best;
};

export default function HeroSearch() {
  const router = useRouter();
  const [val, setVal] = useState({ loc: 'hyd', type: 'all' }), [open, setOpen] = useState(null), [note, setNote] = useState('');
  const [fit, setFit] = useState({ loc: { up: false, mh: null }, type: { up: false, mh: null } });
  const form = useRef(null), q = useRef(null), sels = { loc: useRef(null), type: useRef(null) };

  /* close on a click elsewhere or Escape */
  useEffect(() => {
    const click = e => { if (form.current && !form.current.contains(e.target)) setOpen(null); };
    const key = e => { if (e.key === 'Escape') setOpen(null); };
    addEventListener('click', click); addEventListener('keydown', key);
    return () => { removeEventListener('click', click); removeEventListener('keydown', key); };
  }, []);

  /* the wheel or a finger over an open menu scrolls the menu, never the page */
  useEffect(() => {
    const offs = Object.values(sels).map(r => {
      const menu = r.current.querySelector('[role=listbox]');
      const stuck = dy => { const max = menu.scrollHeight - menu.clientHeight; return max <= 1 || (dy < 0 && menu.scrollTop <= 0) || (dy > 0 && menu.scrollTop >= max - 1); };
      let y0 = 0;
      const wheel = e => { e.stopPropagation(); if (stuck(e.deltaY)) e.preventDefault(); };
      const ts = e => { y0 = e.touches[0].clientY; e.stopPropagation(); };
      const tm = e => { const y = e.touches[0].clientY, dy = y0 - y; y0 = y; e.stopPropagation(); if (e.cancelable && stuck(dy)) e.preventDefault(); };
      menu.addEventListener('wheel', wheel, { passive: false }); menu.addEventListener('touchstart', ts, { passive: true }); menu.addEventListener('touchmove', tm, { passive: false });
      return () => { menu.removeEventListener('wheel', wheel); menu.removeEventListener('touchstart', ts); menu.removeEventListener('touchmove', tm); };
    });
    return () => offs.forEach(f => f());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* an open menu is never taller than the space it has; it opens upwards when there is more room above */
  useEffect(() => {
    if (!open) return;
    const place = () => {
      const sel = sels[open].current, btn = sel.firstElementChild;
      let bottom = innerHeight;
      for (let p = sel.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowY === 'hidden') bottom = Math.min(bottom, p.getBoundingClientRect().bottom);
      const r = btn.getBoundingClientRect(), below = bottom - r.bottom - 22, above = r.top - 96, up = below < 120 && above > below;
      setFit(f => ({ ...f, [open]: { up, mh: Math.max(130, Math.min(380, up ? above : below)) } }));
    };
    place();
    (sels[open].current.querySelector('[aria-checked="true"]') || sels[open].current.querySelector('[role=option]')).focus({ preventScroll: true });
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const pick = (k, v) => { setVal(s => ({ ...s, [k]: v })); setOpen(null); setNote(''); sels[k].current.firstElementChild.focus(); };
  const arrows = (e, k) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const opts = [...sels[k].current.querySelectorAll('[role=option]')], i = opts.indexOf(e.currentTarget);
    opts[(i + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length].focus();
  };

  const page = t => '/' + (t === 'villas' ? 'villas' : 'apartments');
  const submit = e => {
    e.preventDefault(); setOpen(null);
    const raw = q.current.value.trim(), { loc, type } = val;
    if (loc !== 'hyd') { setNote(loc); return; }
    if (!raw) { router.push(page(type)); return; }
    const pool = [...(type !== 'villas' ? D.apartments.map(r => ({ n: r[0], t: 'apartments' })) : []), ...(type !== 'apartments' ? D.villas.map(r => ({ n: r[0], t: 'villas' })) : [])];
    const qq = norm(raw); let hit = null, hs = 0;
    if (!/\d\s*bhk/i.test(raw)) pool.forEach(p => { const s = score(qq, p.n); if (s > hs) { hs = s; hit = p; } });
    if (hit && hs >= .78) {
      const pg = (D.pages || {})[hit.n];
      router.push(pg ? '/' + pg : page(hit.t) + '?q=' + encodeURIComponent(hit.n));
      return;
    }
    router.push(page(type) + '?q=' + encodeURIComponent(raw));
  };

  const Sel = ({ k, second }) => {
    const m = MENUS[k], isOpen = open === k, f = fit[k];
    const shown = k === 'loc' ? LOC[val.loc] : m.opts.find(o => o[0] === val.type)[1];
    return (
      <div ref={sels[k]} className="relative flex-none max-[761px]:flex-[1_1_45%]">
        <button type="button" aria-haspopup="listbox" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : k)}
          className={`flex flex-col items-start gap-px h-[54px] justify-center pl-[22px] pr-10 rounded-full text-white text-left transition-[background-color] duration-300 hover:bg-white/12 max-[761px]:w-full max-[761px]:h-[50px]
            after:content-[''] after:absolute after:right-5 after:top-1/2 after:size-1.5 after:border-r-[1.3px] after:border-b-[1.3px] after:border-current after:opacity-80 after:transition-transform after:duration-[350ms] after:ease-lux
            ${isOpen ? 'bg-white/12 after:rotate-[225deg] after:-mt-px' : 'after:rotate-45 after:-mt-[5px]'}`}>
          <small className="text-[9.5px] tracking-[.24em] uppercase opacity-[.72]">{m.label}</small>
          <b className="font-normal text-[15px] whitespace-nowrap">{shown}</b>
        </button>
        <div role="listbox" aria-label={m.aria} data-lenis-prevent style={f.mh ? { maxHeight: f.mh } : undefined}
          className={`absolute left-0 z-5 min-w-[250px] p-2 rounded-[18px] bg-[rgba(12,22,40,.97)] border border-white/22 backdrop-blur-[24px] backdrop-saturate-150 shadow-[0_30px_60px_-28px_rgba(0,0,0,.7)] text-left
            whitespace-nowrap overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:rgba(201,168,119,.7)_transparent] max-[761px]:min-w-0 max-[761px]:w-[calc(100vw-56px)]
            ${second ? 'max-[761px]:left-auto max-[761px]:right-0' : ''} ${f.up ? 'bottom-[calc(100%+12px)]' : 'top-[calc(100%+12px)]'}
            ${isOpen ? 'opacity-100 visible translate-y-0 transition-[opacity,translate] duration-[250ms,400ms] ease-lux' : 'opacity-0 invisible -translate-y-1.5 transition-[opacity,translate,visibility] duration-[250ms,400ms,0s] delay-[0s,0s,250ms] ease-lux'}`}>
          {m.opts.map(o => o.length === 1
            ? <div key={o[0]} className="px-3.5 pt-2.5 pb-1.5 text-[9.5px] tracking-[.28em] uppercase text-brass-lt">{o[0]}</div>
            : (() => {
              const on = val[k] === o[0];
              return (
                <button key={o[0]} type="button" role="option" aria-checked={on} onClick={() => pick(k, o[0])} onKeyDown={e => arrows(e, k)}
                  className={`flex justify-between items-baseline gap-[18px] w-full px-3.5 py-2.5 rounded-[10px] text-[15px] text-left transition-[background-color] duration-200 focus-visible:outline-none
                    ${on ? 'bg-[rgba(251,248,242,.94)] text-ink' : 'text-white hover:bg-white/10 focus-visible:bg-white/10'}`}>
                  {o[1]}{o[2] && <span className={`text-[10px] tracking-[.18em] uppercase whitespace-nowrap ${on ? 'opacity-75' : 'opacity-60'}`}>{o[2]}</span>}
                </button>
              );
            })())}
        </div>
      </div>
    );
  };

  const sep = <span aria-hidden="true" className="flex-none w-px h-[30px] bg-white/24 mx-1.5 max-[761px]:hidden" />;
  const desk = note === 'pun' || note === 'che';
  return (
    <>
      <form ref={form} data-hin role="search" autoComplete="off" onSubmit={submit}
        className="relative flex items-center w-full max-w-[880px] mt-[38px] rounded-full p-2 text-white home-glass border [--hg-bg:rgba(255,255,255,.07)] [--hg-bd:rgba(255,255,255,.24)] focus-within:[--hg-bd:rgba(255,255,255,.6)] max-[761px]:flex-wrap max-[761px]:rounded-3xl">
        {Sel({ k: 'loc' })}
        {sep}
        {Sel({ k: 'type', second: true })}
        {sep}
        <label className="flex-1 min-w-0 flex items-center gap-3 pl-4 max-[761px]:basis-full max-[761px]:pt-1 max-[761px]:pb-1 max-[761px]:pr-2.5 max-[761px]:pl-3.5 max-[761px]:mt-1 max-[761px]:border-t max-[761px]:border-white/16">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-[19px] flex-none opacity-85"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input ref={q} name="q" type="search" placeholder="Search by project, locality, builder or 3 BHK" aria-label="Search by project, locality, builder or BHK"
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-white text-[16.5px] font-light py-3 placeholder:text-white/72 [&::-webkit-search-cancel-button]:hidden" />
        </label>
        <button type="submit"
          className="relative overflow-hidden flex-none inline-flex items-center gap-2.5 h-[54px] px-7 rounded-full bg-paper text-ink text-[12px] tracking-[.2em] uppercase transition-[background-color] duration-300 hover:bg-white max-[761px]:h-[46px] max-[761px]:px-5
            after:content-[''] after:absolute after:inset-y-0 after:-left-[60%] after:w-[40%] after:bg-[linear-gradient(100deg,transparent,rgba(169,139,93,.45),transparent)] after:animate-[goShimmer_2.6s_ease-in-out_infinite] motion-reduce:after:hidden">Search</button>
      </form>
      <p aria-live="polite" className="w-full max-w-[880px] mt-3.5 min-h-[22px] text-[14px] text-white/86 text-center [&_a]:underline [&_a]:underline-offset-[3px]">
        {note && (desk
          ? <>Projects in {LOC[note]} are coming soon. <a href="#enquire">Tell us what you need</a> and we will keep you posted.</>
          : <>Projects in {LOC[note]} are shared on request. <a href="#enquire">Speak to our {LOC[note]} desk</a>.</>)}
      </p>
    </>
  );
}
