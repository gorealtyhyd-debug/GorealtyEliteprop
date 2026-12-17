import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ListingPage from '@/components/listing/ListingPage';

export const metadata = {
  title: 'Villas in Hyderabad — GoRealty Property Hub',
  description: 'Gated villa communities and triplex homes across West Hyderabad, shortlisted by GoRealty Property Hub. Search by community, builder, size or BHK.',
};
export const viewport = { themeColor: '#0C1628' };

export default function Villas() {
  return (<><Header current="villas" /><ListingPage type="villas" /><Footer /></>);
}
