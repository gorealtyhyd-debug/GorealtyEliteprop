import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ListingPage from '@/components/listing/ListingPage';

export const metadata = {
  title: 'Apartments in Hyderabad — GoRealty Property Hub',
  description: "Sky homes and high-rise apartments in Hyderabad from the city's most respected developers, shortlisted by GoRealty Property Hub. Search by project, builder, size or BHK.",
};
export const viewport = { themeColor: '#0C1628' };

export default function Apartments() {
  return (<><Header current="apartments" /><ListingPage type="apartments" /><Footer /></>);
}
