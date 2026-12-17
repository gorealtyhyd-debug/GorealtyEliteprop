/* Builder partners: museum wall, one row of ruled plaques that scrolls by itself (pauses on hover). */
import Reveal from './Reveal';
import { h2, label, lede, sec, Hy } from './ui';

/* [name, logo file, look]: tall = taller logo, dk = white-lettered logo on a navy plaque */
const B = [['Prestige Group', 'prestige.svg', 'tall'], ['My Home Group', 'myhome.svg', 'dk'], ['Aparna Constructions', 'aparna.svg', 'tall'], ['Raghava Projects', 'raghava.svg'], ['DSR Group', 'dsr.png'], ['Myscape', 'myscape.svg', 'dk'], ['Auro Realty', 'auro.png'], ['Sri Sreenivasa Infra', 'sri-sreenivasa.png'], ['Vamsiram Builders', 'vamsiram.svg'],
  ['Meenakshi Group', 'meenakshi.jpg'], ['Giridhari Homes', 'giridhari.svg'], ['Candeur Constructions', 'candeur.png', 'dk'], ['Alekhya Homes', 'alekhya.svg'], ['Raichandani Group', 'raichandani.png'], ['SAS Infra', 'sas-infra.webp'], ['Western Constructions', 'western.png', 'dk'], ['Marvel Infra', 'marvel.svg'], ['Deepaditya Developers', 'deepaditya.png']];
const STAT = 'px-[clamp(18px,2.6vw,32px)]';
const STATS = [
  ['20+', 'Developers', 'pl-[clamp(18px,2.6vw,32px)] pr-[clamp(18px,2.6vw,32px)] max-[901px]:pl-0 max-[561px]:pr-3'],
  ['29', 'Elite projects', `${STAT} max-[561px]:px-3 border-l border-line`],
  ['100+', 'Projects promoted', 'pl-[clamp(18px,2.6vw,32px)] max-[561px]:pl-3 border-l border-line'],
];

function Plaque({ b: [n, f, m], hide }) {
  return (
    <div title={n} aria-hidden={hide || undefined}
      className={`relative w-[216px] h-[150px] flex-none flex flex-col items-center justify-center gap-3 px-[22px] py-5 border-r border-line transition-[background-color,background-image] duration-500 max-[561px]:w-[176px] max-[561px]:h-32
        before:content-[''] before:absolute before:inset-[14px] before:border before:border-[rgba(169,139,93,0)] before:transition-[border-color] before:duration-500 before:pointer-events-none hover:before:border-[rgba(169,139,93,.5)]
        ${m === 'dk' ? 'bg-ink hover:bg-ink-deep' : 'hover:bg-[radial-gradient(70%_70%_at_50%_40%,#fff,transparent)]'}`}>
      <img src={'/assets/builders/' + f} alt={hide ? '' : n} loading="lazy" decoding="async" className={`max-w-full object-contain ${m === 'tall' ? 'max-h-16' : 'max-h-[50px]'}`} />
      <small className={`text-[9px] tracking-[.24em] uppercase whitespace-nowrap ${m === 'dk' ? 'text-[rgba(251,248,242,.55)]' : 'text-ink-mid'}`}>{n}</small>
    </div>
  );
}

export default function Partners() {
  return (
    <section id="partners" className={`${sec} bg-paper-2 overflow-hidden`}>
      <div className="grid grid-cols-2 gap-[clamp(32px,5vw,60px)] items-end max-w-[1440px] mx-auto px-gx max-[901px]:grid-cols-1">
        <div>
          <Reveal className={`${label()} mb-[26px]`}>Builder partners</Reveal>
          <Reveal as="h2" d={1} className={h2}>We deal with <em>top<Hy />tier</em> builders.</Reveal>
        </div>
        <div>
          <Reveal as="p" d={2} className={`${lede} max-w-[52ch]`}>Long-standing relationships with Hyderabad’s most respected developers mean priority access, exclusive inventory and sharper pricing for our clients.</Reveal>
          <Reveal d={2} className="flex justify-end mt-[34px] max-[901px]:justify-start">
            {STATS.map(([v, t, c]) => (
              <div key={t} className={c}>
                <b className="block font-display font-light text-[length:clamp(40px,4.2vw,58px)] leading-none text-ink lining-nums">{v}</b>
                <span className="block mt-2.5 text-[10px] tracking-[.26em] uppercase text-ink-mid">{t}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
      <div aria-label="Our builder partners" className="group/wall mt-[clamp(48px,5vw,64px)] border-y border-line overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="flex w-max animate-[marquee_80s_linear_infinite] group-hover/wall:[animation-play-state:paused] motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:justify-center">
          {B.map(b => <Plaque key={b[0]} b={b} />)}
          {B.map(b => <Plaque key={'h' + b[0]} b={b} hide />)}
        </div>
      </div>
      <div className="flex justify-between gap-4 flex-wrap max-w-[1440px] mx-auto mt-[18px] px-gx text-[10.5px] tracking-[.24em] uppercase text-ink-mid">
        <span>Elite collection · 29 projects</span><span>Logos are the developers’ own</span>
      </div>
    </section>
  );
}
