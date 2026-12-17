/* The simpler project-page sections (server components): amenity list, related links, location map, similar projects, phone bar. */
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import { cardGrid } from '@/lib/cards';
import { I, W, H2, K, MPH, MPH_P, Em } from './ui';
import MBar from './MBar';

/* brochure pages: the amenities as a list (old .amx) */
export function AmenityList({ items }) {
  return (
    <section id="amenities" className="bg-paper-2 py-(--gap)">
      <div className={W}>
        <div className={MPH}><div><span className={`${K} text-ink-mid`}>Amenities</span><h2 className={`${H2} mt-3`}>Life <em>beyond the door.</em></h2></div><p className={MPH_P}>As listed in the developer’s brochure.</p></div>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-x-[34px] gap-y-0.5">
          {items.map(a => <li key={a} className="flex gap-3 items-center py-3.5 border-b border-line text-[17px]"><I k="ok" className="size-5 text-brass" /><span>{a}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

/* "Keep looking": searches on the Apartments page (old .rl) */
export function Related({ groups }) {
  return (
    <section className="bg-paper-2 py-(--gap)">
      <div className={W}>
        <h2 className={H2}>Keep <em>looking.</em></h2>
        <div className="grid grid-cols-4 gap-[34px] mt-10 max-[1081px]:grid-cols-2 max-[701px]:gap-x-[18px] max-[701px]:gap-y-[26px]">
          {groups.map(([k, v]) => (
            <div key={k}><h3 className="font-normal text-[11.5px] tracking-[.2em] uppercase text-[#80653A] mb-3">{k}</h3>
              <ul>{v.map(x => <li key={x[1]}><Link href={x[0]} className="inline-block py-1.5 text-[15px] text-ink-mid hover:text-ink hover:underline hover:underline-offset-4">{x[1]}<i className="not-italic text-[12.5px] opacity-65 ml-1.5">{x[2]}</i></Link></li>)}</ul></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* the map (old .lo) */
export function Location({ l }) {
  return (
    <section id="location" className="bg-paper text-ink py-(--gap)">
      <div className={W}>
        <div className={MPH}><div><span className={`${K} text-ink-mid`}>Location</span><h2 className={`${H2} mt-3`}><Em h={l.h} /></h2></div><p className={MPH_P}>{l.addr}</p></div>
        <div className="h-[min(70vh,620px)] min-h-[420px] rounded-[30px] overflow-hidden bg-sand max-[701px]:-mx-gx max-[701px]:rounded-none">
          <iframe title={l.title} src={`https://www.google.com/maps?q=${encodeURIComponent(l.q)}&t=h&z=${l.z}&hl=en&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="size-full border-0 block" />
        </div>
      </div>
    </section>
  );
}

/* "Also in <locality>": four project cards (old .sm) */
export function Similar({ s }) {
  return (
    <section className="py-(--gap) bg-paper">
      <div className={W}>
        <h2 className={H2}><Em h={s.h} /></h2>
        <div className={`${cardGrid} mt-10`}>{s.cards.map(c => <ProjectCard key={c.n} card={c} />)}</div>
      </div>
    </section>
  );
}

export { MBar };
