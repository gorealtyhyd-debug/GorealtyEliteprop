/* Class strings shared by the home page sections (the old .sec, .label, .display, .h2, .lede and .pill styles). */

/* section padding (old .sec) */
export const sec = 'py-[clamp(72px,9vw,128px)]';

/* small capitals label with a rule before it; centred = rule on both sides */
export const label = (color = 'text-ink-mid', centred = false) =>
  `flex items-center gap-3.5 text-[11px] tracking-[.32em] uppercase ${color} before:content-[''] before:w-[46px] before:h-px before:bg-current before:flex-none` +
  (centred ? " justify-center after:content-[''] after:w-[46px] after:h-px after:bg-current after:flex-none" : '');

/* display headings (Cormorant light); h2 = the standard section heading size */
export const display = 'font-display font-light leading-[1.02] tracking-[-.01em]';
export const h2 = `${display} text-[length:clamp(40px,5.2vw,80px)]`;
export const lede = 'text-[length:clamp(15px,1.15vw,18px)] leading-[1.75] text-ink-mid text-pretty';

/* buttons: pill(colours, padding) */
export const pill = (look = 'ink', pad = 'px-[30px] py-4') =>
  `inline-flex items-center justify-center gap-3 rounded-full text-[12px] tracking-[.2em] uppercase whitespace-nowrap border transition-[background-color,color,border-color] duration-[350ms] ease-lux ${pad} ` +
  (look === 'ink' ? 'bg-ink text-paper border-ink hover:bg-ink-deep' : 'bg-paper text-ink border-transparent hover:bg-sand');

/* Cormorant's hyphen is long; headings use a plain short hyphen */
export const Hy = () => <span className="font-sans font-light not-italic text-[.8em] px-[.02em]">-</span>;
