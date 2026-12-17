/* Project hero, design 7 "frame with a room inside" (old hero-project.css .h7x): the photo in a rounded frame with the name,
   a round window into the home, and the key facts with two actions underneath.
   CINQ uses the big name; listing and brochure pages size the name to its length and may carry a "Representative image" tag. */
import Link from 'next/link';
import { I, F, BT, BT_INK, BT_LINE, BT_MD } from './ui';

const REP = 'absolute z-3 px-[13px] py-1.5 rounded-full bg-[rgba(12,22,40,.55)] text-white text-[10px] tracking-[.14em] uppercase backdrop-blur-[10px]';
const SEP = 'border-l border-[color-mix(in_srgb,currentColor_24%,transparent)]';
/* fact cells: two on desktop, four in a 2 x 2 grid on phones */
const CELL = [
  'pr-[clamp(16px,2.2vw,36px)] max-[761px]:p-0',
  `px-[clamp(16px,2.2vw,36px)] ${SEP} max-[761px]:pl-[18px] max-[761px]:pr-0`,
  `hidden max-[761px]:block px-[clamp(16px,2.2vw,36px)] ${SEP} max-[761px]:p-0 max-[761px]:border-0`,
  `hidden max-[761px]:block px-[clamp(16px,2.2vw,36px)] ${SEP} max-[761px]:pl-[18px] max-[761px]:pr-0`,
];

export default function Hero({ hero: h, type, gen }) {
  const T = type === 'villas' ? 'Villas' : 'Apartments';
  /* the round window is smaller on listing pages, and the facts row keeps clear of it */
  const pt = gen
    ? 'w-[min(280px,22vw)] max-[761px]:w-[118px] max-[761px]:top-[128px]'
    : 'w-[min(340px,26vw)] max-[761px]:w-[132px] max-[761px]:top-[calc(74svh-340px)]';
  const ntPad = gen ? 'pr-[calc(min(280px,22vw)+clamp(60px,9vw,160px))]' : 'pr-[calc(min(340px,26vw)+clamp(60px,9vw,160px))]';
  return (
    <section className="relative overflow-hidden isolate text-ink bg-paper pt-5 px-5 min-h-[min(100svh,960px)] flex flex-col max-[761px]:pt-2.5 max-[761px]:px-2.5 max-[761px]:min-h-0">
      <div className="relative flex-1 min-h-[560px] rounded-[36px] overflow-hidden isolate text-paper max-[761px]:flex-none max-[761px]:min-h-0 max-[761px]:h-[74svh] max-[761px]:rounded-[26px]">
        <img src={h.img} alt={h.alt} className="absolute inset-0 -z-3 block size-full object-cover" style={h.imgPos ? { objectPosition: h.imgPos } : undefined} />
        <div className="absolute inset-0 -z-2 bg-[linear-gradient(0deg,rgba(12,22,40,.92)_4%,rgba(12,22,40,.5)_28%,transparent_58%)]" />
        {h.rep && <span className={`${REP} right-[22px] top-[104px] max-[761px]:top-[84px] max-[761px]:right-4`}>Representative image</span>}
        <div className="absolute left-[clamp(22px,4vw,64px)] bottom-[clamp(28px,4vw,60px)] max-[761px]:left-[22px] max-[761px]:bottom-6 max-[761px]:right-[22px]">
          <nav className="text-[11px] tracking-[.22em] uppercase opacity-85 max-[761px]:text-[10px] max-[761px]:tracking-[.16em]" aria-label="Breadcrumb">
            <Link href="/">Home</Link> · <Link href={'/' + type}>{T}</Link> · <b>{h.crumb}</b>
          </nav>
          <h1 className={gen
            ? `${F} max-w-[min(74vw,1000px)] mt-2 mb-[.1em] -ml-[.03em] max-[761px]:max-w-none`
            : `${F} text-[clamp(110px,17vw,250px)] mt-3.5 mb-2.5 -ml-[.04em] max-[761px]:text-[116px]`}
            style={h.h1Size ? { fontSize: h.h1Size } : undefined}>{h.h1}</h1>
          <p className="text-[clamp(16px,1.35vw,20px)]">{h.by}</p>
        </div>
      </div>
      <a href={h.pt.href} className={`absolute right-[clamp(30px,7vw,120px)] bottom-[70px] aspect-square rounded-full overflow-hidden border-[10px] border-paper shadow-[0_40px_70px_-30px_rgba(0,0,0,.6)] max-[761px]:right-6 max-[761px]:bottom-auto max-[761px]:border-[6px] ${pt}`}>
        <img src={h.pt.img} alt="" className="block size-full object-cover" />
        <span className="absolute inset-0 grid place-content-center justify-items-center gap-2.5 bg-[rgba(12,22,40,.5)] text-white text-[16px] max-[761px]:text-[12.5px] max-[761px]:gap-[5px]">
          <I k={h.pt.icon} className="size-[30px]" />{h.pt.label}
        </span>
      </a>
      <div className={`flex justify-between items-center gap-[30px] py-[26px] pl-[clamp(22px,4vw,64px)] ${ntPad} max-[761px]:block max-[761px]:pt-[22px] max-[761px]:px-3.5 max-[761px]:pb-[30px]`}>
        <dl className="grid grid-cols-[repeat(4,auto)] max-[761px]:grid-cols-2 max-[761px]:gap-y-4 max-[761px]:w-full">
          {h.facts.map((f, i) => (
            <div key={f[0]} className={CELL[i]}>
              <dt className="text-[11.5px] tracking-[.16em] uppercase opacity-70">{f[0]}</dt>
              <dd className="mt-1 font-display text-[clamp(22px,1.9vw,28px)] leading-[1.15] whitespace-nowrap [font-feature-settings:'lnum'_1] max-[761px]:text-[23px]">{f[1]}</dd>
            </div>
          ))}
        </dl>
        <div className="flex gap-3 flex-wrap max-[761px]:w-full max-[761px]:grid max-[761px]:grid-cols-2 max-[761px]:gap-2 max-[761px]:mt-[22px]">
          {h.acts.map(a => (
            <a key={a.label} href={a.href} className={`${BT} ${a.o ? BT_LINE : BT_INK} ${BT_MD} max-[761px]:px-2 max-[761px]:text-[11.5px] max-[761px]:tracking-[.1em]`}>
              {a.icon && <I k={a.icon} />}{a.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
