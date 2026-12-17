'use client';
/* Apartments and Villas pages: film header with the search bar (Location, Type, free text), the project cards, and a closing band.
   A search can come in the address: /apartments?q=3 bhk or ?loc=Kokapet. */
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import D from '@/lib/listings';
import { cardItem, waLink } from '@/lib/cards';
import ProjectCard from '@/components/ProjectCard';
import Film from './Film';
import SearchSelect from './SearchSelect';
import { scrollToTarget } from '@/components/SmoothScroll';

const TEXT = {
  apartments: { film: 'towers', crumb: 'Apartments', h1: <>Apartments, <em className="italic">above</em> the city.</>, lead: 'Our elite collection: twenty-nine high-rise residences from Hyderabad’s most respected developers, each one checked before it reaches this page.', ph: 'Project, builder or 3 BHK', aria: 'Search apartments by project, builder, size or 3 BHK', one: 'apartment project', many: 'apartment projects', grid: 'Apartment projects', more: 'Show more apartments' },
  villas: { film: 'villa', crumb: 'Villas', h1: <>Villas, <em className="italic">gated</em> and green.</>, lead: 'Triplex homes and gated communities across West Hyderabad, shortlisted for builder record, approvals and long-term value.', ph: 'Community, builder or 4 BHK', aria: 'Search villas by community, builder, size or 4 BHK', one: 'villa community', many: 'villa communities', grid: 'Villa communities', more: 'Show more villas' },
};
const CITY = { Bangalore: 'On request', Dubai: 'On request', Pune: 'Coming soon', Chennai: 'Coming soon' };
const STEP = 12;

/* every BHK a configuration covers, so that "3 bhk" finds "2 to 4 BHK" and "2, 2.5 & 3 BHK" */
const bhks = cfg => {
  const out = new Set(), m = cfg.match(/([\d.,\s&–-]|to)+(?=\s*BHK)/gi) || [];
  m.forEach(part => {
    const nums = (part.match(/\d+(?:\.\d)?/g) || []).map(Number); if (!nums.length) return;
    if (/to|–|-/.test(part) && nums.length === 2) { for (let n = Math.ceil(nums[0]); n <= nums[1]; n++) out.add(n); out.add(nums[0]); out.add(nums[1]); }
    else nums.forEach(n => out.add(n));
  });
  return [...out];
};

export default function ListingPage({ type }) {
  const t = TEXT[type], router = useRouter();
  const rows = D[type];
  /* the projects, with what the search looks through */
  const { items, places } = useMemo(() => {
    const places = {}; rows.forEach(r => { const l = (r[6] || '').split(' · ')[1]; if (l) places[l] = 0; });
    const items = rows.map((row, k) => {
      const [n, cfg, size, poss, rera, , by = ''] = row;
      const place = Object.keys(places).find(l => by === l || by.endsWith('· ' + l)) || '';
      return { row, k, n, place, bhk: bhks(cfg), hay: `${n} ${by} ${cfg} ${size} ${size.replace(/,/g, '')} ${poss} ${rera ? 'rera approved' : ''} hyderabad`.toLowerCase() };
    });
    items.forEach(o => { if (o.place) places[o.place]++; });
    return { items, places };
  }, [rows]);

  const [q, setQ] = useState(''), [applied, setApplied] = useState(''), [loc, setLoc] = useState(''), [shown, setShown] = useState(STEP), [menu, setMenu] = useState('');
  const gridRef = useRef(null), inputRef = useRef(null), deb = useRef(0);

  /* a search passed in the address */
  useEffect(() => {
    const P = new URLSearchParams(location.search), l0 = P.get('loc') || '', q0 = P.get('q') || '';
    if (q0) { setQ(q0); setApplied(q0); }
    if (l0 in places || l0 in CITY) setLoc(l0);
  }, [places]);

  /* menus close on a click elsewhere or Escape */
  useEffect(() => {
    if (!menu) return;
    const click = e => { if (!e.target.closest('[data-hsel]')) setMenu(''); };
    const key = e => { if (e.key === 'Escape') setMenu(''); };
    addEventListener('click', click); addEventListener('keydown', key);
    return () => { removeEventListener('click', click); removeEventListener('keydown', key); };
  }, [menu]);

  const list = useMemo(() => {
    if (CITY[loc]) return [];
    let s = applied.toLowerCase().trim(); const want = [];
    s = s.replace(/(\d+(?:\.\d)?)\s*bhk/g, (m, n) => { want.push(+n); return ' '; });
    const toks = s.split(/\s+/).filter(Boolean);
    return items.filter(o => want.every(n => o.bhk.includes(n)) && toks.every(k => o.hay.includes(k)) && (!loc || o.place === loc));
  }, [applied, loc, items]);

  const qq = applied.trim(), on = !!(qq || loc), part = on ? list : list.slice(0, shown), city = CITY[loc];
  const what = [qq && `“${qq}”`, loc && !city && `in ${loc}`].filter(Boolean).join(' ');

  const locOpts = [{ group: 'Hyderabad' }, { v: '', label: 'All Hyderabad', side: items.length },
    ...Object.keys(places).sort((a, b) => places[b] - places[a] || a.localeCompare(b)).map(l => ({ v: l, label: l, side: places[l] })),
    { group: 'Other cities in India' }, ...['Bangalore', 'Pune', 'Chennai'].map(c => ({ v: c, label: c, side: CITY[c] })),
    { group: 'United Arab Emirates' }, { v: 'Dubai', label: 'Dubai', side: CITY.Dubai }];
  const typeOpts = [{ v: 'apartments', label: 'Apartments' }, { v: 'villas', label: 'Villas' }];

  const pickType = v => {
    setMenu('');
    if (v === type) return;
    const u = new URLSearchParams(); if (q.trim()) u.set('q', q.trim()); if (loc) u.set('loc', loc);
    router.push('/' + v + (u.toString() ? '?' + u : ''));
  };
  const submit = e => {
    e.preventDefault(); clearTimeout(deb.current); setMenu(''); setApplied(q);
    scrollToTarget(gridRef.current.getBoundingClientRect().top + scrollY - 150, { duration: 1.2 });
  };
  const type1 = e => { const v = e.target.value; setQ(v); clearTimeout(deb.current); deb.current = setTimeout(() => setApplied(v), 90); };

  const pill = 'inline-flex items-center justify-center gap-3 rounded-full text-[12px] tracking-[.2em] uppercase whitespace-nowrap py-4 px-[30px] border transition-[background-color,color,border-color] duration-[350ms] ease-lux';

  return (
    <main>
      <section data-hero data-dark className="relative isolate z-3 min-h-[clamp(520px,74vh,680px)] flex flex-col justify-end items-center text-center pt-[150px] max-[641px]:pt-[120px] pb-24 px-gx text-paper
        after:content-[''] after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(to_bottom,rgba(12,22,40,.5),rgba(12,22,40,.22)_38%,rgba(12,22,40,.78))]">
        <Film name={t.film} />
        <nav aria-label="Breadcrumb" className="text-[10.5px] tracking-[.26em] uppercase text-[rgba(251,248,242,.82)]">
          <Link href="/" className="border-b border-transparent transition-colors duration-300 hover:border-current">Home</Link> · <a href="/#projects" className="border-b border-transparent transition-colors duration-300 hover:border-current">Projects</a> · <b className="font-normal text-white">{t.crumb}</b>
        </nav>
        <h1 className="font-display font-light text-[clamp(50px,7.8vw,112px)] leading-[.98] tracking-[-.014em] mt-4 [text-shadow:0_2px_40px_rgba(6,12,24,.5)]">{t.h1}</h1>
        <p className="max-w-[56ch] mt-4 text-[clamp(15.5px,1.2vw,17.5px)] leading-[1.6] text-[rgba(251,248,242,.88)]">{t.lead}</p>

        <form role="search" onSubmit={submit}
          className="lsearch relative flex items-center max-[761px]:flex-wrap w-full max-w-[960px] mt-[26px] p-2 rounded-full max-[761px]:rounded-[24px] bg-white/12 border border-white/32 text-white backdrop-blur-[20px] backdrop-saturate-[1.5] shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_30px_60px_-30px_rgba(0,0,0,.6)] transition-[border-color] duration-300 focus-within:border-white/65">
          <SearchSelect label="Location" shown={loc || 'Hyderabad'} options={locOpts} value={loc} open={menu === 'loc'} setOpen={o => setMenu(o ? 'loc' : '')}
            onPick={v => { setMenu(''); setLoc(v); }} />
          <span aria-hidden="true" className="flex-none w-px h-[30px] mx-1.5 bg-white/24 max-[761px]:hidden" />
          <SearchSelect label="Type" menuLabel="Property type" shown={t.crumb} options={typeOpts} value={type} open={menu === 'type'} setOpen={o => setMenu(o ? 'type' : '')} onPick={pickType} alignRight />
          <span aria-hidden="true" className="flex-none w-px h-[30px] mx-1.5 bg-white/24 max-[761px]:hidden" />
          {/* on small screens the menus take the first line, the search the second */}
          <span aria-hidden="true" className="hidden max-[761px]:block order-1 basis-full h-px my-1 bg-white/16" />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="max-[761px]:order-2 size-[19px] flex-none opacity-85 ml-4 mr-3 max-[761px]:ml-3.5 max-[761px]:mr-2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input ref={inputRef} type="search" autoComplete="off" placeholder={t.ph} aria-label={t.aria} value={q} onChange={type1}
            className="max-[761px]:order-2 flex-1 min-w-0 outline-0 text-[16.5px] max-[641px]:text-[16px] font-light py-3 placeholder:text-white/75 [&::-webkit-search-cancel-button]:hidden" />
          <button type="button" aria-label="Clear search" onClick={() => { setQ(''); setApplied(''); inputRef.current.focus(); }}
            className={`max-[761px]:order-2 size-[34px] rounded-full place-items-center text-[15px] text-white/80 hover:bg-white/14 ${q.trim() ? 'grid' : 'hidden'}`}>✕</button>
          <button type="submit" className="max-[761px]:order-2 flex-none ml-2 inline-flex items-center h-[52px] max-[761px]:h-[46px] px-7 max-[761px]:px-5 rounded-full bg-paper text-ink text-[12px] tracking-[.2em] uppercase transition-colors duration-300 hover:bg-white">Search</button>
        </form>
      </section>

      <section aria-label={'Search ' + type} className="relative z-2 pt-[30px] px-gx flex flex-col items-center">
        <p aria-live="polite" className="text-center leading-[1.8] text-[10.5px] tracking-[.26em] uppercase text-ink-mid">
          {city ? `${loc} · ${city}`
            : on ? <><b className="font-normal text-ink">{list.length}</b> of {items.length} {t.many} {qq ? 'match ' : ''}{what}</>
            : <>Showing <b className="font-normal text-ink">{part.length}</b> of {items.length} {items.length === 1 ? t.one : t.many} · Hyderabad</>}
        </p>
      </section>

      <section ref={gridRef} aria-label={t.grid}
        className={`grid gap-[clamp(14px,1.6vw,24px)] pt-11 px-gx max-w-[1560px] mx-auto
          ${type === 'villas' ? 'grid-cols-[repeat(2,minmax(0,330px))] justify-center max-[861px]:grid-cols-2 max-[861px]:justify-normal max-[561px]:grid-cols-1' : 'grid-cols-4 max-[1181px]:grid-cols-3 max-[1000px]:grid-cols-2 max-[561px]:grid-cols-1'}`}>
        {part.length ? part.map((o, i) => <ProjectCard key={o.n} card={cardItem(o.row, type, o.k)} pre eager={i < 4} delay={(i % 4) * 70} />)
          : <div className="col-span-full text-center pt-10 pb-2.5">
              <b className="block font-display font-light text-[clamp(30px,3.4vw,46px)] leading-[1.1]">{city ? `Projects in ${loc} are ${city === 'On request' ? 'shared on request' : 'coming soon'}.` : `Nothing matches ${what}.`}</b>
              <p className="mx-auto mt-3 mb-[22px] max-w-[46ch] text-ink-mid">Tell us what you are looking for and we will send a shortlist that fits.</p>
              <a className={`${pill} border-transparent bg-paper text-ink hover:bg-white`} href={waLink(`Hello GoRealty, I am looking for ${qq || t.many}${loc ? ' in ' + loc : ''}.`)} target="_blank" rel="noopener">Ask GoRealty</a>
            </div>}
      </section>
      <div hidden={on || shown >= list.length} className="flex justify-center pt-11 px-gx">
        <button type="button" onClick={() => setShown(shown + STEP)} className={`${pill} border-ink text-ink hover:bg-ink hover:text-paper`}>{t.more}</button>
      </div>
      <p className="max-w-[1560px] mx-auto pt-[30px] px-gx text-[12.5px] leading-[1.6] text-ink-soft">Configurations, sizes and possession dates are as published by the developers and may change; please confirm with our team before you decide. Photographs marked “Representative image” are illustrative and do not show the named project.</p>

      <section data-dark className="mt-[clamp(72px,8vw,112px)] flex justify-between items-center gap-8 flex-wrap text-paper py-[clamp(56px,7vw,96px)] px-gx bg-ink bg-[radial-gradient(60%_120%_at_20%_0%,rgba(40,70,115,.55),transparent_70%)]">
        <div>
          <h2 className="font-display font-light text-[clamp(34px,4.2vw,60px)] leading-[1.02]">Not sure where to <em className="italic">start?</em></h2>
          <p className="mt-3 max-w-[50ch] text-[rgba(251,248,242,.78)]">Tell us the budget and the part of the city you like. We will send back a shortlist of three, with the reasons for each.</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <a className={`${pill} border-transparent bg-paper text-ink hover:bg-white`} href="/#enquire">Get a shortlist</a>
          <a className={`${pill} border-[rgba(251,248,242,.6)] text-paper hover:bg-[rgba(251,248,242,.14)]`} href="tel:+919989860099">+91 99898 60099</a>
        </div>
      </section>
    </main>
  );
}
