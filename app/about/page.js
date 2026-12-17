/* About page ("Four promises", design V10): hero with two framed photos, promise marquee, four promise cards,
   the record, who we work for, services, founders, team, and a closing band. */
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CountUp from '@/components/about/CountUp';
import { buildMetadata, breadcrumbSchema, jsonLdScript } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About GoRealty — Real Estate Advisory Firm, Hyderabad',
  description:
    'FinTech-founded real estate advisory firm in Nanakramguda, Hyderabad. RERA-verified projects, registry data, Dubai NRI desk & full after-sales care.',
  path: '/about',
  keywords: [
    'real estate company near me',
    'real estate firm near me Hyderabad',
    'GoRealty Property Hub Nanakramguda',
    'property advisory firm Financial District',
  ],
  image: '/assets/img/stock/10647324.jpg',
});
export const viewport = { themeColor: '#0C1628' };

/* shared looks */
const W = 'px-gx max-w-[1560px] mx-auto';
const D = 'font-display font-light tracking-[-.014em] leading-none';
const K = 'block text-[10.5px] tracking-[.3em] uppercase text-ink-mid';
const P = 'text-[16.5px] leading-[1.8] text-ink-mid';
const COV = 'w-full h-full object-cover';
const BTN = 'shim inline-flex items-center gap-3 h-[52px] px-7 rounded-full text-[11.5px] tracking-[.2em] uppercase whitespace-nowrap transition-colors duration-300';
const TEL = 'text-[13px] tracking-[.16em] border-b border-transparent transition-colors duration-300 hover:border-current';
const HD = 'flex justify-between items-end gap-10 mb-14 max-[641px]:flex-col max-[641px]:items-start max-[641px]:gap-[18px] max-[641px]:mb-9';
const H2 = `${D} text-[clamp(46px,5.2vw,72px)] mt-[14px]`;
const ICO = 'ico size-[18px]';

const PROMISES = [
  ['Verified, or not shown.', 'We recommend RERA-verified projects only. Titles, approvals and timelines are checked before you see a brochure.', '39135603', 'bg-[#EFE7DA] top-[110px]'],
  ['Numbers before adjectives.', 'Prices, absorption and rental yields come from registry-backed market data, not from a sales pitch.', '40651442', 'bg-[#E5DCCB] top-[126px]'],
  ['Fewer, better options.', 'A shortlist of three that fit you beats a list of thirty that fit no one.', '33529500', 'bg-ink text-paper top-[142px]'],
  ['With you after the sale.', 'Snag inspection, handover, tenants, interiors and resale: the relationship does not end at registration.', '28586227', 'bg-ink-deep text-paper top-[158px] mb-0!'],
];
const MARQUEE = ['RERA-verified projects only', 'Registry-backed market data', 'NRI desk in Dubai', 'Shortlists of three', 'With you after the sale'];
const BUYERS = [
  { img: '6980724', stat: '3', statText: 'Projects on your shortlist', who: '01 · Homebuyers', icon: <><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" /></>,
    h: <>Your first home, <em className="italic">or your next.</em></>, p: 'We match location, size and budget to your family, school runs and commute, then walk every site with you.', ck: ['Locations matched to schools and commute', 'Accompanied site visits', 'Help with home loans'] },
  { img: '39135603', stat: '1', statText: 'Point of contact, start to finish', who: '02 · NRIs', icon: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5s1.2-6.1 3.8-8.5z" /></>,
    h: <>Buying from abroad, <em className="italic">without guesswork.</em></>, p: 'Our Dubai desk works in your time zone. Video site visits, verified documents and one point of contact from booking to registration.', ck: ['Video site visits', 'Documents verified before you pay', 'One contact, booking to registration'] },
  { img: '40651442', stat: '100+', statText: 'Projects tracked and promoted', who: '03 · Investors', icon: <><path d="M4 19.5h16" /><path d="M4 15.5 9 10.5l3.5 3L20 6" /><path d="M15.5 6H20v4.5" /></>,
    h: <>A decision, <em className="italic">not a guess.</em></>, p: 'Registry-backed numbers on prices, absorption and rentals, so every purchase earns its place in your portfolio.', ck: ['Registry-backed price trends', 'Rental yield and resale view', 'Pre-launch and early inventory'] },
];
const SERVICES = [
  ['01', 'Shortlisting', 'Three projects that fit your brief, with the reasons in writing.'],
  ['02', 'Site visits', 'Accompanied visits, in person or on video for NRI clients.'],
  ['03', 'Pricing & negotiation', 'Builder relationships that get you sharper pricing and better units.'],
  ['04', 'Documents & loans', 'RERA, title and approval checks, and help with home loans.'],
  ['05', 'After the sale', 'Handover, snag inspection, interiors, tenants and resale.'],
];
const FOUNDERS = [['Bharath S', 'Founder', 'Founder & Managing Director'], ['Murali S', 'Co-Founder', 'Co-Founder & Managing Director']];
const TEAM = [
  ['Sales', '4 advisors', [['NC', 'Naveen Chakravarthi'], ['VR', 'Veera Rathod'], ['SR', 'Shobha Rani'], ['S', 'Sunitha']]],
  ['IT & Operations', '2 people', [['PK', 'S Pavan Kumar'], ['R', 'Rohith']]],
];

export default function About() {
  const crumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About GoRealty', path: '/about' },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(crumbs) }} />
      <Header light current="about" />
      <main className="relative overflow-hidden bg-paper text-ink">
        {/* hero */}
        <div className={`${W} grid grid-cols-[1fr_520px] gap-20 items-center pt-[150px] pb-[110px] max-[1101px]:grid-cols-1 max-[1101px]:gap-14 max-[1101px]:pt-[130px] max-[1101px]:pb-20 max-[641px]:pt-[112px]`}>
          <div>
            <nav aria-label="Breadcrumb" className="text-[10.5px] tracking-[.3em] uppercase text-ink-mid"><Link href="/" className="hover:text-ink">Home</Link> · About</nav>
            <h1 className={`${D} text-[clamp(64px,8vw,124px)] leading-[.94]! mt-6`}>Four promises, <em className="italic">kept every time.</em></h1>
            <p className="font-display font-light text-[clamp(24px,2.4vw,34px)] leading-[1.28] tracking-[-.005em] text-ink-mid mt-[30px] max-w-[24ch]">Where property seekers meet smart investments. Turning real estate dreams into profitable investments.</p>
            <div className="flex gap-[18px] items-center flex-wrap mt-9">
              <a className={`${BTN} bg-ink text-paper hover:bg-ink-deep`} href="/#enquire">Enquire now</a>
              <a className={TEL} href="tel:+919989860099">+91 99898 60099</a>
            </div>
          </div>
          <div aria-hidden="true" className="relative h-[640px] max-[1101px]:h-[520px] max-[1101px]:max-w-[560px] max-[641px]:h-[400px]">
            <div className="absolute top-0 left-0 right-[70px] bottom-[90px] max-[641px]:right-10 max-[641px]:bottom-[70px] overflow-hidden rounded-[200px_200px_6px_6px] shadow-[0_40px_70px_-32px_rgba(12,22,40,.55)]"><img className={COV} src="/assets/img/stock/10647324.jpg" alt="" /></div>
            <div className="absolute right-0 bottom-0 w-[240px] h-[300px] border-8 max-[641px]:w-[150px] max-[641px]:h-[190px] max-[641px]:border-[6px] border-paper overflow-hidden shadow-[0_40px_70px_-32px_rgba(12,22,40,.55)]"><img className={COV} src="/assets/img/stock/7534561.jpg" alt="" /></div>
          </div>
        </div>

        {/* promise marquee */}
        <div aria-hidden="true" className="overflow-hidden border-y border-line py-[22px]">
          <div className="flex w-max animate-marquee">
            {[...MARQUEE, ...MARQUEE].map((t, i) => <span key={i} className="contents"><span className="text-[12px] tracking-[.3em] uppercase px-7 whitespace-nowrap text-ink-mid">{t}</span><i className="not-italic text-brass">✦</i></span>)}
          </div>
        </div>

        {/* the four promises: cards that stack as you scroll */}
        <div className={`${W} pt-[130px] pb-[120px] max-[641px]:pt-[84px] max-[641px]:pb-20`}>
          <div className="flex justify-between items-end gap-10 mb-[60px] max-[641px]:flex-col max-[641px]:items-start max-[641px]:mb-9">
            <h2 className={`${D} text-[clamp(46px,5.4vw,72px)]`}>What you can <em className="italic">hold us to.</em></h2>
            <p className={`${P} max-w-[40ch]`}>We are GoRealty Property Hub, a real estate advisory in Hyderabad. We help homebuyers, NRIs and investors choose property the way a good analyst chooses an investment: with data, with patience, and with nothing hidden.</p>
          </div>
          <div>
            {PROMISES.map(([b, p, img, look], i) => (
              <article key={b} className={`sticky ${look} grid grid-cols-[120px_1fr_440px] gap-[50px] items-center py-[50px] px-14 rounded-[30px] mb-7 shadow-[0_-24px_50px_-30px_rgba(12,22,40,.45)] min-h-[330px]
                max-[1101px]:grid-cols-[80px_1fr] max-[1101px]:gap-7 max-[1101px]:p-10
                max-[641px]:relative max-[641px]:top-auto! max-[641px]:grid-cols-1 max-[641px]:gap-4 max-[641px]:py-[30px] max-[641px]:px-[26px] max-[641px]:rounded-3xl max-[641px]:mb-4 max-[641px]:min-h-0`}>
                <span className="lnum font-display font-light text-[110px] max-[641px]:text-[72px] leading-[.8] text-brass">{i + 1}</span>
                <div><b className="block font-display font-light text-[clamp(36px,4vw,56px)] leading-none">{b}</b><p className="mt-4 text-[16px] max-w-[44ch] opacity-80">{p}</p></div>
                <div className="h-[230px] max-[1101px]:col-span-full max-[1101px]:h-[220px] max-[641px]:h-[190px] rounded-[18px] overflow-hidden"><img className={COV} src={`/assets/img/stock/${img}.jpg`} alt="" loading="lazy" /></div>
              </article>
            ))}
          </div>
        </div>

        {/* the record */}
        <div className={`${W} grid grid-cols-3 pt-[120px] pb-5 text-center max-[641px]:grid-cols-1 max-[641px]:gap-[34px] max-[641px]:pt-[70px]`}>
          {[[100, 'Projects promoted'], [10, 'Years in Hyderabad'], [1000, 'Satisfied customers']].map(([n, t]) => (
            <div key={t}><CountUp to={n} className="tnum-lnum block font-display font-light text-[clamp(72px,9vw,130px)] leading-[.85]" /><small className="text-[10.5px] tracking-[.28em] uppercase text-ink-mid">{t}</small></div>
          ))}
        </div>

        {/* who we work for + services (sand band) */}
        <div className="bg-paper-2 py-[120px] max-[641px]:pt-[76px] max-[641px]:pb-20">
          <div className={W}>
            <div className={HD}>
              <div><span className={K}>Who we work for</span><h2 className={H2}>One method, <em className="italic">three kinds</em> of buyer.</h2></div>
              <p className={`${P} max-w-[44ch]`}>Whether it is your first home, a purchase from abroad or the next asset in a portfolio, the work is the same: understand the brief, check everything, and bring back only what fits.</p>
            </div>
            <div className="border-t border-line">
              {BUYERS.map((x, i) => {
                const even = i % 2 === 1;
                return (
                  <article key={x.who} className="group grid grid-cols-[1.05fr_1fr] max-[901px]:grid-cols-1 gap-[clamp(48px,6vw,96px)] max-[901px]:gap-[34px] items-center py-[clamp(48px,5vw,72px)] max-[641px]:py-10 border-b border-line">
                    <div className={`relative ${even ? 'order-2 max-[901px]:order-none pl-[18px] pb-[18px] before:inset-[18px_18px_0_0]' : 'pr-[18px] pb-[18px] before:inset-[18px_0_0_18px]'}
                      before:content-[''] before:absolute before:border before:border-[rgba(169,139,93,.55)] before:rounded-[26px]
                      max-[641px]:pl-0 max-[641px]:pr-3 max-[641px]:pb-3 max-[641px]:before:inset-[12px_0_0_12px] max-[641px]:before:rounded-[22px]`}>
                      <div className="relative h-[clamp(320px,30vw,440px)] max-[641px]:h-[260px] rounded-3xl max-[641px]:rounded-[20px] overflow-hidden shadow-[0_40px_70px_-44px_rgba(12,22,40,.6)]">
                        <img className={`${COV} transition-transform duration-[1400ms] ease-lux group-hover:scale-105`} src={`/assets/img/stock/${x.img}.jpg`} alt="" loading="lazy" />
                      </div>
                      <div className={`absolute bottom-11 ${even ? 'right-[26px]' : 'left-[26px]'} max-[641px]:left-4 max-[641px]:right-auto max-[641px]:bottom-7 pt-4 px-[22px] pb-[15px] max-[641px]:py-3 max-[641px]:px-4 rounded-2xl bg-[rgba(251,248,242,.82)] backdrop-blur-[16px] backdrop-saturate-150 border border-white/60 shadow-[0_20px_40px_-24px_rgba(12,22,40,.5)]`}>
                        <b className="lnum block font-display font-light text-[42px] max-[641px]:text-[32px] leading-none text-ink">{x.stat}</b>
                        <small className="block mt-1.5 text-[9.5px] tracking-[.24em] uppercase text-ink-mid">{x.statText}</small>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-[14px] text-[10.5px] tracking-[.3em] uppercase text-brass">
                        <span className="size-[42px] rounded-full grid place-items-center bg-paper text-ink shadow-[inset_0_0_0_1px_rgba(169,139,93,.5)]"><svg viewBox="0 0 24 24" aria-hidden="true" className={ICO}>{x.icon}</svg></span>
                        <span>{x.who}</span><i className="flex-none w-14 h-px bg-brass" />
                      </div>
                      <h3 className={`${D} mt-[22px] text-[clamp(40px,4.2vw,60px)] max-[641px]:text-[40px] leading-[1.02]!`}>{x.h}</h3>
                      <p className={`${P} mt-[18px] max-w-[46ch]`}>{x.p}</p>
                      <ul className="mt-7 pt-6 border-t border-line grid grid-cols-2 max-[641px]:grid-cols-1 gap-y-[14px] gap-x-7">
                        {x.ck.map(c => <li key={c} className="tick flex gap-3 items-start text-[15px] leading-[1.5] text-ink">{c}</li>)}
                      </ul>
                      <a href="/#enquire" className="inline-flex items-center gap-3 hover:gap-[18px] mt-[34px] pb-1.5 text-[11px] tracking-[.22em] uppercase text-ink border-b border-ink transition-[gap,color,border-color] duration-[400ms,300ms,300ms] ease-lux hover:text-brass hover:border-brass">
                        Talk to an advisor <svg viewBox="0 0 24 24" aria-hidden="true" className={ICO}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <ol className="grid grid-cols-5 max-[1101px]:grid-cols-3 max-[1101px]:gap-y-2.5 max-[641px]:grid-cols-1 pt-3">
              {SERVICES.map(([n, b, s], i) => (
                <li key={n} className={`pt-7 pr-6 pb-1.5 ${i === 4 ? '' : 'border-r border-line mr-6'} ${i === 2 ? 'max-[1101px]:border-r-0 max-[1101px]:mr-0' : ''}
                  max-[641px]:border-r-0 max-[641px]:mr-0 max-[641px]:py-5 max-[641px]:px-0 max-[641px]:border-b max-[641px]:border-line max-[641px]:grid max-[641px]:grid-cols-[40px_1fr] max-[641px]:gap-x-2`}>
                  <i className="lnum not-italic font-display text-[20px] text-brass max-[641px]:row-span-2 max-[641px]:pt-[3px]">{n}</i>
                  <b className="block mt-3 max-[641px]:mt-0 font-display font-normal text-[25px] leading-[1.05]">{b}</b>
                  <span className="block mt-2.5 text-[14px] leading-[1.7] text-ink-mid">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* founders: two tall portrait cards */}
        <div className={`${W} grid grid-cols-[1.1fr_1fr_1fr] max-[1101px]:grid-cols-2 gap-9 max-[641px]:gap-4 items-end pt-[130px] pb-[120px] max-[641px]:py-[76px]`}>
          <div className="max-[1101px]:col-span-full">
            <span className={K}>Behind the promises</span>
            <h2 className={H2}>The <em className="italic">founders.</em></h2>
            <p className={`${P} mt-[18px]`}>GoRealty was founded by software professionals from finance technology, with careers at JP Morgan and Wells Fargo. They brought the habits of that world to property: check the data, read the documents, compare before you commit.</p>
            <blockquote className="mt-[30px] pl-[22px] border-l-2 border-brass font-display italic font-light text-[clamp(22px,2vw,28px)] leading-[1.3] text-ink">“Over more than ten years in Hyderabad real estate, that discipline has become our method.”</blockquote>
          </div>
          {FOUNDERS.map(([name, tag, role]) => (
            <figure key={name} className="m-0 max-[1101px]:max-w-[340px] max-[1101px]:w-full max-[1101px]:justify-self-center">
              <div role="img" aria-label={`Portrait of ${name} to follow`} className="relative bg-sand overflow-hidden aspect-[4/5] rounded-[180px_180px_22px_22px] max-[641px]:rounded-[120px_120px_16px_16px] shadow-[0_40px_70px_-40px_rgba(12,22,40,.55)]
                before:content-[''] before:absolute before:inset-3 before:rounded-[170px_170px_14px_14px] max-[641px]:before:inset-2 max-[641px]:before:rounded-[112px_112px_10px_10px] before:border before:border-[rgba(169,139,93,.45)] before:pointer-events-none">
                <svg viewBox="0 0 76 76" fill="currentColor" aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 w-[88%] -bottom-[4%] text-[rgba(21,35,61,.18)]"><circle cx="38" cy="30" r="13" /><path d="M11 78c2-18 12-27 27-27s25 9 27 27z" /></svg>
                <span className="absolute left-1/2 -translate-x-1/2 bottom-5 max-[641px]:bottom-3 py-2 px-4 max-[641px]:py-1.5 max-[641px]:px-[11px] rounded-full bg-ink text-paper text-[9.5px] max-[641px]:text-[8px] tracking-[.26em] max-[641px]:tracking-[.2em] uppercase whitespace-nowrap">{tag}</span>
              </div>
              <figcaption className="mt-[22px] text-center">
                <b className="block font-display font-normal text-[32px] max-[641px]:text-[24px] leading-[1.1]">{name}</b>
                <small className="block mt-2 text-[10px] max-[641px]:text-[8.5px] tracking-[.24em] max-[641px]:tracking-[.16em] max-[641px]:leading-[1.6] uppercase text-ink-mid">{role}</small>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* team: groups of name plates with monograms */}
        <div className="bg-paper-2 pt-[120px] pb-[130px] max-[641px]:pt-[76px] max-[641px]:pb-20">
          <div className={W}>
            <div className={HD}>
              <div><span className={K}>The team</span><h2 className={H2}>The people <em className="italic">you’ll meet.</em></h2></div>
              <p className={`${P} max-w-[42ch]`}>Your advisor, the person who keeps the paperwork moving, and the team that keeps you informed. Small enough to know every client by name.</p>
            </div>
            {TEAM.map(([g, count, people], gi) => (
              <div key={g} className={gi ? 'mt-14' : 'mt-5'}>
                <div className="flex items-baseline justify-between gap-4 pb-4 mb-[22px] border-b border-line">
                  <b className="font-display font-normal text-[30px] leading-none">{g}</b><span className="text-[10px] tracking-[.26em] uppercase text-brass">{count}</span>
                </div>
                <div className="grid grid-cols-4 max-[1101px]:grid-cols-2 gap-[18px] max-[641px]:gap-3">
                  {people.map(([mono, name]) => (
                    <div key={name} className="group relative flex flex-col items-center text-center pt-[34px] px-[18px] pb-7 max-[641px]:pt-[26px] max-[641px]:px-2.5 max-[641px]:pb-[22px] rounded-[22px] max-[641px]:rounded-[18px] bg-paper border border-line transition-[transform,box-shadow,border-color] duration-500 ease-lux hover:-translate-y-[5px] hover:border-[rgba(169,139,93,.6)] hover:shadow-[0_30px_50px_-34px_rgba(12,22,40,.5)]">
                      <span className="size-[88px] max-[641px]:size-16 rounded-full grid place-items-center bg-sand font-display font-normal text-[32px] max-[641px]:text-[24px] tracking-[.04em] text-ink shadow-[0_0_0_4px_var(--color-paper),0_0_0_5px_rgba(169,139,93,.6)] transition-colors duration-500 group-hover:bg-ink group-hover:text-brass-lt">{mono}</span>
                      <b className="block mt-[22px] max-[641px]:mt-4 font-display font-normal text-[24px] max-[641px]:text-[20px] leading-[1.1]">{name}</b>
                      <small className="block mt-2 text-[9.5px] max-[641px]:text-[8.5px] tracking-[.22em] max-[641px]:tracking-[.16em] max-[641px]:leading-[1.6] uppercase text-ink-mid">{g}</small>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* closing */}
        <div data-dark className="bg-ink text-paper px-gx pt-[100px] pb-[100px] max-[641px]:py-[70px]">
          <div className="flex justify-between items-end gap-10 flex-wrap max-w-[1416px] mx-auto">
            <div>
              <span className="block text-[10.5px] tracking-[.3em] uppercase text-[rgba(251,248,242,.62)]">Enquire</span>
              <h2 className={`${D} mt-[14px] text-[clamp(44px,6vw,92px)]`}>Let’s find your <em className="italic">perfect</em> property.</h2>
              <p className="mt-4 max-w-[46ch] text-[16.5px] leading-[1.8] text-[rgba(251,248,242,.74)]">Tell us what you are looking for. An advisor will call you back with a considered shortlist.</p>
            </div>
            <div className="flex gap-[18px] items-center flex-wrap">
              <a className={`${BTN} bg-paper text-ink hover:bg-white`} href="/#enquire">Enquire now</a>
              <a className={TEL} href="tel:+919989860099">+91 99898 60099</a>
            </div>
          </div>
          <div className="flex flex-wrap gap-y-6 gap-x-14 max-w-[1416px] mx-auto mt-10 pt-[30px] border-t border-line-lt text-[14px] text-[rgba(251,248,242,.72)]">
            {[['Hyderabad', 'Head office · 408 AVK Sri Harsha Icon, Nanakramguda'], ['Dubai', 'NRI investment desk'], ['Bangalore', 'Partner office']].map(([b, t]) => <div key={b}><b className="block font-display font-normal text-[26px] text-paper">{b}</b>{t}</div>)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
