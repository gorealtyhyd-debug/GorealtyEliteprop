/* Cities: five pastel cards with line-art skylines that rise into view, over a faint skyline backdrop that drifts sideways.
   Below 1100px the cards become a sideways-scrolling row. */
import Reveal from './Reveal';
import { ART, skyline } from './cityArt';
import { display, label, sec } from './ui';

/* [key, name, note, link, coming soon, card colour, text colour] */
const CITIES = [
  ['hyd', 'Hyderabad', 'Headquarters', '#projects', 0, '#E2E5CF', '#5C6A3A'],
  ['blr', 'Bangalore', 'Electronic City office', '#enquire', 0, '#F3DCC0', '#A8692E'],
  ['dxb', 'Dubai', 'NRI desk', '#enquire', 0, '#F5E2E5', '#9C5063'],
  ['pun', 'Pune', '', '#enquire', 1, '#E8E4F4', '#6F62A8'],
  ['che', 'Chennai', '', '#enquire', 1, '#CFE7E2', '#327F74'],
];
const BG = skyline();

export default function Cities() {
  return (
    <section id="cities" className={`${sec} px-gx relative overflow-hidden text-center`}>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[clamp(220px,26vw,380px)] text-[rgba(21,35,61,.075)] pointer-events-none">
        <svg data-m="citybg" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" className="size-full">
          <path d={BG} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="max-w-[1000px] mx-auto">
        <Reveal className={label('text-ink-mid', true)}>Our presence</Reveal>
        <Reveal as="h2" d={1} className={`${display} text-[length:clamp(40px,4.6vw,70px)] mt-6`}>Explore properties in <em>top cities</em></Reveal>
        <Reveal as="p" d={2} className="mt-[18px] mx-auto text-[length:clamp(15px,1.15vw,18px)] text-ink-mid">Look for your new address in the cities you love.</Reveal>
      </div>
      <div className="relative z-1 grid grid-cols-5 gap-[clamp(14px,1.6vw,24px)] mt-[clamp(44px,5vw,64px)] text-left
        max-[1101px]:flex max-[1101px]:overflow-x-auto max-[1101px]:snap-x max-[1101px]:snap-mandatory max-[1101px]:scroll-px-gx max-[1101px]:-mx-gx max-[1101px]:px-gx max-[1101px]:pt-2 max-[1101px]:pb-[18px] max-[1101px]:[scrollbar-width:none] max-[1101px]:[&::-webkit-scrollbar]:hidden">
        {CITIES.map(([k, n, m, h, soon, bg, fg], i) => (
          <Reveal key={k} as="a" d={i % 3} href={h} aria-label={n + (soon ? ' (coming soon)' : '')} style={{ '--bg': bg, '--fg': fg }}
            className="group/cc relative flex flex-col bg-(--bg) text-(--fg) rounded-md aspect-[.84] pt-[clamp(20px,2vw,28px)] px-[clamp(20px,2vw,28px)] overflow-hidden hover:-translate-y-2 max-[1101px]:flex-[0_0_min(270px,72vw)] max-[1101px]:snap-start">
            <h3 className="font-display font-normal text-[length:clamp(26px,2.2vw,34px)] leading-none text-ink">{n}</h3>
            {m && <div className="mt-2.5 text-[10px] tracking-[.24em] uppercase">{m}</div>}
            {soon ? <span className="self-start mt-2.5 text-[9px] tracking-[.22em] uppercase border border-current rounded-full px-[9px] py-1">Coming soon</span> : null}
            {/* the art is always drawn; it rises into view together with its card */}
            <svg viewBox="0 0 240 160" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[k] }}
              className="home-art mt-auto -mx-[6%] w-[112%] max-w-none h-auto overflow-visible origin-bottom transition-[transform,scale,clip-path] duration-[800ms,800ms,900ms] delay-[0s,0s,.1s] ease-lux group-hover/cc:scale-[1.03]
                [clip-path:inset(100%_-12%_-2%_-12%)] group-data-[in=true]/cc:[clip-path:inset(-30%_-12%_-2%_-12%)] motion-reduce:[clip-path:none]" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
