'use client';
/* Reveal on scroll (old .r / .r.in / .d1-.d3): starts 26px low and transparent, rises in once it enters the screen.
   as: the tag to render; link: render a next/link (with href); d: delay step 1-3.
   The element carries data-in="true" once shown, so children can react with group-data-[in=true]/name: */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const DELAY = ['', 'delay-[.12s]', 'delay-[.24s]', 'delay-[.36s]'];

export default function Reveal({ as: Tag = 'div', link = false, d = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const T = link ? Link : Tag;
  return (
    <T ref={ref} data-in={on} {...rest}
      className={`transition-[opacity,transform,translate] duration-[1.1s] ease-lux ${DELAY[d] || ''} ${on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[26px]'} ${className}`}>
      {children}
    </T>
  );
}
