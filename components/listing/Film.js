'use client';
/* Background film with its poster: ultra-HD on screens that can show it, HD otherwise; plays only while on screen.
   name = file stem in /assets/video (towers → towers-hd.mp4, towers-uhd.mp4, towers-poster.jpg). */
import { useEffect, useRef } from 'react';

export default function Film({ name, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const big = screen.width * (devicePixelRatio || 1) > 1920 && !(navigator.connection && navigator.connection.saveData);
    v.src = `/assets/video/${name}-${big ? 'uhd' : 'hd'}.mp4`;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .1 });
    io.observe(v);
    return () => io.disconnect();
  }, [name]);
  const fill = 'absolute inset-0 w-full h-full object-cover';
  return (
    <div aria-hidden="true" className={`absolute inset-0 -z-2 overflow-hidden ${className}`}>
      <img src={`/assets/video/${name}-poster.jpg`} alt="" className={fill} />
      <video ref={ref} muted loop playsInline preload="metadata" poster={`/assets/video/${name}-poster.jpg`} className={fill} />
    </div>
  );
}
