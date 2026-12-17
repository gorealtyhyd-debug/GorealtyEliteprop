import { Cormorant_Garamond, Jost } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import EnquireModal from '@/components/EnquireModal';
import './globals.css';

const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['300', '400', '500'], style: ['normal', 'italic'], display: 'swap' });
const jost = Jost({ variable: '--font-jost', subsets: ['latin'], weight: ['300', '400', '500'], display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://gorealtyprophub.com'),
  title: 'GoRealty Property Hub — Premium Real Estate Advisory, Hyderabad',
  description: "GoRealty Property Hub — Hyderabad's leading real estate investment destination. Curated premium apartments, villas and land parcels for families, NRIs and investors.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <EnquireModal />
      </body>
    </html>
  );
}
