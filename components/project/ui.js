/* Shared pieces of the project pages: icons and the class lists that many sections use (old project.css .w, .f, .k, .bt, .seg ...). */

/* stroke icons (24 x 24) */
const P = {
  up: 'M12 20V5M6 11l6-6 6 6', down: 'M12 4v15M6 13l6 6 6-6', sky: 'M4 20V10h5v10M9 20V4h6v16M15 20V8h5v12', play: 'M8 5l11 7-11 7z', l: 'M19 12H5M11 6l-6 6 6 6', r: 'M5 12h14M13 6l6 6-6 6',
  dl: 'M12 4v11M7 11l5 5 5-5M4 20h16', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
  calc: 'M6 3h12v18H6zM9 7h6M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0',
  pool: 'M3 18c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0M8 15V6a2 2 0 0 1 4 0M16 15V6M8 10h8', club: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6', car: 'M4 16v-4l2-5h12l2 5v4M4 16h16M4 16v3M20 16v3',
  gym: 'M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10', tree: 'M12 21v-7M12 14c-4 0-6-2-6-5 0-4 3-6 6-6s6 2 6 6c0 3-2 5-6 5z',
  call: 'M5 4.5h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 6.4 6.4l1.3-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.5C10.5 20 4 13.5 3.5 6.2A1.6 1.6 0 0 1 5 4.5z',
  wa: 'M4 20l1.2-4A8.2 8.2 0 1 1 8 18.9zM9 8.6c.2 2.6 3.6 6 6.3 6.4l1-1.4-1.9-1-.9.8a5 5 0 0 1-2.4-2.4l.8-.9-1-1.9z',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5', img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',
  plan: 'M4 4h16v16H4zM4 11h7V4M11 20v-5M15 11h5M15 11v4', ok: 'M5 12.5l4.5 4.5L19 7.5',
};
export function I({ k, className = 'size-5', sw }) {
  return <svg className={`ico flex-none ${className}`} style={sw ? { strokeWidth: sw } : undefined} viewBox="0 0 24 24" aria-hidden="true"><path d={P[k]} /></svg>;
}

/* page width (.pj .w) */
export const W = 'max-w-[1440px] mx-auto px-gx';
/* display type (.pj .f); h2 size (.pj h2) */
export const F = 'font-display font-light leading-none tracking-[-.014em] [font-feature-settings:"lnum"_1] [&_em]:italic';
export const H2 = `${F} text-[clamp(40px,5vw,68px)]`;
/* small caps label (.pj .k), colour added by the caller */
export const K = 'text-[11px] tracking-[.26em] uppercase';
/* note line (.pj .note), colour added by the caller */
export const NOTE = 'text-[13px] leading-[1.6]';
/* the sample-rate tag (.smp) */
export const SMP = 'inline-block text-[10.5px] tracking-[.14em] uppercase px-[11px] py-1 rounded-full bg-[rgba(169,139,93,.18)] text-[#80653A]';
/* pill button (.bt): base + look + size */
export const BT = 'inline-flex items-center justify-center gap-[11px] rounded-full tracking-[.16em] uppercase whitespace-nowrap transition-[background-color,color] duration-300';
export const BT_INK = 'bg-ink text-paper hover:bg-ink-deep';
export const BT_LINE = 'border border-current';
export const BT_GOLD = 'bg-[linear-gradient(120deg,#C9A877,#E9D3A8_55%,#BC9660)] text-ink-deep';
export const BT_MD = 'min-h-[52px] px-7 text-[12px]';
/* segmented switch (.seg) and its buttons */
export const SEG = 'p-[5px] rounded-full border border-line';
export const SEG_MD = 'min-h-[42px] text-[14px]';
export const SEG_B = 'rounded-full whitespace-nowrap transition-[background-color,color] duration-300 aria-pressed:bg-ink aria-pressed:text-paper';
/* section head with a line of text on the right (.mp-h) */
export const MPH = 'flex justify-between items-end gap-x-[60px] gap-y-5 flex-wrap mb-[clamp(28px,3.4vw,48px)]';
export const MPH_P = 'max-w-[40ch] text-ink-mid text-[17px]';
/* fact line (.pj .ln) */
export function Ln({ k, v, bClass = '' }) {
  return (
    <div className="flex justify-between items-baseline gap-5 py-[13px] border-b border-line">
      <small className="text-[11.5px] tracking-[.16em] uppercase text-ink-mid">{k}</small>
      <b className={`font-display font-normal text-[23px] leading-[1.1] [font-feature-settings:"lnum"_1] text-right ${bClass}`}>{v}</b>
    </div>
  );
}
/* heading with an italic ending: ['Five towers, ', 'one garden.'] */
export const Em = ({ h }) => <>{h[0]}<em>{h[1]}</em></>;
/* rounded enlarge button (.ov-big) */
export const BIG = 'absolute right-4 bottom-4 size-[50px] rounded-full grid place-items-center bg-[rgba(251,248,242,.9)] text-ink shadow-[0_12px_26px_-12px_rgba(12,22,40,.55)]';
export const num = n => Number(n).toLocaleString('en-IN');
