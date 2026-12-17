'use client';
/* Phone action bar (old .mbar): call, WhatsApp and Book a visit, rising in once the visitor has scrolled past most of the first screen. Phones only. */
import { useEffect, useState } from 'react';
import { I } from './ui';

export default function MBar({ wa }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(scrollY > innerHeight * .6);
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  const chip = 'h-12 rounded-full grid place-items-center bg-white/16 shadow-[inset_0_1px_0_rgba(255,255,255,.25)]';
  return (
    <nav aria-label="Contact" className={`hidden max-[701px]:grid fixed z-35 left-2.5 right-2.5 bottom-[calc(10px+env(safe-area-inset-bottom))] grid-cols-[54px_54px_1fr] gap-2 p-[7px] rounded-full text-white
      bg-[rgba(12,22,40,.46)] border border-white/28 shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_24px_46px_-20px_rgba(6,12,24,.7)] backdrop-blur-[20px] backdrop-saturate-[1.7]
      transition-transform duration-500 ease-lux ${on ? 'translate-y-0' : 'translate-y-[140%]'}`}>
      <a href="tel:+919989860099" aria-label="Call" className={chip}><I k="call" className="size-[21px]" sw={1.5} /></a>
      <a href={wa} target="_blank" rel="noopener" aria-label="WhatsApp" className={chip}><I k="wa" className="size-[21px]" sw={1.5} /></a>
      <a href="/#enquire" className="h-12 rounded-full grid place-items-center bg-[linear-gradient(120deg,#C9A877,#E9D3A8)] text-ink-deep text-[12.5px] tracking-[.14em] uppercase">Book a visit</a>
    </nav>
  );
}
