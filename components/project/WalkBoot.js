'use client';
/* Starts the walkthrough engine on the markup in Walk.js.
   window.PROJECT is the page data walk.js reads; the plan model (window.PLAN) is loaded fresh for each page,
   since every project has its own (and next/script runs a file only once per visit). walk.js itself comes in with next/script;
   it downloads three.js and the home only when the visitor presses a control. */
import Script from 'next/script';
import { useEffect, useState } from 'react';

const inject = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); });

export default function WalkBoot({ project, scripts }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!ready) return;
    let dead = false, off = null;
    window.PROJECT = project;
    /* the start picture for a brochure project is made by brochure-kit/make_3d.py with #capture on a local address */
    if (location.hash === '#capture' && /^(localhost|127\.)/.test(location.hostname)) window.__shot = 1;
    (async () => {
      try { for (const s of scripts) await inject(s); } catch (e) { console.warn('walkthrough plan', e); return; }
      if (!dead && window.GR_WALK_BOOT) off = window.GR_WALK_BOOT();
    })();
    return () => {
      dead = true; if (off) off();
      /* the next project brings its own home and plan */
      delete window.buildInterior; delete window.PLAN;
    };
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Script src="/assets/js/walk.js" strategy="afterInteractive" onReady={() => setReady(true)} />;
}
