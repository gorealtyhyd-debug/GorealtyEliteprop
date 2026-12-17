import { Cormorant_Garamond, Jost } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import EnquireModal from '@/components/EnquireModal';
import { SITE_URL, buildMetadata, localBusinessSchema, websiteSchema, jsonLdScript } from '@/lib/seo';
import './globals.css';

const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['300', '400', '500'], style: ['normal', 'italic'], display: 'swap' });
const jost = Jost({ variable: '--font-jost', subsets: ['latin'], weight: ['300', '400', '500'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata({
    title: 'GoRealty Property Hub — Real Estate Advisory, Hyderabad',
    description:
      'Trusted real estate company in Hyderabad for RERA-approved 3 & 4 BHK apartments, new launches in Kokapet & Neopolis, luxury villas & NRI advisory.',
    path: '/',
  }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(localBusinessSchema()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteSchema()) }} />
        <SmoothScroll />
        {children}
        <EnquireModal />
      </body>
    </html>
  );
}
