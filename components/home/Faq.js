/* Home page FAQ & Hyderabad Corridor Guide: answers high-intent buyer & local search questions
   with matching FAQPage JSON-LD for Google Rich Results and AI search (GEO). */
import Link from 'next/link';
import Reveal from './Reveal';
import { h2, label, sec } from './ui';
import { SEO_COLLECTIONS } from '@/lib/seoCollections';
import { faqSchema, jsonLdScript } from '@/lib/seo';

export const HOME_FAQS = [
  {
    q: 'Why choose GoRealty Property Hub when searching for a real estate company near me in Hyderabad?',
    a: 'Headquartered at 408, AVK Sri Harsha Icon in Nanakramguda, Financial District, GoRealty Property Hub is a FinTech-founded real estate advisory firm with 10+ years in Hyderabad. We recommend TS RERA-verified projects only, back every shortlist with registry data, negotiate direct developer pricing, and support buyers through snag inspection, handover, leasing, interiors and resale.',
  },
  {
    q: 'Which RERA-approved 3 BHK apartments are for sale in Hyderabad through GoRealty?',
    a: 'GoRealty shortlists verified 3 BHK apartments across West Hyderabad including Prestige Clairemont and Prestige Beverly Hills in Kokapet, The Marquise, DSR Skymarq in Puppalaguda, One Oak in Manchirevula, The Art in Bandlaguda Jagir (ready to move), Alekhya Rise, Fortune One, and Aparna One.',
  },
  {
    q: 'What are the best new launch projects in Kokapet and Neopolis, Hyderabad?',
    a: 'Key RERA-registered new launch and under-construction towers in Kokapet and the 530-acre HMDA Neopolis belt include Prestige Clairemont, Skyven, Prestige Beverly Hills, DSR Valar, The Marquise, Eka One by Raichandanis, SAS Crown, and CINQ by Raghava in the adjacent Financial District.',
  },
  {
    q: 'How does GoRealty assist NRIs investing in Hyderabad real estate from Dubai or the USA?',
    a: 'Our dedicated Dubai NRI desk and USA office coordinate live video site visits, independent RERA and title due diligence, bank home-loan sanctions, Power of Attorney (PoA) SRO registration, pre-handover snag checks, interior setup, and verified tenant placement.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className={`${sec} px-gx bg-paper-2 text-ink`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema(HOME_FAQS)) }} />
      <div className="max-w-[1416px] mx-auto grid grid-cols-[.95fr_1.15fr] max-[961px]:grid-cols-1 gap-[clamp(36px,5vw,84px)] items-start">
        <div>
          <Reveal className={label('text-ink-mid')}>Hyderabad Buyer Guide</Reveal>
          <Reveal as="h2" d={1} className={`${h2} text-ink mt-[22px]`}>Questions buyers <em className="italic">ask first.</em></Reveal>
          <Reveal as="p" d={2} className="mt-5 max-w-[44ch] text-[16px] leading-[1.75] text-ink-mid">
            Whether you are comparing 3 BHK apartments for sale, evaluating a new launch in Kokapet or Neopolis, or looking for a trusted real estate advisory firm near Financial District, start with clear numbers.
          </Reveal>
          <Reveal d={3} className="mt-8 pt-6 border-t border-line">
            <span className="block text-[10px] tracking-[.28em] uppercase text-brass mb-3.5">Explore by corridor &amp; need</span>
            <div className="flex flex-wrap gap-2">
              {SEO_COLLECTIONS.map(c => (
                <Link key={c.slug} href={`/hyderabad/${c.slug}`}
                  className="px-4 py-2 rounded-full text-[12.5px] border border-line bg-paper text-ink hover:bg-ink hover:text-paper hover:border-ink transition-colors duration-300">
                  {c.shortLabel}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal d={1} className="bg-paper rounded-[28px] border border-line px-8 py-4 max-[561px]:px-5 divide-y divide-line">
          {HOME_FAQS.map((item, idx) => (
            <details key={item.q} open={idx === 0} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between items-start gap-4 font-display font-normal text-[clamp(22px,2vw,27px)] leading-[1.2] text-ink">
                <span>{item.q}</span>
                <span aria-hidden="true" className="text-brass text-[20px] leading-none pt-1 transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[15.5px] leading-[1.75] text-ink-mid">{item.a}</p>
            </details>
          ))}
          <div className="py-5 flex items-center justify-between gap-4">
            <span className="text-[13.5px] text-ink-mid">Buying, selling, RERA, home loans, taxes, NRI &amp; Vastu</span>
            <Link href="/faq" className="text-[11px] tracking-[.2em] uppercase text-ink border-b border-ink/40 pb-0.5 hover:border-ink whitespace-nowrap shrink-0">
              All Real Estate FAQs →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
