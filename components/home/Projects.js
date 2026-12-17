/* Projects on the home page: one row of apartments and one of villas, the same cards and list as the Apartments and Villas pages. */
import ProjectCard from '@/components/ProjectCard';
import { cardItem, cardGrid } from '@/lib/cards';
import D from '@/lib/listings';
import Reveal from './Reveal';
import { Hy, h2, label, pill, sec } from './ui';

/* the villas row holds two cards, centred */
const VILLA_GRID = 'grid grid-cols-[repeat(2,minmax(0,330px))] justify-center gap-[clamp(14px,1.6vw,24px)] max-[541px]:grid-cols-1';

function Row({ id, type, kicker, title, alt }) {
  return (
    <section id={id} className={`${sec} px-gx ${alt ? 'bg-paper-2' : ''}`}>
      <div className="flex justify-between items-end gap-6 flex-wrap mb-[clamp(32px,4vw,52px)]">
        <div>
          <Reveal className={`${label()} mb-[22px]`}>{kicker}</Reveal>
          <Reveal as="h2" d={1} className={h2}>{title}</Reveal>
        </div>
        <Reveal link href={'/' + type} className={pill('ink')}>More projects <span aria-hidden="true">→</span></Reveal>
      </div>
      <div className={type === 'villas' ? VILLA_GRID : cardGrid}>
        {D[type].slice(0, 4).map((r, k) => <ProjectCard key={r[0]} card={cardItem(r, type, k)} />)}
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <>
      <Row id="projects" type="apartments" kicker="Apartments" title={<>High<Hy />rise living, <em>hand<Hy />picked.</em></>} />
      <Row id="villas" type="villas" kicker="Villas" title={<>Gated communities, <em>quietly green.</em></>} alt />
    </>
  );
}
