/* About: the statement (words light up on scroll), the team line and the founders; a circular photo with a brass ring and the brand line circling it. */
import Reveal from './Reveal';
import Manifesto from './Manifesto';
import { label, sec } from './ui';

const AVATAR = <svg viewBox="0 0 76 76" fill="currentColor" aria-hidden="true" className="absolute inset-0 size-full text-[rgba(21,35,61,.26)]"><circle cx="38" cy="30" r="13" /><path d="M11 78c2-18 12-27 27-27s25 9 27 27z" /></svg>;
/* Founders: names and designations are from gorealtyprophub.com. The photos are still placeholders: put a square photo inside each circle as an img tag. */
const TEAM = [['Bharath S', 'Founder & Managing Director'], ['Murali S', 'Co-Founder & Managing Director']];

export default function About() {
  return (
    <section id="about" className={`${sec} px-gx relative overflow-hidden`}>
      <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] gap-[clamp(36px,6vw,96px)] items-center max-w-[1320px] mx-auto max-[981px]:grid-cols-1">
        <div>
          <Reveal className={label()}>About GoRealty</Reveal>
          <Manifesto />
          <Reveal as="p" className="max-w-[60ch] mt-7 text-[length:clamp(15.5px,1.15vw,18px)] leading-[1.9] text-ink-mid text-pretty">At GoRealty Property Hub, Hyderabad Real Estate Leading Investment Destination, we bridge the gap between property seekers and smart investments. With deep market insights and a strong presence across Hyderabad, we help individuals, NRIs, and investors make informed real estate decisions. Whether it’s premium apartments, villas, or land parcels, our goal is simple — to turn your real estate dreams into long-term growth and wealth.</Reveal>
          <Reveal className="mt-7">
            <b className="block font-display italic font-normal text-[28px] text-ink">— Team GoRealty</b>
            <small className="block mt-1.5 text-[10px] tracking-[.3em] uppercase text-ink-soft">GoRealty Property Hub LLP · Nanakramguda, Hyderabad</small>
          </Reveal>
          <Reveal className="flex flex-col mt-[30px] border-t border-line">
            {TEAM.map(([n, r]) => (
              <figure key={n} className="flex items-center gap-[22px] py-4 border-b border-line max-[521px]:gap-4">
                <div className="relative size-[92px] rounded-full overflow-hidden flex-none bg-sand shadow-[0_0_0_3px_var(--color-paper),0_0_0_4px_var(--color-brass)] max-[521px]:size-[76px]">{AVATAR}</div>
                <figcaption>
                  <b className="block font-display italic font-medium text-[29px] leading-[1.1] text-ink max-[521px]:text-[25px]">{n}</b>
                  <small className="block mt-[7px] text-[10px] tracking-[.26em] uppercase text-ink-mid">{r}</small>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
        <Reveal as="figure" d={1} className="relative mr-[34px] justify-self-end w-full max-w-[470px] max-[981px]:justify-self-center max-[981px]:max-w-[min(440px,calc(100%-84px))] max-[981px]:mt-[52px] max-[981px]:mx-auto max-[981px]:mb-2.5">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-[14px] border border-brass rounded-full opacity-60" />
            <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -inset-9 w-[calc(100%+72px)] h-[calc(100%+72px)] max-w-none animate-[orbit_70s_linear_infinite]">
              <defs><path id="orbPath" d="M100 100m-95 0a95 95 0 1 1 190 0a95 95 0 1 1-190 0" /></defs>
              <text className="font-sans text-[5px] tracking-[1.9px] uppercase fill-ink-mid"><textPath href="#orbPath" textLength="590" lengthAdjust="spacing">GoRealty Property Hub · Hyderabad · Bangalore · Dubai · Turning real estate dreams into profitable investments ·</textPath></text>
            </svg>
            <div className="relative aspect-square rounded-full overflow-hidden bg-sand">
              <img src="/assets/img/stock/28586227.jpg" alt="A stone villa and its pool at dusk" loading="lazy" decoding="async" data-px="-8" className="w-full h-[116%] max-w-none object-cover will-change-transform" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
