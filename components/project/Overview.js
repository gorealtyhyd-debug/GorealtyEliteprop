/* Overview for listing and brochure pages (old .gv): an arched photo, the project in brief with its facts, and the brochure. */
import { I, W, H2, K, BT, BT_INK, BT_LINE, BT_MD, Ln } from './ui';

const REP = 'absolute z-3 px-[13px] py-1.5 rounded-full bg-[rgba(12,22,40,.55)] text-white text-[10px] tracking-[.14em] uppercase backdrop-blur-[10px]';

export default function Overview({ o }) {
  return (
    <section id="overview" className="pt-(--gap) pb-[calc(var(--gap)*.7)] overflow-hidden">
      <div className={W}>
        <div className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1.3fr)_200px] gap-[clamp(24px,4vw,64px)] items-start max-[1081px]:grid-cols-[1fr_1.4fr] max-[701px]:block">
          <figure className="relative m-0 h-[640px] rounded-[999px_999px_20px_20px] overflow-hidden max-[1081px]:h-[560px] max-[701px]:h-[420px] max-[701px]:mb-[34px]">
            <img src={o.img} alt="" loading="lazy" className="block size-full object-cover" />
            {o.rep && <span className={`${REP} left-1/2 bottom-5 -translate-x-1/2 whitespace-nowrap`}>Representative image</span>}
          </figure>
          <div>
            <span className={`${K} text-ink-mid`}>Project overview</span>
            <h2 className={`${H2} mt-3.5 mb-[18px]`}>{o.name}, <em>in brief.</em></h2>
            <p className="text-[17px] leading-[1.75] text-ink-mid max-w-[56ch] mb-[18px]">{o.about}</p>
            <div>{o.rows.map(f => <Ln key={f[0]} k={f[0]} v={f[1]} bClass="max-w-[62%] max-[701px]:text-[21px]" />)}</div>
            {o.plans && (
              <div className="flex justify-between items-center gap-5 mt-[26px] px-6 py-[22px] rounded-[20px] bg-white border border-line max-[701px]:block">
                <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 items-center">
                  <I k="plan" className="size-[34px] text-brass row-span-2" />
                  <b className="font-display font-normal text-[26px] leading-[1.1]">Floor plans</b>
                  <span className="text-[14.5px] text-ink-mid">2D and 3D plans with sizes, sent on request.</span>
                </div>
                <a className={`${BT} ${BT_LINE} ${BT_MD} max-[701px]:w-full max-[701px]:mt-4`} href={o.plans} target="_blank" rel="noopener">Get the plans</a>
              </div>
            )}
          </div>
          <div className="max-[1081px]:col-span-full max-[1081px]:grid max-[1081px]:grid-cols-[150px_1fr] max-[1081px]:gap-[26px] max-[1081px]:items-center max-[701px]:mt-[30px]">
            <div className="relative w-full aspect-[.71] rounded-[3px_9px_9px_3px] overflow-hidden text-white shadow-[0_40px_50px_-24px_rgba(6,12,24,.55)] before:content-[''] before:absolute before:inset-0 before:z-1 before:bg-[linear-gradient(180deg,rgba(12,22,40,.6),transparent_45%,rgba(12,22,40,.8))] after:content-[''] after:absolute after:inset-0 after:z-2 after:bg-[linear-gradient(90deg,rgba(0,0,0,.45),rgba(255,255,255,.16)_2.5%,rgba(0,0,0,.16)_5%,transparent_10%)]">
              <img src={o.bkc.img} alt="" className="absolute inset-0 size-full object-cover object-[50%_100%]" />
              <span className="absolute z-3 left-[13%] top-[8%] text-[9.5px] tracking-[.24em] uppercase">The brochure</span>
              <b className="absolute z-3 left-[12%] right-[8%] bottom-[15%] font-display font-light leading-[1.05]" style={{ fontSize: o.bkc.fs }}>{o.name}</b>
              {o.bkc.builder && <span className="absolute z-3 left-[13%] bottom-[6%] right-[6%] text-[9.5px] tracking-[.24em] uppercase">{o.bkc.builder}</span>}
            </div>
            <a className={`${BT} ${BT_INK} min-h-[52px] text-[12px] w-full px-2.5 mt-5 max-[1081px]:m-0 max-[1081px]:max-w-[320px]`} href={o.brochure.href}
              {...(o.brochure.download ? { download: o.brochure.download } : { target: '_blank', rel: 'noopener' })}><I k="dl" />Brochure</a>
          </div>
        </div>
      </div>
    </section>
  );
}
