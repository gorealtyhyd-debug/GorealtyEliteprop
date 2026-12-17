'use client';
/* Phone and tablet menu (design M3): paper rows with sand icon chips, Projects opens into Apartments and Villas, navy contact block. */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { openEnquireModal } from './EnquireModal';

const I = ({ d, className = 'size-[18px]', children }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`ico ${className}`}>{d ? <path d={d} /> : children}</svg>
);
const CV = 'm9 5 7 7-7 7';

export default function MobileMenu({ open, onClose, home, current }) {
  const [pj, setPj] = useState(true);
  const h = id => (home ? '#' : '/#') + id;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const l = window.__lenis; if (l) open ? l.stop() : l.start();
    if (!open) return;
    const key = e => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, onClose]);

  const row = 'flex items-center gap-3.5 w-[calc(100%+20px)] py-[13px] px-2.5 -mx-2.5 border-b border-[rgba(21,35,61,.12)] text-left transition-colors duration-300 active:bg-paper-2';
  const chip = 'size-9 rounded-full grid place-items-center bg-sand text-ink flex-none transition-colors duration-300';
  const label = 'flex-1 font-display font-normal text-[24px] leading-none';
  const Row = ({ href, icon, children, page }) => {
    const A = page ? Link : 'a';
    return (
      <A href={href} onClick={onClose} className={`${row} ${current === page ? 'bg-paper-2 shadow-[inset_3px_0_0_var(--color-brass)]' : ''}`}>
        <span className={`${chip} ${current === page && page ? 'bg-ink! text-paper!' : ''}`}>{icon}</span><b className={label}>{children}</b>
        <span className="text-ink-soft"><I d={CV} /></span>
      </A>
    );
  };
  const Sub = ({ k, icon, children, note }) => (
    <Link href={'/' + k} onClick={onClose} className={`flex items-center gap-2.5 py-[11px] pl-[52px] text-[14px] border-b border-[rgba(21,35,61,.12)] ${current === k ? 'text-ink font-medium' : 'text-ink-mid'}`}>
      <span className="text-brass">{icon}</span>{children} <em className="not-italic text-ink-soft">{note}</em>
    </Link>
  );

  return (
    <div aria-hidden={!open} inert={!open}
      className={`fixed inset-0 z-60 bg-paper text-ink flex flex-col overflow-y-auto overscroll-contain
        ${open ? 'visible opacity-100 translate-y-0 transition-[opacity,transform] duration-[400ms,500ms] ease-sheet' : 'invisible opacity-0 -translate-y-2.5 transition-[opacity,transform,visibility] duration-[400ms,500ms,0s] delay-[0s,0s,500ms] ease-sheet'}`}>
      <div className="flex justify-between items-center px-[22px] min-[600px]:px-10 pt-[18px] min-h-[68px] flex-none">
        <Link href={home ? '#top' : '/'} aria-label="GoRealty home" onClick={onClose}><img src="/assets/img/logo-navy.webp" alt="GoRealty" className="h-[22px]" /></Link>
        <button type="button" aria-label="Close menu" onClick={onClose} className="size-11 rounded-full grid place-items-center border border-[rgba(21,35,61,.12)] bg-white text-ink"><I d="M6 6l12 12M18 6 6 18" className="size-4" /></button>
      </div>
      <nav aria-label="Menu" className="flex-1 flex flex-col px-[22px] min-[600px]:px-10 pt-3.5">
        <div className="text-[10px] tracking-[.28em] uppercase text-ink-mid mt-1 mb-2">Menu</div>
        <Row href="/about" page="about" icon={<I><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6" /></I>}>About us</Row>
        <Row href={h('cities')} icon={<I><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></I>}>Cities</Row>
        <button type="button" aria-expanded={pj} aria-controls="mnSubs" onClick={() => setPj(!pj)} className={row}>
          <span className={chip}><I><rect x="3.5" y="3.5" width="7" height="7" rx="1.2" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.2" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.2" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.2" /></I></span>
          <b className={label}>Projects</b>
          <span className={`text-ink-soft transition-transform duration-[350ms] ${pj ? '' : '-rotate-90'}`}><I d="m6 9 6 6 6-6" /></span>
        </button>
        <div id="mnSubs" className={`grid transition-[grid-template-rows] duration-[400ms] ease-sheet ${pj ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <Sub k="apartments" note="· 29 elite projects" icon={<I className="size-4"><path d="M5 21V4.5h9V21M14 9h5v12M3 21h18" /><path d="M8 8h3M8 11.5h3M8 15h3" /></I>}>Apartments</Sub>
            <Sub k="villas" note="· gated communities" icon={<I className="size-4"><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" /></I>}>Villas</Sub>
          </div>
        </div>
        <Row href={h('process')} icon={<I><circle cx="5.5" cy="6" r="2" /><circle cx="5.5" cy="18" r="2" /><path d="M5.5 8v8M10 6h10M10 12h7M10 18h10" /></I>}>Our process</Row>
        <Row href={h('partners')} icon={<I d="M12 3.5 14.4 8.4l5.3.8-3.9 3.8.9 5.3L12 15.8l-4.7 2.5.9-5.3-3.9-3.8 5.3-.8z" />}>Builders</Row>
        <Row href={h('reviews')} icon={<I d="M4.5 5.5h15v10h-8l-4.5 3.8V15.5H4.5z" />}>Reviews</Row>
        <div className="mb-7">
          <Row href="/faq" page="faq" icon={<I><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.4a2.5 2.5 0 0 1 4.7 1.2c0 1.6-2.3 2-2.3 3.4" /><circle cx="12" cy="16.8" r=".6" fill="currentColor" /></I>}>FAQs</Row>
        </div>
        <div className="mt-auto -mx-[22px] min-[600px]:-mx-10 px-[22px] min-[600px]:px-10 pt-[22px] pb-[calc(24px+env(safe-area-inset-bottom))] bg-ink text-paper">
          <h3 className="font-display font-light text-[26px] leading-[1.1]">Looking for a home? <em className="text-brass-lt">Talk to us.</em></h3>
          <div className="flex gap-2.5 mt-4 text-[10.5px] tracking-[.18em] uppercase">
            <a href="tel:+919989860099" className="flex-1 flex items-center justify-center gap-2 h-[46px] rounded-full bg-paper text-ink"><I className="size-4" d="M5 4.5h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 6.4 6.4l1.3-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.5C10.5 20 4 13.5 3.5 6.2A1.6 1.6 0 0 1 5 4.5z" />Call</a>
            <button type="button" onClick={() => { onClose(); openEnquireModal(); }} className="flex-1 flex items-center justify-center gap-2 h-[46px] rounded-full text-paper border border-[rgba(251,248,242,.35)]"><I className="size-4"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" /></I>Enquire</button>
          </div>
        </div>
      </nav>
    </div>
  );
}
