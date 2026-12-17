/* Curated SEO & GEO corridor landing pages under /hyderabad/<slug>.
   Each collection pulls verified RERA listings from lib/listings.js + content/projects/ and adds
   local market intelligence, FAQs, and structured data for Google Search & AI answer engines. */
import fs from 'node:fs';
import path from 'node:path';
import D from '@/lib/listings';
import { cardItem } from '@/lib/cards';

function brochureCards() {
  const dir = path.join(process.cwd(), 'content', 'projects');
  try {
    return fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => {
      const slug = f.slice(0, -5);
      const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      const facts = p.hero?.facts || [];
      const cfg = facts.find(x => x[0] === 'Homes')?.[1] || '';
      const size = (facts.find(x => x[0] === 'Size')?.[1] || '').replace(/\s*sft$/i, '');
      const poss = facts.find(x => x[0] === 'Possession' || x[0] === 'Completion')?.[1] || 'On request';
      const by = [p.overview?.bkc?.builder, p.loc].filter(Boolean).join(' · ');
      const heroImg = p.hero?.img || '/assets/img/stock/39135603.jpg';
      const gallery = (p.gallery?.items || []).map(x => x.img).filter(Boolean).slice(0, 2);
      const im = [heroImg, ...gallery.filter(g => g !== heroImg)];
      return {
        slug,
        type: p.type || 'apartments',
        loc: p.loc || '',
        cfg,
        poss,
        card: {
          n: p.name,
          cfg,
          size,
          poss,
          rera: true,
          by,
          reg: p.rera || '',
          page: '/' + slug,
          own: true,
          im,
        },
      };
    });
  } catch {
    return [];
  }
}

function allProjectEntries() {
  const fromListings = ['apartments', 'villas'].flatMap(type =>
    D[type].map((row, k) => {
      const [name, cfg, , poss, , , by = ''] = row;
      const loc = by.includes('·') ? by.split('·')[1].trim() : by === 'Kondapur' ? 'Kondapur' : '';
      const card = cardItem(row, type, k);
      return { slug: D.pages[name], type, loc, cfg, poss, card };
    })
  );
  const existing = new Set(fromListings.map(e => e.slug));
  const extraBrochures = brochureCards().filter(b => !existing.has(b.slug));
  return [...fromListings, ...extraBrochures];
}

function hasBhk(cfg, n) {
  const s = (cfg || '').toLowerCase();
  if (new RegExp(`\\b${n}\\b`).test(s)) return true;
  if (n === 3 && /2\s*(?:to|–|-)\s*4\s*bhk/.test(s)) return true;
  return false;
}

function isUpcoming(poss) {
  const m = (poss || '').match(/20(\d{2})/);
  return m ? Number('20' + m[1]) >= 2027 : false;
}

export const SEO_COLLECTIONS = [
  {
    slug: '3-bhk-apartments-for-sale',
    shortLabel: '3 BHK Apartments for Sale',
    eyebrow: 'West Hyderabad · RERA Verified',
    h1: ['3 BHK Apartments for Sale ', 'in Hyderabad.'],
    title: '3 BHK Apartments for Sale in Hyderabad (RERA) | GoRealty',
    description:
      'Explore RERA-approved 3 BHK apartments for sale in Hyderabad across Kokapet, Neopolis, Financial District & Puppalaguda. Verified floor plans & pricing.',
    keywords: [
      '3 BHK apartment for sale',
      '3 BHK apartments for sale in Hyderabad',
      '3 BHK flats for sale in Kokapet',
      '3 BHK gated community apartments Hyderabad',
      '3 BHK flats Financial District Hyderabad',
      'RERA approved 3 BHK Hyderabad',
    ],
    lead:
      'Shortlisted 3 BHK flats and high-rise apartments across Kokapet, Neopolis, Financial District, Puppalaguda, Manchirevula and Bandlaguda Jagir—every project verified for TS RERA registration, developer track record and livable floor-plan efficiency.',
    highlights: [
      ['1,173 – 4,240+ sft', 'Verified 3 BHK sizes across mid-premium & luxury towers'],
      ['100% TS RERA', 'Titles, HMDA approvals & completion timelines independently checked'],
      ['West Hyderabad', 'Kokapet, Neopolis, Financial District, Puppalaguda & Manchirevula'],
      ['Zero-Guesswork Pricing', 'Floor-rise, clubhouse, GST & true all-in cost sheets before site visits'],
    ],
    guideHeading: 'How to evaluate a 3 BHK apartment in Hyderabad',
    guideBody:
      'In West Hyderabad, 3 BHK apartments range from compact 1,173–1,862 sft ready-to-move homes in Bandlaguda Jagir to expansive 1,796–3,475+ sft luxury residences in Kokapet, Neopolis and Puppalaguda. GoRealty compares carpet-to-super-built-up ratios, builder handover records, ORR connectivity, and registry-backed resale yields so families and NRIs buy with complete clarity.',
    filter: e => e.type === 'apartments' && hasBhk(e.cfg, 3),
    faqs: [
      {
        q: 'Which are the best RERA-approved 3 BHK apartments for sale in West Hyderabad?',
        a: 'Top RERA-approved 3 BHK projects shortlisted by GoRealty include Prestige Clairemont (Kokapet, 1,988–4,060 sft), Prestige Beverly Hills (Kokapet, 1,796–2,124 sft), The Marquise (Kokapet), DSR Skymarq (Puppalaguda), One Oak (Manchirevula), The Art (Bandlaguda Jagir, ready to move), Fortune One, and Aparna One.',
      },
      {
        q: 'What is the typical size of a 3 BHK apartment in Kokapet and Financial District?',
        a: 'Premium 3 BHK apartments in Kokapet, Neopolis, and the Financial District corridor typically range from 1,796 sft to 3,475+ sft, offering corner ventilation, large decks, and full-scale gated clubhouses.',
      },
      {
        q: 'Does GoRealty charge extra for accompanied site visits and pricing comparison?',
        a: 'No. GoRealty Property Hub provides end-to-end advisory—including a shortlisted comparison of three matching 3 BHK projects, accompanied in-person or NRI video site visits, RERA checks, and home-loan coordination.',
      },
    ],
  },
  {
    slug: 'new-launch-kokapet',
    shortLabel: 'New Launch in Kokapet',
    eyebrow: 'Kokapet · ORR Exit 1 & 2',
    h1: ['New Launch Projects ', 'in Kokapet, Hyderabad.'],
    title: 'New Launch Projects in Kokapet, Hyderabad | GoRealty',
    description:
      'Discover RERA-verified new launch apartments in Kokapet, Hyderabad—3, 4 & 5 BHK sky homes by Prestige, DSR, Sri Sreenivasa & SRIAS. Book a site visit.',
    keywords: [
      'new launch in Kokapet',
      'new launch projects in Kokapet',
      'new launch apartments in Kokapet Hyderabad',
      'upcoming projects in Kokapet',
      'Kokapet luxury apartments for sale',
      'RERA approved projects Kokapet',
    ],
    lead:
      'Kokapet is West Hyderabad’s fastest-appreciating high-rise corridor—five minutes from the Financial District and directly connected to the Outer Ring Road (ORR) at Exits 1 and 2. Explore verified new launches and under-construction sky residences in Kokapet.',
    highlights: [
      ['ORR Exit 1 & 2', '5–10 mins to Financial District, Wipro Circle & Nanakramguda IT Hub'],
      ['3, 4 & 5 BHK', 'Luxury high-rises from 1,796 sft to 17,622 sft sky mansions'],
      ['Tier-1 Builders', 'Prestige Group, DSR, Sri Sreenivasa Infra, SRIAS, Raichandani & Elegantea'],
      ['2026 – 2030 Handover', 'Early-stage launch pricing & flexible construction-linked payment plans'],
    ],
    guideHeading: 'Why buyers and investors prioritize new launches in Kokapet',
    guideBody:
      'Backed by HMDA’s Golden Mile and Neopolis infrastructure upgrades, Kokapet combines 100-foot internal roads, direct airport connectivity via ORR (25 minutes to RGIA), and proximity to global campuses including Amazon, Microsoft, Apple, and Google. Buying at launch or early construction lets families secure preferred floor bands and east/west facings at pre-completion pricing.',
    filter: e => e.type === 'apartments' && e.loc.toLowerCase() === 'kokapet',
    faqs: [
      {
        q: 'What are the top new launch and upcoming apartment projects in Kokapet?',
        a: 'Leading RERA-registered Kokapet projects tracked by GoRealty include Prestige Clairemont (Nov 2027), Skyven by Elegantea Infra (Feb 2030), Prestige Beverly Hills (Oct 2027), DSR Valar (Aug 2027), The Marquise (Jun 2028), Eka One by Raichandanis (Aug 2028), SAS Crown (Mar 2027), and Fortune Sonthalia Sky Villas.',
      },
      {
        q: 'Are 3 BHK and 4 BHK configurations available in Kokapet new launches?',
        a: 'Yes. Kokapet offers both 3 BHK luxury residences (such as Prestige Clairemont, Prestige Beverly Hills, and The Marquise) and ultra-luxury 4 BHK and 5 BHK sky homes (such as Skyven, DSR Valar, SAS Crown, and Eka One).',
      },
      {
        q: 'How far is Kokapet from the Financial District and Hyderabad Airport?',
        a: 'Kokapet sits directly beside Nanakramguda and the Financial District (5–10 minutes via ORR service roads) and roughly 25–30 minutes from Rajiv Gandhi International Airport via the Outer Ring Road.',
      },
    ],
  },
  {
    slug: 'new-launch-neopolis',
    shortLabel: 'New Launch in Neopolis',
    eyebrow: 'Neopolis Layout · Kokapet West',
    h1: ['New Launch Projects ', 'in Neopolis, Kokapet.'],
    title: 'New Launch Projects in Neopolis, Kokapet | GoRealty',
    description:
      'Explore new launch luxury apartments in Neopolis & Kokapet, Hyderabad. HMDA 530-acre master-planned skyline with 3 & 4 BHK sky homes. Get verified pricing.',
    keywords: [
      'new launch in Neopolis',
      'new launch projects in Neopolis Kokapet',
      'Neopolis Hyderabad apartments',
      'Neopolis Kokapet luxury flats',
      'pre launch projects in Neopolis Hyderabad',
      '4 BHK sky homes Neopolis',
    ],
    lead:
      'Neopolis is HMDA’s flagship 530-acre master-planned urban layout in Kokapet featuring underground utilities, 120–150 ft grid roads, dedicated ORR trumpet interchange, and unlimited-FSI luxury skyscrapers. Compare verified Neopolis and Kokapet–Financial District launches.',
    highlights: [
      ['530-Acre HMDA Layout', 'Master-planned grid with 120–150 ft roads & underground utilities'],
      ['Dedicated ORR Trumpet', 'Direct expressway access to Financial District, Gachibowli & Airport'],
      ['Ultra-Luxury Skyline', '50+ floor iconic towers with sky decks, private foyers & clubhouses'],
      ['Early Inventory Access', 'Verified RERA floor plans, launch rates & floor-rise breakdowns'],
    ],
    guideHeading: 'Investing in Neopolis Kokapet: What sets the micro-market apart',
    guideBody:
      'Unlike organic residential zones, Neopolis was auctioned by HMDA to India’s leading Grade-A developers with strict zoning for wide boulevards, cycling tracks, stormwater drainage, and mixed-use commercial hubs. GoRealty tracks every RERA-registered launch inside Neopolis and its immediate Kokapet–Financial District belt, giving buyers objective side-by-side numbers on density, carpet efficiency, and completion risk.',
    filter: e =>
      e.type === 'apartments' &&
      (e.loc.toLowerCase() === 'kokapet' || e.loc.toLowerCase() === 'financial district') &&
      (isUpcoming(e.poss) || e.slug === 'fortune-sonthalia-sky-villas'),
    faqs: [
      {
        q: 'What makes Neopolis in Kokapet a top location for new launches in Hyderabad?',
        a: 'Neopolis is a 530-acre HMDA-planned greenfield township in Kokapet with a dedicated ORR trumpet interchange, wide 120–150 ft roads, underground power/fiber utilities, and immediate proximity to the Financial District IT hub.',
      },
      {
        q: 'Which luxury projects are near or inside the Neopolis – Kokapet – Financial District belt?',
        a: 'Key RERA-approved high-rise projects in the Neopolis, Kokapet, and Financial District belt include Prestige Clairemont, CINQ by Raghava, Skyven, DSR Valar, The Marquise, Eka One by Raichandanis, SAS Crown, and Prestige Beverly Hills.',
      },
      {
        q: 'How can I verify RERA approval and pre-launch pricing in Neopolis?',
        a: 'GoRealty only recommends TS RERA-registered projects. Request our Neopolis & Kokapet comparison deck to review official RERA registration numbers, sft-wise cost sheets, and handover timelines before booking.',
      },
    ],
  },
  {
    slug: 'real-estate-company-near-me',
    shortLabel: 'Real Estate Company Near Me',
    eyebrow: 'Nanakramguda · Financial District · Hyderabad',
    h1: ['Trusted Real Estate Firm ', 'in Hyderabad.'],
    title: 'Real Estate Company & Advisory Firm in Hyderabad | GoRealty',
    description:
      'Looking for a trusted real estate company or firm near you in Hyderabad? Visit GoRealty Property Hub in Nanakramguda for RERA-verified apartments & villas.',
    keywords: [
      'real estate company near me',
      'real estate firm near me',
      'real estate agency near me Hyderabad',
      'property consultants near me',
      'real estate company in Nanakramguda',
      'real estate company in Financial District Hyderabad',
      'best real estate firm in Hyderabad',
    ],
    lead:
      'Founded by FinTech professionals with over 10 years in Hyderabad real estate, GoRealty Property Hub is a data-driven real estate advisory firm headquartered in Nanakramguda, Financial District—serving homebuyers, NRIs and investors across West Hyderabad.',
    highlights: [
      ['Head Office: Nanakramguda', '408, AVK Sri Harsha Icon, Financial District, Hyderabad 500032'],
      ['100+ Projects Tracked', '1,000+ satisfied families & NRI investors advised over 10+ years'],
      ['4 Core Promises', 'RERA-verified only, registry-backed numbers, shortlists of 3, after-sales care'],
      ['Global NRI Support', 'Dedicated desks in Hyderabad, Bangalore, Dubai & USA (Cumming, GA)'],
    ],
    guideHeading: 'Why families and NRIs choose GoRealty over traditional property brokers',
    guideBody:
      'When searching for a reliable real estate company or property advisory firm near you in Hyderabad, transparency matters more than listings volume. GoRealty acts as your analytical partner: we verify TS RERA approvals and land titles before you see a brochure, present registry-backed price and rental yield data, accompany you on site visits (or live video tours for NRIs), negotiate sharper developer pricing, and stay with you through snag inspection, handover, leasing, interiors and resale.',
    showOfficeMap: true,
    filter: e =>
      ['cinq-by-raghava', 'prestige-clairemont', 'prestige-beverly-hills', 'skyven', 'dsr-valar', 'the-art', 'the-pearl', 'sage-by-raghava-villas'].includes(e.slug),
    faqs: [
      {
        q: 'Where is GoRealty Property Hub’s office located in Hyderabad?',
        a: 'GoRealty Property Hub LLP is located at 408, AVK Sri Harsha Icon, Nanakramguda, Financial District, Hyderabad, Telangana 500032—minutes from Kokapet, Neopolis, Gachibowli, and Wipro Circle. Call +91 99898 60099 to book a consultation.',
      },
      {
        q: 'What areas in Hyderabad does GoRealty cover?',
        a: 'We specialize in West Hyderabad’s premier residential corridors including Kokapet, Neopolis, Financial District, Nanakramguda, Narsingi, Puppalaguda, Gachibowli, Kondapur, Manchirevula, Khanammet, and Bandlaguda Jagir, along with partner offices in Bangalore and Dubai.',
      },
      {
        q: 'What services does GoRealty provide after booking a property?',
        a: 'Our 10-step advisory covers requirement discovery, micro-market analysis, shortlisting, accompanied site visits, RERA legal due diligence, negotiation, home-loan assistance, registration, professional snag inspection before handover, and lifetime support for interiors, tenant placement, and resale.',
      },
    ],
  },
  {
    slug: '4-bhk-luxury-apartments',
    shortLabel: '4 BHK Luxury Apartments',
    eyebrow: 'Sky Homes & Mansions · Hyderabad',
    h1: ['4 BHK Luxury Apartments ', 'in Hyderabad.'],
    title: '4 BHK Luxury Apartments & Sky Homes in Hyderabad | GoRealty',
    description:
      'Explore RERA-verified 4 BHK luxury apartments and sky villas in Kokapet, Financial District & Puppalaguda—3,200 to 12,000+ sft homes from top builders.',
    keywords: [
      '4 BHK luxury apartments Hyderabad',
      '4 BHK flats for sale in Kokapet',
      '4 BHK apartments Financial District Hyderabad',
      'sky villas in Hyderabad',
      'ultra luxury apartments Hyderabad',
    ],
    lead:
      'Curated 4 BHK luxury apartments, corner sky homes and double-height sky villas across Financial District, Kokapet, Neopolis, Puppalaguda, Narsingi and Khanammet from Hyderabad’s most respected Tier-1 developers.',
    highlights: [
      ['3,242 – 12,000+ sft', 'Full-floor & corner 4 BHK residences with private lift foyers'],
      ['Flagship Developments', 'CINQ by Raghava, Skyven, The Pearl, YOO Hyderabad, SAS Crown & DSR Valar'],
      ['Interactive 3D Tours', 'Explore floor plans, sft-wise cost calculators & 360° walkthroughs'],
      ['RERA Verified', 'Every tower checked for statutory approvals & builder handover record'],
    ],
    guideHeading: 'Selecting an ultra-luxury 4 BHK residence in West Hyderabad',
    guideBody:
      'West Hyderabad’s 4 BHK sky-home segment has evolved into low-density landmark towers offering 40–60+ floors, dedicated clubhouse buildings, rooftop pools, and expansive decks. Comparing per-sft value alongside unit density per acre, elevator ratios, and clubhouse size ensures long-term capital appreciation.',
    filter: e => e.type === 'apartments' && hasBhk(e.cfg, 4),
    faqs: [
      {
        q: 'Which are the flagship 4 BHK luxury apartment projects in Hyderabad?',
        a: 'Notable RERA-verified 4 BHK projects include CINQ by Raghava (Financial District), Prestige Clairemont (Kokapet), Skyven (Kokapet), The Pearl by Auro Realty (Khanammet), DSR Valar (Kokapet), YOO Hyderabad by Myscape (Puppalaguda), Candeur Skyline, and Western Marina.',
      },
      {
        q: 'Can I preview 4 BHK floor plans and pricing before visiting the site?',
        a: 'Yes. GoRealty provides interactive 2D/3D floor plans, sft-wise price and EMI estimators, and 360-degree virtual walkthroughs (including CINQ by Raghava and Prestige Beverly Hills) before you schedule a site visit.',
      },
    ],
  },
  {
    slug: 'financial-district-apartments',
    shortLabel: 'Financial District Apartments',
    eyebrow: 'Nanakramguda · Financial District',
    h1: ['Luxury Apartments in ', 'Financial District.'],
    title: 'Luxury Apartments in Financial District, Hyderabad | GoRealty',
    description:
      'Find RERA-approved 3 & 4 BHK apartments in Financial District & Nanakramguda, Hyderabad—walk to top tech campuses with verified plans & pricing.',
    keywords: [
      'apartments in Financial District Hyderabad',
      'flats for sale in Nanakramguda',
      'Financial District luxury apartments',
      'CINQ by Raghava Financial District',
      '3 BHK 4 BHK Financial District Hyderabad',
    ],
    lead:
      'Live minutes from Amazon, Microsoft, Apple, Google and WaveRock in Nanakramguda and the Financial District. Explore curated high-rise residences with direct ORR access and strong executive rental demand.',
    highlights: [
      ['Walk-to-Work Hub', 'Minutes from global IT & FinTech campuses in Nanakramguda'],
      ['High Rental Yields', 'Consistent corporate & expat tenant demand year-round'],
      ['Iconic Towers', 'CINQ by Raghava, Prestige Clairemont, Skyven, DSR Valar & One Oak'],
      ['Local HQ Advantage', 'GoRealty’s head office is right inside Nanakramguda, Financial District'],
    ],
    guideHeading: 'Living and investing in Hyderabad’s Financial District',
    guideBody:
      'Nanakramguda and the Financial District anchor Telangana’s largest concentration of multinational technology and financial campuses. Residences here and along the adjacent Kokapet–Narsingi–Puppalaguda rim deliver both low commute times for families and resilient rental appreciation for NRI investors.',
    filter: e =>
      e.type === 'apartments' &&
      ['financial district', 'kokapet', 'narsingi', 'puppalaguda'].includes(e.loc.toLowerCase()),
    faqs: [
      {
        q: 'What are the best residential projects in and around Financial District Hyderabad?',
        a: 'Leading projects in Financial District and its immediate Kokapet, Narsingi, and Puppalaguda ring include CINQ by Raghava (Road No. 2, Financial District), Prestige Clairemont, Skyven, DSR Valar, Vamsiram Newmark (Narsingi), DSR Skymarq, and YOO Hyderabad (Puppalaguda).',
      },
      {
        q: 'Is Financial District good for long-term real estate investment?',
        a: 'Yes. Proximity to major global employment hubs, top international schools, Continental Hospital, and direct ORR connectivity to the airport sustains both high resale liquidity and strong rental yields.',
      },
    ],
  },
  {
    slug: 'gated-community-villas',
    shortLabel: 'Gated Community Villas',
    eyebrow: 'West Hyderabad · Triplex Villas',
    h1: ['Gated Community Villas ', 'in West Hyderabad.'],
    title: 'Gated Community Luxury Villas in West Hyderabad | GoRealty',
    description:
      'Explore RERA-approved 4 BHK triplex and gated community luxury villas in West Hyderabad. Curated developer record, spacious plots & private gardens.',
    keywords: [
      'gated community villas in Hyderabad',
      'luxury villas for sale in West Hyderabad',
      '4 BHK triplex villas Hyderabad',
      'Sage by Raghava Villas',
      'RERA approved villas Hyderabad',
    ],
    lead:
      'Low-density gated villa communities and 4 BHK triplex homes across West Hyderabad—shortlisted for clear land titles, builder execution record, green master-planning and long-term capital appreciation.',
    highlights: [
      ['3,996 – 6,370 sft', 'Generous 4 BHK luxury & triplex villa layouts'],
      ['100% RERA Checked', 'Clear land titles, HMDA layouts & verified delivery schedules'],
      ['Private Outdoors', 'Landscaped avenues, clubhouses & gated security'],
      ['Curated Shortlist', 'Access both listed and off-market luxury villa inventory'],
    ],
    guideHeading: 'Buying a gated community villa in West Hyderabad',
    guideBody:
      'Supply of well-located villa land within 20 minutes of the Financial District is increasingly scarce, making West Hyderabad gated villa communities a sought-after generational asset. GoRealty verifies land title history, approach roads, water infrastructure and builder delivery before shortlisting any villa community.',
    filter: e => e.type === 'villas',
    faqs: [
      {
        q: 'Which gated community luxury villas are available through GoRealty?',
        a: 'Featured RERA-verified villa communities include Sage by Raghava Villas (4 BHK triplex villas, 5,647–6,370 sft) and The Promenade Villas (4 BHK luxury villas, 3,996–4,086 sft), plus curated private villa inventory shared on request.',
      },
    ],
  },
  {
    slug: 'nri-real-estate-investment-hyderabad',
    shortLabel: 'NRI Property Advisory',
    eyebrow: 'Dubai · USA · Hyderabad NRI Desk',
    h1: ['NRI Real Estate Investment ', 'in Hyderabad.'],
    title: 'NRI Real Estate Investment Advisory Hyderabad | GoRealty',
    description:
      'Invest in RERA-verified Hyderabad apartments & villas from Dubai, USA or abroad. Video site visits, legal due diligence, PoA registration & tenant management.',
    keywords: [
      'NRI real estate investment Hyderabad',
      'buy apartment in Hyderabad from USA',
      'Hyderabad property consultant in Dubai',
      'NRI property management Hyderabad',
      'best investment projects in Kokapet Neopolis',
    ],
    lead:
      'Buying property in Hyderabad from abroad shouldn’t rely on guesswork. With dedicated NRI desks in Dubai and Cumming, GA (USA) plus our Nanakramguda headquarters, one GoRealty advisor manages everything from virtual tours to registration, snag checks and tenants.',
    highlights: [
      ['Dubai & USA Desks', 'Consultations in your time zone with one dedicated advisor'],
      ['Live Video Site Tours', 'Walk sites, views & model flats live before committing'],
      ['RERA & PoA Support', 'Independent document checks, home loans & PoA SRO registration'],
      ['After-Sales Care', 'Snag inspection, handover, interiors, tenant placement & resale'],
    ],
    guideHeading: 'How GoRealty simplifies Hyderabad property buying for NRIs',
    guideBody:
      'NRIs face three common hurdles: unverified builder promises, opaque all-in pricing, and post-handover management. GoRealty addresses all three by filtering exclusively for RERA-registered projects in high-liquidity West Hyderabad corridors (Kokapet, Neopolis, Financial District, Puppalaguda), providing transparent registry-backed yield data, and staying accountable long after registration.',
    filter: e =>
      ['cinq-by-raghava', 'prestige-clairemont', 'prestige-beverly-hills', 'skyven', 'dsr-valar', 'the-pearl', 'dsr-skymarq', 'sage-by-raghava-villas'].includes(e.slug),
    faqs: [
      {
        q: 'Can NRIs buy apartments in Kokapet and Neopolis without travelling to India?',
        a: 'Yes. GoRealty conducts live video site visits, coordinates RERA and legal verification, assists with NRI home loans, and guides you through Power of Attorney (PoA) documentation and SRO registration.',
      },
      {
        q: 'Does GoRealty manage interiors and tenants after handover for NRI owners?',
        a: 'Yes. Our after-sales team handles pre-handover snag inspection, interior coordination, verified tenant placement, and future resale so your Hyderabad investment stays hassle-free.',
      },
    ],
  },
];

export function getSeoCollection(slug) {
  const col = SEO_COLLECTIONS.find(c => c.slug === slug);
  if (!col) return null;
  const entries = allProjectEntries();
  const matched = entries.filter(col.filter);
  return { ...col, cards: matched.map(m => m.card) };
}

export function seoCollectionSlugs() {
  return SEO_COLLECTIONS.map(c => c.slug);
}
