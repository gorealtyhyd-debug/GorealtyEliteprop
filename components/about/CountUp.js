'use client';
/* a number that counts up (ending in +) the first time it comes into view */
import { useEffect, useRef } from 'react';

export default function CountUp({ to, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const b = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(b);
      const t0 = performance.now();
      const f = t => { const k = Math.min(1, (t - t0) / 1600); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + '+'; if (k < 1) requestAnimationFrame(f); };
      b.textContent = '0+'; requestAnimationFrame(f);
    }), { threshold: .6 });
    io.observe(b);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref} className={className}>{to}+</b>;
}
