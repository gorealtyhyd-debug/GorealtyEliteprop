/* Dedicated SEO & GEO landing pages for high-intent Hyderabad searches under /hyderabad/<slug>.
   Renders curated RERA projects, corridor highlights, local market brief, office map (where relevant),
   FAQPage + ItemList + BreadcrumbList JSON-LD, and direct Privyr-connected Enquire CTAs. */
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { cardGrid } from '@/lib/cards';
import { SEO_COLLECTIONS, getSeoCollection, seoCollectionSlugs } from '@/lib/seoCollections';
import { buildMetadata, breadcrumbSchema, faqSchema, itemListSchema, jsonLdScript } from '@/lib/seo';

export function generateStaticParams() {
  return seoCollectionSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const col = getSeoCollection(slug);
  if (!col) return {};
  return buildMetadata({
    title: col.title,
    description: col.description,
    path: `/hyderabad/${col.slug}`,
    keywords: col.keywords,
    image: col.cards[0]?.im?.[0] || '/assets/img/hero-cinq.jpg',
  });
}

export const viewport = { themeColor: '#0C1628' };

const W = 'px-gx max-w-[1560px] mx-auto';
const K = 'block text-[10.5px] tracking-[.3em] uppercase text-ink-mid';
const BTN = 'inline-flex items-center justify-center gap-3 h-[52px] px-7 rounded-full text-[11.5px] tracking-[.2em] uppercase whitespace-nowrap transition-colors duration-300';

export default async function HyderabadSeoPage({ params }) {
  const { slug } = await params;
  const col = getSeoCollection(slug);
  if (!col) notFound();

  const path = `/hyderabad/${col.slug}`;
  const schemas = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Apartments', path: '/apartments' },
      { name: col.shortLabel, path },
    ]),
    itemListSchema(
      col.shortLabel,
      path,
      col.cards.map(c => ({ name: c.n, href: c.page }))
    ),
    faqSchema(col.faqs),
  ];

  const siblingCollections = SEO_COLLECTIONS.filter(c => c.slug !== col.slug);

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(s) }} />
      ))}
      <Header light current="projects" />
      <main className="bg-paper text-ink">
        {/* Editorial Hero */}
        <section className={`${W} pt-[148px] pb-[64px] max-[641px]:pt-[114px] max-[641px]:pb-12`}>
          <nav aria-label="Breadcrumb" className="text-[10.5px] tracking-[.28em] uppercase text-ink-mid">
            <Link href="/" className="hover:text-ink">Home</Link> · <Link href="/apartments" className="hover:text-ink">Hyderabad</Link> · <span className="text-ink">{col.shortLabel}</span>
          </nav>
          <span className="block mt-6 text-[10.5px] tracking-[.3em] uppercase text-brass">{col.eyebrow}</span>
          <h1 className="font-display font-light tracking-[-.014em] leading-[.96] text-[clamp(48px,6.8vw,104px)] mt-4 max-w-[18ch]">
            {col.h1[0]}<em className="italic">{col.h1[1]}</em>
          </h1>
          <p className="mt-6 max-w-[66ch] text-[clamp(16px,1.25vw,18px)] leading-[1.75] text-ink-mid">{col.lead}</p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a href="/#enquire" data-enquire-trigger data-enquire-interest={col.shortLabel}
              className={`${BTN} bg-ink text-paper hover:bg-ink-deep`}>Enquire now</a>
            <Link href="/apartments" className={`${BTN} border border-ink text-ink hover:bg-ink hover:text-paper`}>Browse all projects</Link>
            <a href="tel:+919989860099" className="text-[13px] tracking-[.16em] text-ink border-b border-transparent hover:border-ink ml-1">+91 99898 60099</a>
          </div>

          {/* Key Corridor Facts (GEO structured signals) */}
          <dl className="grid grid-cols-4 max-[1001px]:grid-cols-2 max-[561px]:grid-cols-1 gap-6 mt-14 pt-8 border-t border-line">
            {col.highlights.map(([stat, desc]) => (
              <div key={stat}>
                <dt className="font-display font-normal text-[clamp(24px,2.2vw,30px)] leading-[1.1] text-ink">{stat}</dt>
                <dd className="mt-2 text-[14px] leading-[1.6] text-ink-mid">{desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Curated RERA Projects Grid */}
        <section aria-label={col.shortLabel} className={`${W} pb-[clamp(64px,7vw,104px)]`}>
          <div className="flex justify-between items-end gap-6 flex-wrap mb-9">
            <div>
              <span className={K}>RERA-verified shortlist</span>
              <h2 className="font-display font-light text-[clamp(34px,4.2vw,58px)] leading-[1.02] mt-2.5">
                {col.cards.length} curated <em className="italic">{col.cards.length === 1 ? 'project' : 'projects'}.</em>
              </h2>
            </div>
            <p className="text-[14px] text-ink-mid max-w-[44ch]">
              Click any residence for RERA numbers, floor plans, sft-wise cost calculators, and interactive walkthroughs.
            </p>
          </div>
          <div className={cardGrid}>
            {col.cards.map((card, i) => (
              <ProjectCard key={card.page || card.n} card={card} pre eager={i < 4} delay={(i % 4) * 60} />
            ))}
          </div>
        </section>

        {/* Local Market & Advisory Brief */}
        <section className="bg-paper-2 py-[clamp(64px,7vw,100px)]">
          <div className={`${W} grid grid-cols-[1.1fr_1fr] max-[901px]:grid-cols-1 gap-12 items-start`}>
            <div>
              <span className={K}>Local Advisory Brief</span>
              <h2 className="font-display font-light text-[clamp(34px,4vw,54px)] leading-[1.04] mt-3">{col.guideHeading}</h2>
              <p className="mt-5 text-[16.5px] leading-[1.8] text-ink-mid max-w-[58ch]">{col.guideBody}</p>
              <div className="mt-7 pt-6 border-t border-line grid grid-cols-2 max-[561px]:grid-cols-1 gap-4 text-[14px] text-ink-mid">
                <div><strong className="block font-medium text-ink">Head Office</strong>408, AVK Sri Harsha Icon, Nanakramguda, Financial District, Hyderabad 500032</div>
                <div><strong className="block font-medium text-ink">Direct Advisory Desk</strong><a href="tel:+919989860099" className="hover:text-ink">+91 99898 60099</a> · <a href="mailto:contact@gorealtyprophub.com" className="hover:text-ink">contact@gorealtyprophub.com</a></div>
              </div>
            </div>
            <div className="bg-paper rounded-[26px] border border-line p-8 max-[561px]:p-6">
              <span className={K}>Frequently Asked Questions</span>
              <div className="mt-4 divide-y divide-line">
                {col.faqs.map(item => (
                  <details key={item.q} open className="group py-4 first:pt-2 last:pb-0">
                    <summary className="cursor-pointer list-none flex justify-between items-start gap-4 font-display font-normal text-[23px] leading-[1.2] text-ink">
                      <span>{item.q}</span>
                      <span aria-hidden="true" className="text-brass text-[18px] leading-none pt-1 transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-[15px] leading-[1.7] text-ink-mid">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Office Map on the "Real Estate Company Near Me" local page */}
        {col.showOfficeMap && (
          <section className={`${W} py-[clamp(64px,7vw,96px)]`}>
            <span className={K}>Visit Our Office</span>
            <h2 className="font-display font-light text-[clamp(34px,4vw,54px)] leading-[1.04] mt-3 mb-7">
              Nanakramguda, <em className="italic">Financial District.</em>
            </h2>
            <div className="h-[440px] rounded-[28px] overflow-hidden bg-sand border border-line">
              <iframe
                title="GoRealty Property Hub Office — 408 AVK Sri Harsha Icon, Nanakramguda, Hyderabad"
                src="https://www.google.com/maps?q=AVK+Sri+Harsha+Icon,+Nanakramguda,+Hyderabad,+Telangana+500032&t=m&z=16&hl=en&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full border-0 block"
              />
            </div>
          </section>
        )}

        {/* Internal Corridor Cross-Links */}
        <section className={`${W} py-[clamp(56px,6vw,84px)] border-t border-line`}>
          <span className={K}>Explore Hyderabad Corridors</span>
          <div className="grid grid-cols-4 max-[1001px]:grid-cols-2 max-[561px]:grid-cols-1 gap-3.5 mt-6">
            {siblingCollections.map(c => (
              <Link key={c.slug} href={`/hyderabad/${c.slug}`}
                className="group flex items-center justify-between gap-3 px-5 py-4 rounded-[18px] border border-line bg-paper hover:bg-paper-2 hover:border-[rgba(169,139,93,.55)] transition-colors duration-300">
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
              <span className="block text-[10.5px] tracking-[.3em] uppercase text-brass-lt">Personal Shortlist</span>
              <h2 className="font-display font-light text-[clamp(36px,4.4vw,62px)] leading-[1.02] mt-3">
                Want a curated shortlist of <em className="italic">three?</em>
              </h2>
              <p className="mt-3 max-w-[50ch] text-[rgba(251,248,242,.76)]">
                Share your budget, preferred configuration and handover timeline. Our Nanakramguda advisory team will send verified cost sheets and arrange accompanied visits.
              </p>
            </div>
            <div className="flex gap-3.5 flex-wrap">
              <a href="/#enquire" data-enquire-trigger data-enquire-interest={col.shortLabel}
                className={`${BTN} bg-paper text-ink hover:bg-white`}>Enquire now</a>
              <a href="tel:+919989860099" className={`${BTN} border border-[rgba(251,248,242,.45)] text-paper hover:bg-white/10`}>+91 99898 60099</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
