'use client';
/* Global Enquiry modal: opens when any "Enquire now" / "Book a visit" / "#enquire" CTA is clicked,
   pre-fills project context if the visitor is on a project page, and submits directly to the Privyr CRM webhook via EnquireForm. */
import { useEffect, useState } from 'react';
import EnquireForm, { detectLeadAttribution } from './home/EnquireForm';

const EVENT_NAME = 'gorealty:enquire';

export function openEnquireModal(detail = {}) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail }));
  }
}

function detectPageInterest() {
  if (typeof document === 'undefined') return '';
  const path = window.location.pathname;
  if (path === '/' || path === '/about') return '';
  if (path === '/villas') return 'Villas';
  if (path === '/apartments') return 'Any premium project';
  const h1 = document.querySelector('main h1');
  const title = h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '';
  return title && title.length <= 80 ? title : '';
}

export default function EnquireModal() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState('');

  useEffect(() => {
    detectLeadAttribution();
    const onOpen = e => {
      const wanted = (e.detail && e.detail.interest) || detectPageInterest();
      setInterest(wanted);
      setOpen(true);
    };
    const onClick = e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const trigger = e.target.closest && e.target.closest('[data-enquire-trigger], a[href="/#enquire"], a[href="#enquire"]');
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      const customInterest = trigger.getAttribute('data-enquire-interest') || detectPageInterest();
      setInterest(customInterest);
      setOpen(true);
    };
    window.addEventListener(EVENT_NAME, onOpen);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener(EVENT_NAME, onOpen);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const lenis = window.__lenis;
    if (lenis) lenis.stop();
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      if (lenis) lenis.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="enq-modal-title"
      onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
      className="fixed inset-0 z-70 flex items-center justify-center p-4 sm:p-6 bg-[rgba(8,16,32,.72)] backdrop-blur-[12px] overflow-y-auto">
      <div data-lenis-prevent
        className="relative w-full max-w-[540px] max-h-[calc(100svh-32px)] overflow-y-auto rounded-[28px] bg-ink text-paper border border-[rgba(201,168,119,.28)] shadow-[0_40px_90px_-24px_rgba(4,8,18,.85)] px-7 py-8 sm:px-10 sm:py-9">
        <button type="button" aria-label="Close enquiry dialog" onClick={() => setOpen(false)}
          className="absolute right-5 top-5 size-10 rounded-full grid place-items-center border border-[rgba(251,248,242,.2)] text-paper hover:bg-white/10 transition-colors duration-300">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="ico size-4"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <span className="block text-[10px] tracking-[.3em] uppercase text-brass-lt">GoRealty Advisory</span>
        <h2 id="enq-modal-title" className="font-display font-light text-[clamp(34px,4vw,46px)] leading-[1.02] tracking-[-.012em] text-paper mt-2.5 mb-4 pr-10">
          Let’s find your <em className="italic">perfect</em> property.
        </h2>
        <EnquireForm id="enqModalForm" defaultInterest={interest} reveal={false} />
      </div>
    </div>
  );
}
