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
import { buildMetadata, breadcrumbSchema, projectSchema, jsonLdScript } from '@/lib/seo';

export function generateStaticParams() {
  return projectSlugs().map(slug => ({ slug }));
}

function trimMeta(text, max) {
  const s = (text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const idx = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(' '));
  return (idx > max * 0.6 ? cut.slice(0, idx) : cut).replace(/[.,;:\s-]+$/, '') + '…';
}

export async function generateMetadata({ params }) {
  const p = getProject((await params).slug);
  if (!p) return {};
  const locality = p.loc || (p.hero?.by || '').split('·')[1]?.split(',')[0]?.trim() || 'Hyderabad';
  const homes = p.hero?.facts?.find(f => f[0] === 'Homes')?.[1] || '';
  const idealTitle = p.title && p.title.length <= 60
    ? p.title
    : (homes && `${p.name} — ${homes} ${locality} | GoRealty`.length <= 60
      ? `${p.name} — ${homes} ${locality} | GoRealty`
      : trimMeta(`${p.name}, ${locality} | GoRealty`, 60));
  const idealDesc = trimMeta(p.description, 158);
  return buildMetadata({
    title: idealTitle,
    description: idealDesc,
    path: `/${p.slug}`,
    image: p.hero?.img,
    keywords: [
      p.name,
      `${p.name} ${locality}`,
      homes ? `${homes} in ${locality}` : `apartments in ${locality}`,
      `${p.name} price floor plan`,
      `new launch in ${locality}`,
      'RERA approved projects Hyderabad',
    ],
  });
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
  const listPath = p.type === 'villas' ? '/villas' : '/apartments';
  const listName = p.type === 'villas' ? 'Villas' : 'Apartments';
  const crumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: listName, path: listPath },
    { name: p.name, path: `/${p.slug}` },
  ]);
  const listingSchema = projectSchema(p);
  /* what walk.js and the calculator know of the project (the old window.PROJECT) */
  const project = { name: p.name, sample: true, gst: 5, units: (p.price?.units || []).map(u => ({ sft: u.sft, bhk: u.bhk })), bands: p.price?.bands || [] };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(listingSchema) }} />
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
