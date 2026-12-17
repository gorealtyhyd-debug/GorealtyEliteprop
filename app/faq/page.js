/* Comprehensive Real Estate FAQs page (/faq) for GoRealty Property Hub.
   Includes full FAQPage + BreadcrumbList JSON-LD for Google Search & AI engines (GEO). */
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqHub from '@/components/faq/FaqHub';
import { FAQ_CATEGORIES, ALL_FAQS } from '@/lib/faqs';
import { SEO_COLLECTIONS } from '@/lib/seoCollections';
import { buildMetadata, breadcrumbSchema, faqSchema, jsonLdScript } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Real Estate FAQs & Home Buyer Guide | GoRealty Hyderabad',
  description:
    'Complete real estate FAQs by GoRealty: buying & selling property, TS RERA rights, Occupancy Certificate, home loans, stamp duty, GST, NRI rules & Vastu.',
  path: '/faq',
  keywords: [
    'real estate FAQs India',
    'home buying FAQs Hyderabad',
    'RERA FAQs Telangana',
    'property registration FAQs',
    'home loan FAQs India',
    'NRI real estate FAQs Hyderabad',
    'stamp duty and GST on flats Hyderabad',
    'Vastu Shastra property FAQs',
    'GoRealty FAQs',
  ],
  image: '/assets/img/hero-cinq.jpg',
});

export const viewport = { themeColor: '#0C1628' };

const W = 'px-gx max-w-[1560px] mx-auto';
const BTN = 'inline-flex items-center justify-center gap-3 h-[52px] px-7 rounded-full text-[11.5px] tracking-[.2em] uppercase whitespace-nowrap transition-colors duration-300';

export default function FaqPage() {
  const crumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Real Estate FAQs', path: '/faq' },
  ]);
  const structuredFaqs = faqSchema(ALL_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredFaqs) }} />
      <Header light current="faq" />
      <main className="bg-paper text-ink">
        {/* Editorial Hero */}
        <section className={`${W} pt-[148px] pb-[52px] max-[641px]:pt-[114px] max-[641px]:pb-10`}>
          <nav aria-label="Breadcrumb" className="text-[11px] tracking-[.24em] uppercase text-ink-mid">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="text-ink">Real Estate FAQs</span>
          </nav>

          <h1 className="font-display font-light tracking-[-.014em] leading-[.97] text-[clamp(48px,6.4vw,96px)] mt-5 max-w-[16ch] [text-wrap:balance]">
            Real Estate <em className="italic">FAQs.</em>
          </h1>

          <p className="mt-6 max-w-[66ch] text-[clamp(16px,1.25vw,18px)] leading-[1.78] text-ink-mid">
            Clear, practical answers to every question Indian homebuyers, sellers, and NRI investors ask—covering buying, selling, RERA protections, legal documentation, home loans, stamp duty, GST, capital gains, and Vastu, curated by GoRealty Property Hub.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6 text-[13px] text-ink-mid tabular-nums">
            <span>{ALL_FAQS.length} Verified Answers</span>
            <span aria-hidden="true">·</span>
            <span>{FAQ_CATEGORIES.length} Essential Topics</span>
            <span aria-hidden="true">·</span>
            <span>India &amp; Hyderabad (TS RERA) Ready</span>
          </div>
        </section>

        {/* Interactive Searchable FAQ Hub */}
        <FaqHub categories={FAQ_CATEGORIES} />

        {/* Explore Hyderabad Corridors */}
        <section className={`${W} py-[clamp(56px,6vw,84px)] border-t border-line`}>
          <p className="text-[10.5px] tracking-[.28em] uppercase text-ink-mid">Hyderabad Property Guides</p>
          <div className="grid grid-cols-4 max-[1001px]:grid-cols-2 max-[561px]:grid-cols-1 gap-3.5 mt-6">
            {SEO_COLLECTIONS.map(c => (
              <Link
                key={c.slug}
                href={`/hyderabad/${c.slug}`}
                className="group flex items-center justify-between gap-3 px-5 py-4 rounded-[18px] border border-line bg-paper hover:bg-paper-2 hover:border-[rgba(169,139,93,.55)] transition-colors duration-300"
              >
                <span className="font-display font-normal text-[21px] leading-[1.15] text-ink">{c.shortLabel}</span>
                <span aria-hidden="true" className="text-brass transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Closing Dark CTA */}
        <section data-dark className="bg-ink text-paper px-gx py-[clamp(60px,7vw,96px)]">
          <div className="max-w-[1416px] mx-auto flex justify-between items-center gap-8 flex-wrap">
            <div>
              <span className="block text-[10.5px] tracking-[.3em] uppercase text-brass-lt">Speak With GoRealty</span>
              <h2 className="font-display font-light text-[clamp(36px,4.4vw,62px)] leading-[1.02] mt-3">
                Still have a <em className="italic">question?</em>
              </h2>
              <p className="mt-3 max-w-[52ch] text-[rgba(251,248,242,.78)]">
                Talk directly to our Nanakramguda real estate advisory team for RERA due diligence, verified all-in cost sheets, home-loan support, or accompanied site visits.
              </p>
            </div>
            <div className="flex gap-3.5 flex-wrap">
              <a
                href="/#enquire"
                data-enquire-trigger
                data-enquire-interest="Real Estate FAQ Enquiry"
                className={`${BTN} bg-paper text-ink hover:bg-white`}
              >
                Enquire now
              </a>
              <a
                href="tel:+919989860099"
                className={`${BTN} border border-[rgba(251,248,242,.45)] text-paper hover:bg-white/10`}
              >
                +91 99898 60099
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
