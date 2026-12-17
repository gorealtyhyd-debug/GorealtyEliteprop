/* Project pages at /<slug>: CINQ by Raghava, every listing (lib/listings.js) and the brochure-built projects (content/projects/*.json).
   The data comes from lib/projects.js; the sections live in components/project/. */
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProject, projectSlugs } from '@/lib/projects';
import Hero from '@/components/project/Hero';
import CinqOverview from '@/components/project/CinqOverview';
import Overview from '@/components/project/Overview';
import Price from '@/components/project/Price';
import FloorPlans from '@/components/project/FloorPlans';
import MasterPlan from '@/components/project/MasterPlan';
import Walk from '@/components/project/Walk';
import Gallery from '@/components/project/Gallery';
import Amenities from '@/components/project/Amenities';
import { AmenityList, Related, Location, Similar, MBar } from '@/components/project/Sections';

export function generateStaticParams() {
  return projectSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.description } : {};
}
export const viewport = { themeColor: '#0C1628' };

/* the slug is awaited before anything renders, so an unknown address gets notFound() before the response starts: a real 404 status */
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return (
    <>
      <Project slug={slug} />
      <Footer className="mt-[clamp(72px,8vw,112px)] max-[701px]:pb-[84px]" />
    </>
  );
}

function Project({ slug }) {
  const p = getProject(slug);
  if (!p) notFound();
  /* what walk.js and the calculator know of the project (the old window.PROJECT) */
  const project = { name: p.name, sample: true, gst: 5, units: (p.price?.units || []).map(u => ({ sft: u.sft, bhk: u.bhk })), bands: p.price?.bands || [] };
  return (
    <>
      <Header light current="projects" />
      <main className="[--gap:clamp(76px,8.5vw,124px)]">
        <Hero hero={p.hero} type={p.type} gen={p.kind !== 'cinq'} />
        {p.kind === 'cinq' ? <CinqOverview c={p.cinq} price={p.price} name={p.name} /> : <Overview o={p.overview} />}
        {p.kind === 'cinq' && <MasterPlan m={p.master} />}
        {p.plans && <FloorPlans p={p.plans} />}
        {p.walk && <Walk walk={p.walk} project={project} />}
        {p.kind !== 'cinq' && p.price && <Price p={p.price} name={p.name} section />}
        <Gallery items={p.gallery} />
        {p.amenities?.kind === 'pins' && <Amenities a={p.amenities} />}
        {p.amenities?.kind === 'list' && <AmenityList items={p.amenities.items} />}
        {p.kind === 'brochure' && p.master && <MasterPlan m={p.master} />}
        {p.kind === 'brochure' && <Location l={p.location} />}
        {p.similar && <Similar s={p.similar} />}
        {p.kind !== 'brochure' && <Related groups={p.related} />}
        {p.kind === 'cinq' && <Location l={p.location} />}
      </main>
      <MBar wa={p.mbar} />
    </>
  );
}
