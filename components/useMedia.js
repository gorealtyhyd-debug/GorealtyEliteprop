'use client';
/* true while a media query matches (false on the server and before the first paint) */
import { useEffect, useState } from 'react';

export function useMedia(q) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = matchMedia(q), f = () => setM(mq.matches);
    f(); mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, [q]);
  return m;
}
