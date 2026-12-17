'use client';
/* About: the statement's words light up one by one as it scrolls through the screen.
   Key phrases are filled with project photography that slowly pans. Without motion the statement shows fully. */
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const fill = "italic font-medium text-transparent bg-cover bg-center bg-clip-text px-[.05em] [background-image:linear-gradient(rgba(21,35,61,.2),rgba(21,35,61,.2)),var(--im)]";
/* words: plain text, or [phrase, photo, low pan] */
const WORDS = ['Where', ['property seekers', '28054849', true], 'br', 'meet', ['smart investments.', '39135603']];
const COUNT = WORDS.filter(w => w !== 'br').length;

export default function Manifesto() {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(COUNT); return; }
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 82%', end: 'bottom 45%', scrub: true, onUpdate: s => setN(Math.round(s.progress * COUNT)) });
    return () => st.kill();
  }, []);
  let k = 0;
  return (
    <p ref={ref} className="font-display font-light text-[length:clamp(40px,5.2vw,78px)] leading-[1.04] tracking-[-.014em] mt-[30px] text-ink">
      {WORDS.map((w, i) => {
        if (w === 'br') return <br key={i} />;
        const on = k++ < n, cls = `transition-opacity duration-[600ms] ease-lux ${on ? 'opacity-100' : 'opacity-[.16]'}`;
        const sp = i < WORDS.length - 1 && WORDS[i + 1] !== 'br' ? ' ' : '';
        return typeof w === 'string'
          ? <span key={i}><span className={cls}>{w}</span>{sp}</span>
          : <span key={i}><em style={{ '--im': `url(/assets/img/stock/${w[1]}.jpg)` }}
            className={`${fill} ${cls} ${w[2] ? 'animate-[bgpanlo_16s_ease-in-out_infinite_alternate]' : 'animate-[bgpan_16s_ease-in-out_infinite_alternate]'}`}>{w[0]}</em>{sp}</span>;
      })}
    </p>
  );
}
