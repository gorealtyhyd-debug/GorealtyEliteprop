import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ListingPage from '@/components/listing/ListingPage';
import D from '@/lib/listings';
import { buildMetadata, breadcrumbSchema, itemListSchema, jsonLdScript } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Gated Community Villas for Sale in Hyderabad | GoRealty',
  description:
    'Explore RERA-approved 4 BHK triplex and gated community luxury villas across West Hyderabad, shortlisted by GoRealty Property Hub.',
  path: '/villas',
  keywords: [
    'gated community villas in Hyderabad',
    'luxury villas for sale West Hyderabad',
    '4 BHK triplex villas Hyderabad',
    'Sage by Raghava Villas',
  ],
  image: '/assets/img/stock/10647324.jpg',
});
export const viewport = { themeColor: '#0C1628' };

export default function Villas() {
  const listSchema = itemListSchema(
    'Gated Community Villas in Hyderabad',
    '/villas',
    D.villas.map(r => ({ name: r[0], href: '/' + D.pages[r[0]] }))
  );
  const crumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Villas in Hyderabad', path: '/villas' },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(listSchema) }} />
      <Header current="villas" />
      <ListingPage type="villas" />
      <Footer />
    </>
  );
}
