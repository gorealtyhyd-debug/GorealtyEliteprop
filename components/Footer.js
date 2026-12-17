/* Site footer. home: links point at sections of the home page itself. */
import Link from 'next/link';
import { SEO_COLLECTIONS } from '@/lib/seoCollections';

export default function Footer({ home = false, credit = 'Film and representative photography: Pexels · Project photographs © respective developers', className = '' }) {
  const h = id => (home ? '#' : '/#') + id;
  const explore = [['/about', 'About'], home && [h('cities'), 'Cities'], ['/apartments', 'Apartments'], ['/villas', 'Villas'], [h('process'), 'Process'], [h('reviews'), 'Reviews'], ['/faq', 'FAQs']].filter(Boolean);
  const follow = [['https://www.instagram.com/gorealtyhub', 'Instagram'], ['https://youtube.com/@gorealtyhyderabad', 'YouTube'], ['https://www.facebook.com/gorealtyhyd', 'Facebook'], ['https://wa.me/919989860099', 'WhatsApp']];
  const H4 = ({ children }) => <h4 className="font-normal text-[10px] tracking-[.3em] uppercase text-paper mb-[18px]">{children}</h4>;
  return (
    <footer data-dark className={`${home ? 'bg-ink-deep' : 'bg-ink-night'} text-[rgba(251,248,242,.7)] text-[14px] ${className}`}>
      <div className={`grid grid-cols-[1.4fr_1fr_1fr_1fr] ${home ? 'max-[901px]:grid-cols-2 max-[521px]:grid-cols-1' : 'max-[861px]:grid-cols-2'} gap-10 px-gx pt-[72px] pb-12`}>
        <div>
          <img src="/assets/img/logo-white.webp" alt="GoRealty" className="h-6 w-auto mb-[22px]" />
          <p className="max-w-[36ch]">Connecting buyers, NRIs and investors with premium projects through data-driven insight, transparent guidance and personal consultation.</p>
        </div>
        <div><H4>Explore</H4><ul>{explore.map(([u, t]) => <li key={t} className="mb-[9px]">{u.startsWith('/') && !u.includes('#') ? <Link href={u} className="hover:text-paper">{t}</Link> : <a href={u} className="hover:text-paper">{t}</a>}</li>)}</ul></div>
        <div><H4>Offices</H4><ul>{['Hyderabad — Nanakramguda', 'Bangalore — Electronic City', 'Dubai — NRI desk', 'USA — Cumming, GA'].map(t => <li key={t} className="mb-[9px]">{t}</li>)}</ul></div>
        <div><H4>Follow</H4><ul>{follow.map(([u, t]) => <li key={t} className="mb-[9px]"><a href={u} target="_blank" rel="noopener" className="hover:text-paper">{t}</a></li>)}</ul></div>
      </div>
      <nav aria-label="Hyderabad real estate corridors" className="px-gx py-5 border-t border-[rgba(251,248,242,.08)]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[rgba(251,248,242,.58)]">
          <span className="text-[10px] tracking-[.26em] uppercase text-brass-lt">Hyderabad Guides</span>
          {SEO_COLLECTIONS.map(c => (
            <Link key={c.slug} href={`/hyderabad/${c.slug}`} className="hover:text-paper transition-colors duration-200">{c.shortLabel}</Link>
          ))}
        </div>
      </nav>
      <div className="flex justify-between flex-wrap gap-4 px-gx pt-[22px] pb-7 border-t border-[rgba(251,248,242,.1)] text-[11px] tracking-[.06em] text-[rgba(251,248,242,.45)]">
        <span>© 2026 GoRealty Property Hub LLP</span>
        <span>{credit}</span>
      </div>
    </footer>
  );
}
