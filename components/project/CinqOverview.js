'use client';
/* CINQ overview (old .ov): the tower with a floor-band pin, the 3D or 2D plan of the home, the brochure, then the price table and calculator.
   The floor band and home size chosen here also drive the calculator. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { I, W, H2, K, SEG, SEG_B, SEG_MD, BT, BT_INK, BIG, Ln, num } from './ui';
import Price from './Price';
import PlanZoom from './PlanZoom';

export default function CinqOverview({ c, price, name }) {
  const [band, setBand] = useState(1), [unit, setUnit] = useState(0), [view, setView] = useState('d3'), [pin, setPin] = useState(null);
  const tower = useRef(null), pinRef = useRef(null), zoom = useRef(null);
  const B = price.bands;

  /* put the floor marker on the tower itself, wherever the picture is drawn at this screen size */
  const place = useCallback(() => {
    const im = tower.current, p = pinRef.current, b = B[band]; if (!im || !p || !b || !im.naturalWidth) return;
    const box = p.offsetParent || im.parentElement, ib = im.getBoundingClientRect(), bb = box.getBoundingClientRect(), s = Math.min(ib.width / im.naturalWidth, ib.height / im.naturalHeight),
      cw = im.naturalWidth * s, ch = im.naturalHeight * s, x0 = ib.left + (ib.width - cw) / 2 - bb.left, y0 = ib.top + ib.height - ch - bb.top;
    setPin({ left: x0 + b.at[0] * s - 8, top: y0 + b.at[1] * s - 8 });
  }, [B, band]);
  useEffect(() => {
    const im = tower.current; place();
    im.addEventListener('load', place); addEventListener('resize', place);
    return () => { im.removeEventListener('load', place); removeEventListener('resize', place); };
  }, [place]);

  const layer = on => `absolute inset-0 grid place-items-center transition-[opacity,transform] duration-[600ms,800ms] ease-lux pointer-events-none ${on ? 'opacity-100' : 'opacity-0 scale-[.96]'}`;
  const enlarge = () => zoom.current.open(view === 'd3' ? { img: c.img3d, alt: '3D floor plan of the 4 BHK, 3,584 sft home at CINQ' } : { svg: c.svg });

  return (
    <section id="overview" className="pt-(--gap) pb-[calc(var(--gap)*.7)] overflow-hidden">
      <div className={W}>
        <div className="grid grid-cols-[minmax(0,.86fr)_minmax(0,1.55fr)_200px] gap-[clamp(20px,3vw,48px)] items-stretch max-[1081px]:grid-cols-[1fr_1.5fr] max-[701px]:flex max-[701px]:flex-col max-[701px]:gap-0">
          {/* the tower and its floor marker */}
          <div className="relative min-h-[640px] max-[1081px]:min-h-[520px] max-[701px]:min-h-0 max-[701px]:h-[420px] max-[701px]:-mx-gx max-[701px]:order-0">
            <span className={`${K} text-ink-mid relative z-2 max-[701px]:pl-gx`}>Project overview</span>
            <img ref={tower} src={c.tower} alt="The CINQ towers" className="absolute left-[-14%] bottom-0 w-[124%] max-w-none h-[calc(100%-30px)] object-contain object-[50%_100%] [mask-image:linear-gradient(#000_92%,transparent)] max-[1081px]:left-[-12%] max-[1081px]:w-[108%] max-[701px]:h-full max-[701px]:left-0 max-[701px]:w-full" />
            <div ref={pinRef} aria-hidden="true" style={pin ? { right: 'auto', left: pin.left, top: pin.top } : { top: B[band].top }}
              className="absolute z-3 right-[8%] flex items-center transition-[top] duration-[800ms] ease-lux after:content-[''] after:w-[clamp(30px,6vw,96px)] after:h-px after:bg-brass max-[701px]:right-[20%] max-[701px]:after:hidden">
              <i className="size-4 rounded-full bg-brass shadow-[0_0_0_8px_rgba(169,139,93,.25)] flex-none" />
              <span className="absolute right-[calc(100%+16px)] px-[13px] py-[5px] rounded-full bg-white text-[13px] whitespace-nowrap shadow-[0_10px_24px_-12px_rgba(12,22,40,.5)]">{B[band].name}</span>
            </div>
          </div>

          {/* floor, plan view, the plan, the size and facts */}
          <div className="min-w-0 max-[701px]:order-1 max-[701px]:pt-[34px]">
            <h2 className={`${H2} max-w-[9.5em]`}>Pick a floor, <em>step inside.</em></h2>
            <div className="flex flex-wrap gap-x-[18px] gap-y-3 items-center mt-[22px]">
              <div className={`inline-flex bg-white/50 ${SEG} max-[701px]:flex-1`} role="group" aria-label="Floor">
                {B.map((b, i) => <button key={b.name} type="button" aria-pressed={i === band} onClick={() => setBand(i)} className={`${SEG_B} ${SEG_MD} px-5 max-[701px]:flex-1 max-[701px]:px-2`}>{b.name.replace(' floors', '')}</button>)}
              </div>
              <div className={`inline-flex bg-white/50 ${SEG} max-[701px]:flex-1`} role="group" aria-label="Plan view">
                {[['d2', '2D plan'], ['d3', '3D view']].map(v => <button key={v[0]} type="button" aria-pressed={view === v[0]} onClick={() => setView(v[0])} className={`${SEG_B} ${SEG_MD} px-5 max-[701px]:flex-1 max-[701px]:px-2`}>{v[1]}</button>)}
              </div>
            </div>
            <div className="relative mt-3.5 -mx-[4%] aspect-[1.06] max-[701px]:mx-[calc(var(--spacing-gx)*-.8)] max-[701px]:aspect-[1.12]">
              <div className={layer(view === 'd3')}><img src={c.img3d} width="1569" height="1475" alt="3D floor plan of the 4 BHK, 3,584 sft home at CINQ" className="w-full h-full object-contain drop-shadow-[0_34px_30px_rgba(12,22,40,.26)]" /></div>
              <div className={`${layer(view === 'd2')} p-[1%] [&>svg]:size-full`} role="img" aria-label="2D floor plan of the 4 BHK, 3,584 sft home with room sizes" dangerouslySetInnerHTML={{ __html: c.svg }} />
              <button type="button" aria-label="Enlarge the plan" onClick={enlarge} className={BIG}><I k="full" /></button>
            </div>
            <div className="flex gap-x-7 gap-y-2.5 items-center mt-5 max-[701px]:block">
              <b className="font-display font-light text-[clamp(46px,4.6vw,66px)] leading-none whitespace-nowrap [font-feature-settings:'lnum'_1] max-[701px]:block max-[701px]:mb-2">{num(price.units[0].sft)}<small className="font-sans text-[13px] tracking-[.12em] uppercase ml-[.4em]">sft</small></b>
              <span className="text-[14px] leading-[1.55] text-ink-mid">Home B in Towers 3 and 5, east facing. Plan redrawn to scale from the developer’s drawing; furniture and finishes are illustrative. The 3D view looks in from the balcony.</span>
            </div>
            <div className="mt-3.5">{c.facts.map(f => <Ln key={f[0]} k={f[0]} v={f[1]} />)}</div>
          </div>

          {/* the 2D plan thumbnail and the brochure */}
          <div className="flex flex-col justify-between gap-[30px] max-[1081px]:col-span-full max-[1081px]:grid max-[1081px]:grid-cols-2 max-[1081px]:items-center max-[701px]:order-2 max-[701px]:block max-[701px]:mt-[34px]">
            <div className="max-[701px]:hidden">
              <button type="button" aria-label="Show the 2D plan" onClick={() => setView('d2')} className="bg-white rounded-[14px] p-3 block w-full text-left shadow-[0_20px_40px_-30px_rgba(12,22,40,.5)] [&>svg]:h-auto" dangerouslySetInnerHTML={{ __html: c.thumb }} />
              <span className="block text-[13.5px] mt-2 text-ink-mid">2D plan</span>
            </div>
            <div className="max-[1081px]:grid max-[1081px]:grid-cols-[130px_1fr] max-[1081px]:gap-6 max-[1081px]:items-center">
              <Book img="/assets/img/about-cinq.jpg" pos="20% 50%" />
              <a className={`${BT} ${BT_INK} min-h-[52px] text-[12px] w-full px-2.5 mt-5 max-[1081px]:m-0`} href={c.brochure} target="_blank" rel="noopener"><I k="dl" />Brochure</a>
            </div>
          </div>
        </div>

        <Price p={price} name={name} unit={unit} setUnit={setUnit} band={B[band]} />
      </div>
      <PlanZoom ref={zoom} />
    </section>
  );
}

/* the brochure cover (old .bkc), CINQ's own lettering */
function Book({ img, pos }) {
  return (
    <div className="relative w-full aspect-[.71] rounded-[3px_9px_9px_3px] overflow-hidden text-white shadow-[0_40px_50px_-24px_rgba(6,12,24,.55)] before:content-[''] before:absolute before:inset-0 before:z-1 before:bg-[linear-gradient(180deg,rgba(12,22,40,.6),transparent_45%,rgba(12,22,40,.8))] after:content-[''] after:absolute after:inset-0 after:z-2 after:bg-[linear-gradient(90deg,rgba(0,0,0,.45),rgba(255,255,255,.16)_2.5%,rgba(0,0,0,.16)_5%,transparent_10%)]">
      <img src={img} alt="" className="absolute inset-0 size-full object-cover" style={{ objectPosition: pos }} />
      <span className="absolute z-3 left-[13%] top-[8%] text-[9.5px] tracking-[.24em] uppercase max-[1081px]:text-[7px]">The brochure</span>
      <b className="absolute z-3 left-[12%] bottom-[15%] font-display font-light text-[50px] leading-none max-[1081px]:text-[32px]">CINQ</b>
      <span className="absolute z-3 left-[13%] bottom-[8%] text-[9.5px] tracking-[.24em] uppercase max-[1081px]:text-[7px]">by Raghava</span>
    </div>
  );
}
