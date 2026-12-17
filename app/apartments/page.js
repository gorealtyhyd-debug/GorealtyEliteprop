import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ListingPage from '@/components/listing/ListingPage';
import D from '@/lib/listings';
import { buildMetadata, breadcrumbSchema, itemListSchema, jsonLdScript } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '3 & 4 BHK Apartments for Sale in Hyderabad | GoRealty',
  description:
    'Browse 29 RERA-approved 3 & 4 BHK luxury apartments and new launches in Kokapet, Neopolis, Financial District & Puppalaguda, Hyderabad.',
  path: '/apartments',
  keywords: [
    '3 BHK apartment for sale in Hyderabad',
    '4 BHK luxury apartments Hyderabad',
    'new launch in Kokapet',
    'new launch in Neopolis',
    'apartments for sale in Financial District Hyderabad',
  ],
  image: '/assets/img/pc-1c.jpg',
});
export const viewport = { themeColor: '#0C1628' };

export default function Apartments() {
  const listSchema = itemListSchema(
    'Apartments for Sale in Hyderabad',
    '/apartments',
    D.apartments.map(r => ({ name: r[0], href: '/' + D.pages[r[0]] }))
  );
  const crumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Apartments in Hyderabad', path: '/apartments' },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(listSchema) }} />
      <Header current="apartments" />
      <ListingPage type="apartments" />
      <Footer />
    </>
  );
}
