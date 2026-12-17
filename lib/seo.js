/* Centralized SEO, OpenGraph, Twitter Card, Geo Meta, and Schema.org JSON-LD helpers for GoRealty Property Hub. */

export const SITE_URL = (process.env.APP_URL || 'https://gorealtyprophub.com').replace(/\/+$/, '');
export const SITE_NAME = 'GoRealty Property Hub';
export const DEFAULT_OG_IMAGE = '/assets/img/hero-cinq.jpg';

export const CORE_KEYWORDS = [
  'real estate company near me',
  'real estate firm near me',
  'real estate company in Hyderabad',
  'best real estate advisory Hyderabad',
  'property consultants Nanakramguda',
  '3 BHK apartment for sale in Hyderabad',
  '3 BHK flats for sale in Kokapet',
  '4 BHK luxury apartments Hyderabad',
  'new launch in Kokapet',
  'new launch projects in Kokapet Hyderabad',
  'new launch in Neopolis',
  'Neopolis Kokapet apartments',
  'luxury apartments Financial District Hyderabad',
  'RERA approved projects Hyderabad',
  'gated community villas West Hyderabad',
  'NRI real estate investment Hyderabad',
];

export const GEO_META = {
  'geo.region': 'IN-TG',
  'geo.placename': 'Hyderabad, Telangana',
  'geo.position': '17.4192;78.3428',
  ICBM: '17.4192, 78.3428',
};

export function absUrl(path = '/') {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : '/' + path}`;
}

export function buildMetadata({ title, description, path = '/', keywords = [], image = DEFAULT_OG_IMAGE, type = 'website' }) {
  const url = absUrl(path);
  const imgUrl = absUrl(image || DEFAULT_OG_IMAGE);
  const mergedKeywords = [...new Set([...keywords, ...CORE_KEYWORDS.slice(0, 8)])];
  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type,
      locale: 'en_IN',
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: imgUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imgUrl],
    },
    other: GEO_META,
  };
}

/* Safely serialize JSON-LD without allowing </script> breakout */
export function jsonLdScript(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${SITE_URL}/#organization`,
    name: 'GoRealty Property Hub LLP',
    alternateName: 'GoRealty Property Hub',
    url: SITE_URL,
    logo: absUrl('/assets/img/logo-navy.webp'),
    image: absUrl(DEFAULT_OG_IMAGE),
    description:
      'RERA-verified real estate advisory firm in Nanakramguda, Hyderabad specializing in 3 BHK and 4 BHK luxury apartments, new launch projects in Kokapet and Neopolis, gated community villas, and NRI property investments.',
    telephone: '+91-99898-60099',
    email: 'contact@gorealtyprophub.com',
    priceRange: '₹₹₹',
    foundingDate: '2016',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '408, AVK Sri Harsha Icon, Nanakramguda, Financial District',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      postalCode: '500032',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 17.4192,
      longitude: 78.3428,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Kokapet, Hyderabad' },
      { '@type': 'Place', name: 'Neopolis, Kokapet, Hyderabad' },
      { '@type': 'Place', name: 'Financial District, Hyderabad' },
      { '@type': 'Place', name: 'Nanakramguda, Hyderabad' },
      { '@type': 'Place', name: 'Narsingi, Hyderabad' },
      { '@type': 'Place', name: 'Puppalaguda, Hyderabad' },
      { '@type': 'Place', name: 'Gachibowli, Hyderabad' },
      { '@type': 'Place', name: 'Kondapur, Hyderabad' },
      { '@type': 'Place', name: 'Manchirevula, Hyderabad' },
      { '@type': 'Place', name: 'West Hyderabad' },
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Bangalore' },
      { '@type': 'City', name: 'Dubai' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-99898-60099',
        contactType: 'sales',
        areaServed: ['IN', 'AE', 'US'],
        availableLanguage: ['English', 'Telugu', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-94409-12347',
        contactType: 'customer support',
        areaServed: ['IN', 'AE', 'US'],
        availableLanguage: ['English', 'Telugu', 'Hindi'],
      },
    ],
    sameAs: [
      'https://www.instagram.com/gorealtyhub',
      'https://youtube.com/@gorealtyhyderabad',
      'https://www.facebook.com/gorealtyhyd',
    ],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/apartments?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function itemListSchema(name, path, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: absUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: absUrl(item.href),
    })),
  };
}

export function projectSchema(p) {
  const url = absUrl(`/${p.slug}`);
  const img = absUrl(p.hero?.img || DEFAULT_OG_IMAGE);
  const locality = p.loc || (p.hero?.by || '').split('·')[1]?.split(',')[0]?.trim() || 'Hyderabad';
  const rows = p.overview?.rows || p.cinq?.facts || [];
  const reraRow = rows.find(r => r[0] === 'RERA');
  const devRow = rows.find(r => r[0] === 'Developer');
  const sizeRow = p.hero?.facts?.find(f => f[0] === 'Size');
  const homesRow = p.hero?.facts?.find(f => f[0] === 'Homes');

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    '@id': `${url}#listing`,
    name: p.name,
    url,
    description: p.description,
    image: img,
    broker: { '@id': `${SITE_URL}/#organization` },
    mainEntity: {
      '@type': p.type === 'villas' ? 'SingleFamilyResidence' : 'ApartmentComplex',
      name: p.name,
      description: p.description,
      image: img,
      address: {
        '@type': 'PostalAddress',
        addressLocality: locality,
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
      ...(devRow ? { brand: { '@type': 'Organization', name: devRow[1] } } : {}),
      ...(reraRow && reraRow[1] !== 'On request' ? { identifier: `TS RERA ${reraRow[1]}` } : {}),
      ...(sizeRow && sizeRow[1] !== 'On request' ? { floorSize: { '@type': 'QuantitativeValue', value: sizeRow[1], unitText: 'SQFT' } } : {}),
      ...(homesRow && homesRow[1] !== 'On request' ? { numberOfRooms: homesRow[1] } : {}),
    },
  };
}
