'use client';
/* Brochure pages: floor plans (old .fp). Choose a home type on the left; each has up to three views (3D plan, 2D plan, the brochure's own plan) and can be enlarged. */
import { useRef, useState } from 'react';
import { I, W, H2, K, NOTE, MPH, MPH_P, SEG, SEG_B, BIG } from './ui';
import PlanZoom from './PlanZoom';

export default function FloorPlans({ p }) {
  const [cur, setCur] = useState(0), [views, setViews] = useState(() => p.units.map(u => u.views[0] && u.views[0].k)), zoom = useRef(null);
  const show = (i, k) => setViews(v => v.map((x, j) => j === i ? k : x));
  const enlarge = () => { const u = p.units[cur], v = u.views.find(x => x.k === views[cur]); if (v) zoom.current.open(v.svg ? { svg: v.svg } : { img: v.img, alt: v.alt }); };
  return (
    <section id="plans" className="bg-paper py-(--gap)">
      <div className={W}>
        <div className={MPH}><div><span className={`${K} text-ink-mid`}>Floor plans</span><h2 className={`${H2} mt-3`}>Every home, <em>to scale.</em></h2></div>
          <p className={MPH_P}>{p.count} home type{p.count > 1 ? 's' : ''}, from the developer’s brochure. Choose one to see its plan.</p></div>
        <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-[clamp(20px,3vw,44px)] items-start max-[901px]:grid-cols-1">
          <div role="group" aria-label="Home types" className="grid gap-2 max-h-[min(72vh,720px)] overflow-auto p-0.5 max-[901px]:flex max-[901px]:overflow-x-auto max-[901px]:max-h-none max-[901px]:pb-1.5">
            {p.units.map((u, i) => (
              <button key={i} type="button" aria-pressed={i === cur} onClick={() => setCur(i)}
                className="grid gap-0.5 text-left px-[18px] py-3.5 rounded-2xl border border-line bg-white transition-[border-color,box-shadow] duration-300 aria-pressed:border-brass aria-pressed:shadow-[inset_3px_0_0_var(--color-brass)] max-[901px]:flex-none max-[901px]:min-w-[190px]">
                <b className="font-display font-normal text-[24px] leading-[1.1]">{u.label}</b><span className="text-[14px] text-ink-mid">{u.sub}</span>
              </button>
            ))}
          </div>
          <div className="relative rounded-[28px] bg-white border border-line aspect-[4/3] overflow-hidden max-[901px]:-mx-gx max-[901px]:rounded-none max-[901px]:aspect-square">
            {p.units.map((u, i) => (
              <figure key={i} className={`absolute inset-0 m-0 grid place-items-center transition-opacity duration-[450ms] ${i === cur ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                {u.views.length ? u.views.map(v => (
                  <div key={v.k} className={`absolute inset-0 pt-[3%] px-[3%] pb-16 place-items-center ${views[i] === v.k ? 'grid' : 'hidden'} [&>svg]:size-full`}
                    {...(v.svg ? { dangerouslySetInnerHTML: { __html: v.svg } } : {})}>
                    {v.svg ? undefined : <img src={v.img} alt={v.alt} loading={v.lazy ? 'lazy' : 'eager'} className="max-w-full max-h-full object-contain" />}
                  </div>
                )) : <p className={`${NOTE} text-ink-mid`}>Plan on request.</p>}
                {u.views.length > 1 && (
                  <div role="group" aria-label="Plan view" className={`inline-flex ${SEG} bg-[rgba(255,255,255,.9)] absolute left-1/2 bottom-3.5 -translate-x-1/2`}>
                    {u.views.map(v => <button key={v.k} type="button" aria-pressed={views[i] === v.k} onClick={() => show(i, v.k)} className={`${SEG_B} min-h-9 px-3.5 text-[13px]`}>{v.label}</button>)}
                  </div>
                )}
              </figure>
            ))}
            <button type="button" aria-label="Enlarge the plan" onClick={enlarge} className={BIG}><I k="full" /></button>
          </div>
        </div>
        <p className={`${NOTE} text-ink-mid mt-[18px]`}>{p.note}</p>
      </div>
      <PlanZoom ref={zoom} />
    </section>
  );
}
