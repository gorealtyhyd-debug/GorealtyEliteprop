/* GoRealty home page: hero film and search, ribbon, about, cities, apartments and villas rows, process, builder partners, reviews, enquiry. */
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import Ribbon from '@/components/home/Ribbon';
import About from '@/components/home/About';
import Cities from '@/components/home/Cities';
import Projects from '@/components/home/Projects';
import Process from '@/components/home/Process';
import Partners from '@/components/home/Partners';
import Reviews from '@/components/home/Reviews';
import Faq from '@/components/home/Faq';
import Enquire from '@/components/home/Enquire';
import HomeMotion from '@/components/home/HomeMotion';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'GoRealty Property Hub — Real Estate Advisory, Hyderabad',
  description:
    'Trusted real estate company in Hyderabad for RERA-approved 3 & 4 BHK apartments, new launches in Kokapet & Neopolis, luxury villas & NRI advisory.',
  path: '/',
  keywords: [
    'real estate company near me',
    'real estate firm near me',
    '3 BHK apartment for sale in Hyderabad',
    'new launch in Kokapet',
    'new launch in Neopolis',
    'luxury apartments Financial District Hyderabad',
  ],
});

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/assets/video/hero-poster.jpg" />
      <Header home />
      <main id="top">
        <Hero />
        <Ribbon />
        <About />
        <Cities />
        <Projects />
        <Process />
        <Partners />
        <Reviews />
        <Faq />
        <Enquire />
      </main>
      <Footer home credit="Film and photography: Pexels · Project photographs © respective developers · City photography: Wikimedia Commons (CC BY-SA)" />
      <HomeMotion />
    </>
  );
}
