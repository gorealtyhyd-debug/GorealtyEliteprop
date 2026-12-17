'use client';
/* Google reviews: one continuous row that drifts steadily, speeds up with page scroll and eases to a stop on hover or focus. */
import { useEffect, useRef, useState } from 'react';
import { G, Stars } from './google';

/* [name, Google profile line, review date, project, text] */
const R = [
  ['Subramanya Mayur Vutukuri', 'Local Guide · 18 reviews', '2026-02-25', 'Godrej Madison Avenue', 'I live in Canada and recently purchased a property in Godrej Madison Avenue, Kokapet with the help of GoRealty. Buying property from abroad can be stressful, but their team handled everything with complete transparency — virtual tours, pricing breakdowns, negotiation and documentation.'],
  ['Pavan Chinna', '5 reviews', '2026-11-20', 'Vasavi Atlantis', 'I recently purchased my flat at Vasavi Atlantis, Narsingi, with the assistance of GoRealty Property Hub. The entire team was friendly, professional, patient and supportive throughout the property-buying journey.'],
  ['Pradeep Shankar Naidu', 'Local Guide · 8 reviews', '2026-02-22', 'My Home APAS', 'They clearly explained the project highlights, future growth potential of Kokapet and pricing structure, and guided me through every detail with complete transparency. From builder agreement to possession support, the journey felt smooth and organised.'],
  ['Deepika Reddy', 'Local Guide · 2 reviews', '2026-03-24', 'GHR The Cascades', 'They guided me through every step of the process — from site visits to documentation — with complete transparency and patience. What I appreciated most was their honest advice and willingness to address all my queries without any pressure.'],
  ['Mr Pranay', '1 review · 3 photos', '2026-11-19', 'Rajapushpa Provincia', 'I’m really happy with my experience purchasing a flat at Rajapushpa Provincia through GoRealty Property Hub. The team answered all my questions, provided proper guidance and stayed connected until everything was completed.'],
  ['Navinn Chakrvarti', '9 reviews · 2 photos', '2026-02-20', 'Aparna Zenon', 'From property shortlisting to final negotiation and documentation, their team handled everything professionally. They helped me get the best possible deal and clearly explained pricing, floor rise, amenities and legal aspects.'],
  ['Priyanka Gaddam', '3 reviews · 1 photo', '2026-02-18', 'Neopolis', 'Had a great experience buying a property in Neopolis. The entire process was smooth, transparent and professionally handled from site visit to final booking, which gave me full confidence in my decision.'],
  ['Rohith Chintham', '1 review', '2026-11-18', 'Aparna Zenon', 'I had a really good experience buying my flat at Aparna Zenon. The team was friendly, patient and always ready to help. They explained everything clearly and guided me throughout the process without any pressure.'],
  ['Bharath Kumar S', '1 review · 1 photo', '2026-01-24', 'West Hyderabad', 'Best property consultants in Financial District & Kokapet. Their knowledge of OC, RERA, pricing and negotiation really helped us make a confident decision. Highly recommended for anyone searching for flats in West Hyderabad.'],
  ['Manikanta Gandham', '4 reviews · 2 photos', '2026-02-16', 'Rajapushpa Provincia', 'They understood the pricing dynamics well and helped close the deal smoothly and quickly. Clear communication, strong negotiation support and complete transparency throughout the process.'],
  ['Silvarkar Arnold', '13 reviews · 2 photos', '2026-02-14', 'Tellapur', 'Had a great experience with Team GoRealty during my property search in Tellapur — professional, transparent and very responsive throughout. They made the entire home-buying journey smooth and stress-free.'],
];
const AV = ['#1A73E8', '#D93025', '#188038', '#E37400', '#8430CE', '#12766B', '#C5221F', '#3949AB'];
const TICK = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[13px] text-[#1A73E8]"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.4 14.2-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4z" /></svg>;
/* "3 weeks ago", worked out in the browser (the server's clock is not used, so the page can be prerendered) */
const ago = d => { const days = Math.max(1, Math.round((Date.now() - new Date(d)) / 864e5)); if (days < 7) return days === 1 ? 'a day ago' : days + ' days ago'; if (days < 30) { const w = Math.round(days / 7); return w <= 1 ? 'a week ago' : w + ' weeks ago'; } if (days < 365) { const m = Math.round(days / 30.4); return m <= 1 ? 'a month ago' : m + ' months ago'; } const y = Math.round(days / 365); return y <= 1 ? 'a year ago' : y + ' years ago'; };

function Card({ r: [n, sub, date, pj, t], i, hide, when }) {
  return (
    <article aria-hidden={hide || undefined}
      className="w-[420px] flex-none mr-[18px] bg-white border border-line rounded-2xl pt-[22px] px-[22px] pb-4 flex flex-col transition-[border-color,box-shadow,transform,translate] duration-[400ms] ease-lux
        hover:border-[rgba(21,35,61,.34)] hover:shadow-[0_24px_44px_-32px_rgba(12,22,40,.5)] hover:-translate-y-1 max-[561px]:w-[300px] max-[561px]:pt-[18px] max-[561px]:px-[18px] max-[561px]:pb-3.5">
      <div className="flex gap-3 items-center">
        <span className="size-[46px] rounded-full grid place-items-center text-white font-medium text-[16px] flex-none" style={{ background: AV[i % AV.length] }}>{n[0].toUpperCase()}</span>
        <div className="min-w-0"><b className="block font-medium text-[15.5px] leading-[1.25] truncate">{n}</b><small className="text-[12px] text-ink-mid">{sub}</small></div>
        <G className="ml-auto size-[22px] flex-none" />
      </div>
      <div className="flex items-center gap-2.5 mt-3.5 mb-2.5 text-[12.5px] text-ink-mid"><Stars small label="5 out of 5 stars" /><span>{when[date] || ''}</span></div>
      <p className="text-[14.5px] leading-[1.68] text-[#2B3547] mb-4 line-clamp-5">{t}</p>
      <div className="flex justify-between items-center gap-2.5 mt-auto pt-[13px] border-t border-line">
        <span className="text-[10px] tracking-[.2em] uppercase text-brass">{pj}</span>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-mid whitespace-nowrap">{TICK}Posted on Google</span>
      </div>
    </article>
  );
}

export default function ReviewRow() {
  const wrap = useRef(null), track = useRef(null);
  const [when, setWhen] = useState({});
  useEffect(() => { setWhen(Object.fromEntries(R.map(r => [r[2], ago(r[2])]))); }, []);

  /* continuous motion */
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const row = track.current.parentElement, s = { el: track.current, x: 0, dir: -1, sp: 0, hold: false, half: 0 };
    const on = () => { s.hold = true; }, off = () => { s.hold = false; };
    row.addEventListener('mouseenter', on); row.addEventListener('mouseleave', off); row.addEventListener('focusin', on); row.addEventListener('focusout', off);
    /* measure the loop width once (and on resize), not every frame */
    const measure = () => { s.half = s.el.scrollWidth / 2; };
    measure(); addEventListener('resize', measure); addEventListener('load', measure);
    let live = false, last = scrollY, vel = 0, raf = 0;
    const io = new IntersectionObserver(e => { live = e[0].isIntersecting; }, { rootMargin: '200px' });
    io.observe(wrap.current);
    const frame = () => {
      const y = scrollY;
      if (live) {
        vel += ((y - last) - vel) * .12;
        if (s.half) {
          const target = s.hold ? 0 : .55 + Math.min(7, Math.abs(vel) * .22);
          s.sp += (target - s.sp) * .07; s.x += s.dir * s.sp;
          if (s.x <= -s.half) s.x += s.half; if (s.x > 0) s.x -= s.half;
          s.el.style.transform = `translate3d(${s.x.toFixed(2)}px,0,0)`;
        }
      }
      last = y; raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', measure); removeEventListener('load', measure);
      row.removeEventListener('mouseenter', on); row.removeEventListener('mouseleave', off); row.removeEventListener('focusin', on); row.removeEventListener('focusout', off);
    };
  }, []);

  return (
    <div ref={wrap} aria-label="Google reviews, scrolling" className="mt-[22px] flex flex-col gap-[18px]">
      <div className="overflow-hidden pt-1.5 pb-2.5 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
        <div ref={track} className="flex w-max will-change-transform motion-reduce:flex-wrap motion-reduce:w-auto">
          {R.map((r, i) => <Card key={i} r={r} i={i} when={when} />)}
          {R.map((r, i) => <Card key={'h' + i} r={r} i={i} hide when={when} />)}
        </div>
      </div>
    </div>
  );
}
