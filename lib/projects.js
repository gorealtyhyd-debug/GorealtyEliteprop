/* Project pages: the data behind /<slug> (server only, it reads files).
   Three kinds, one page shape:
   - 'cinq'     CINQ by Raghava (moved from build-project.js)
   - 'generic'  every other project in lib/listings.js (moved from build-all.js), stock photos and facts
   - 'brochure' projects built from a brochure: content/projects/<slug>.json, written by brochure-kit/build-brochure.js */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import D from '@/lib/listings';
import { cardItem } from '@/lib/cards';

const num = n => Number(n).toLocaleString('en-IN');
export const wa = t => 'https://wa.me/919989860099?text=' + encodeURIComponent(t);
const CONTENT = path.join(process.cwd(), 'content', 'projects');

/* ---- related links ("Keep looking"), from the apartment list ---- */
const split = by => { const p = (by || '').split(' · '); return p[1] ? { b: p[0], l: p[1] } : by === 'Kondapur' ? { b: '', l: by } : { b: p[0], l: '' }; };
function related() {
  const A = D.apartments, loc = r => split(r[6]).l, bh = c => (c.match(/\d/g) || []).map(Number), url = o => '/apartments?' + new URLSearchParams(o), cnt = f => A.filter(f).length;
  return [
    ['By locality', [...new Set(A.map(loc).filter(Boolean))].map(l => [url({ loc: l }), `Apartments in ${l}`, cnt(r => loc(r) === l)]).sort((a, b) => b[2] - a[2])],
    ['By size', [2, 3, 4, 5, 6].map(n => [url({ q: n + ' bhk' }), `${n} BHK in Hyderabad`, cnt(r => bh(r[1]).includes(n))]).filter(x => x[2])],
    ['By possession', ['2026', '2027', '2028', '2029', '2030', '2031'].map(y => [url({ q: y }), `Possession in ${y}`, cnt(r => r[3].includes(y))]).filter(x => x[2])],
    ['By builder', [['Raghava', 'Raghava'], ['Prestige Group', 'Prestige'], ['Myscape', 'Myscape'], ['DSR', 'DSR'], ['Sri Sreenivasa', 'Sri Sreenivasa'], ['Candeur', 'Candeur'], ['Aparna', 'Aparna']].map(b => [url({ q: b[1] }), `${b[0]} projects`, cnt(r => (r[0] + r[6]).includes(b[1]))])],
  ];
}

/* ---- "Also in ..." cards: same locality first, then the rest ---- */
function similar(name, L, type, ci) {
  const same = (a, b) => ci ? a.toLowerCase() === b.toLowerCase() : a === b, ends = (s, e) => ci ? s.toLowerCase().endsWith(e.toLowerCase()) : s.endsWith(e);
  const R = D[type].map((r, k) => [r, type, k]).concat(!ci && type === 'villas' ? D.apartments.map((r, k) => [r, 'apartments', k]) : []);
  const f = R.filter(x => !same(x[0][0], name)), a = f.filter(x => L && ends(x[0][6] || '', L));
  return a.concat(f.filter(x => !a.includes(x))).slice(0, 4).map(x => cardItem(...x));
}

/* ---- the CINQ 2D plan, drawn on the server from the same model the walkthrough uses (public/cinq-plan.js) ---- */
function cinqPlanSvg() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(process.cwd(), 'public', 'cinq-plan.js'), 'utf8'), ctx);
  const P = ctx.window.PLAN;
  return { full: P.svg(), thumb: P.svg({ label: false }) };
}

/* ---------------- CINQ by Raghava ---------------- */
const CINQ_WALK = {
  three: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', scene: '/cinq-home.js', start: 'drawing', light: 5, exposure: 1.22, style: 'base', cube: [30, 5.6, 29],
  order: ['drawing', 'living', 'balcony', 'dining', 'kitchen', 'master', 'mbath', 'bed1', 'bed2', 'bed3'], film: ['drawing', 'living', 'balcony', 'dining', 'kitchen', 'master', 'mbath', 'bed1', 'bed2', 'bed3'],
  mirrors: { mb: [[26.66, 0, 0], [-1, 0, 0], 'Master bathroom'] },
  links: { 'Drawing room': [['dining', 33.9, 27], ['living', 33.9, 22], ['bed3', 36.4, 18]], Dining: ['living', ['drawing', 34.2, 27], ['kitchen', 31.4, 38], ['master', 17.9, 38], ['bed1', 16, 28.5], ['bed2', 18, 24.3]], 'Living room': [['balcony', 29.8, 8.5], ['dining', 30.6, 25], ['drawing', 34.5, 24]], Balcony: [['living', 29.8, 9]], Kitchen: [['dining', 31.4, 38]], 'Master bedroom': [['mbath', 19.8, 42.6], ['dining', 17.9, 38]], 'Master dressing': [['mbath', 21.9, 45], ['master', 19.8, 42.6]], 'Master bathroom': [['master', 21.9, 45]], 'Bedroom 1': [['dining', 16, 28.5]], 'Bedroom 2': [['dining', 18, 22]], 'Bedroom 3': [['living', 36.4, 17.5]], Passage: [['dining', 30, 26], ['bed3', 36.4, 17.5]] },
  stops: { drawing: { name: 'Drawing room', x: 45.6, z: 27.4, yaw: 250 }, living: { name: 'Living room', x: 30.7, z: 17.6, yaw: 305 }, balcony: { name: 'Balcony', x: 29, z: 5.7, yaw: 330 }, dining: { name: 'Dining', x: 31.2, z: 34.2, yaw: 300 }, kitchen: { name: 'Kitchen', x: 31, z: 44.6, yaw: 72 }, master: { name: 'Master bedroom', x: 16.6, z: 43.6, yaw: 228 }, mbath: { name: 'Master bathroom', x: 22.9, z: 46.4, yaw: 112 }, bed1: { name: 'Bedroom 1', x: 12.4, z: 30, yaw: 225 }, bed2: { name: 'Bedroom 2', x: 15.8, z: 17.6, yaw: 310 }, bed3: { name: 'Bedroom 3', x: 43.6, z: 15.2, yaw: 310 } },
};
/* master plan: read from the developer's site plan (1200 x 903). Homes are A, B (east facing) and C, D (west facing). */
const TW = (n, z, at, h) => ({ t: 'Tower ' + n, n, at, z, h: h.map((x, i) => ['ABCD'[i], i < 2 ? 'East facing' : 'West facing', x[0], x[1], x[2]]) });
const MP = [
  TW(1, 2.5, [440, 668], [[3620, 388, 692], [3630, 397, 618], [3589, 509, 620], [3644, 497, 706]]),
  TW(2, 2.5, [698, 688], [[3586, 642, 715], [3589, 653, 635], [3592, 757, 640], [3620, 746, 730]]),
  TW(3, 2.5, [948, 712], [[3586, 888, 748], [3584, 899, 667], [3579, 1005, 688], [3575, 997, 760]]),
  TW(4, 2.5, [468, 308], [[3620, 403, 322], [3630, 432, 250], [3589, 535, 283], [3644, 508, 360]]),
  TW(5, 2.5, [710, 375], [[3586, 643, 396], [3584, 673, 318], [3579, 775, 360], [3575, 743, 430]]),
  { t: 'Clubhouse and pool', k: 'pool', at: [398, 466], z: 2.3, p: 'The sculpted clubhouse stands at the centre left of the site, with the pool along its edge.' },
  { t: 'Sports courts', k: 'gym', at: [510, 112], at2: [222, 606], z: 2.3, p: 'One court sits at the north corner, another beside the entrance on the west side.' },
  { t: 'Central gardens', k: 'tree', at: [652, 520], z: 2.3, p: 'Winding paths, planting and seating between the five towers.' },
  { t: 'Entry and exit', k: 'car', at: [268, 770], z: 2, p: 'Both gates open on the 24 metre wide road at the south west corner.' }];
const px = a => ({ left: `${((a[0] - 40) / 12).toFixed(2)}%`, top: `${(a[1] / 9.03).toFixed(2)}%` });
const rng = h => { const v = h.map(x => x[2]); return `${num(Math.min(...v))} to ${num(Math.max(...v))} sft`; };

function cinq() {
  const name = 'CINQ by Raghava', plan = cinqPlanSvg();
  const AM = [['/assets/img/cinq/f09.jpg', 'Rooftop pool', 'pool', 'Water at the edge of the sky', 64, 46], ['/assets/img/cq-2.jpg', 'Clubhouse', 'club', 'A building of its own', 24, 40], ['/assets/img/cinq/f08.jpg', 'Fitness floor', 'gym', 'Train behind glass', 54, 61], ['/assets/img/cq-3.jpg', 'Arrival lobby', 'car', 'A hotel welcome, every day', 46, 80], ['/assets/img/cinq/f07.jpg', 'Landscaped grounds', 'tree', 'Green at your doorstep', 12, 74], ['/assets/img/about-cinq.jpg', 'Sky terraces', 'sky', 'The crown, lit at night', 71, 22]];
  return {
    kind: 'cinq', slug: 'cinq-by-raghava', name, type: 'apartments',
    title: 'CINQ by Raghava, Financial District: 4 BHK plans, price and walkthrough — GoRealty',
    description: 'CINQ by Raghava in the Financial District, Hyderabad. 4 BHK homes of 3,575 to 3,644 sft. See 2D and 3D floor plans, sft wise pricing, a price and EMI calculator and a 360 degree walkthrough.',
    hero: {
      img: '/assets/img/cinq/f03.jpg', imgPos: '50% 100%', alt: '', crumb: 'CINQ', h1: 'CINQ', by: 'by Raghava · Financial District, Hyderabad',
      pt: { href: '#walk', img: '/assets/img/walk/living_s.jpg', icon: 'cube', label: 'Step inside' },
      facts: [['Homes', '4 BHK'], ['Size', '3,575 – 3,644 sft'], ['Possession', 'Feb 2031'], ['Price', 'On request']],
      acts: [{ href: '/#enquire', label: 'Book a visit' }, { href: '#walk', label: 'Walk inside', icon: 'cube', o: true }],
    },
    cinq: {
      tower: '/assets/img/cinq/tower.webp', img3d: '/assets/img/plans/cinq-3584-iso.webp', svg: plan.full, thumb: plan.thumb,
      facts: [['Possession', 'February 2031'], ['Location', 'Financial District'], ['Developer', 'Raghava'], ['RERA', 'P02400009341']],
      brochure: wa('Hello GoRealty, please send me the brochure for ' + name + '.'),
    },
    price: { units: [{ sft: 3584, home: '4 BHK' }, { sft: 3575, home: '4 BHK' }, { sft: 3644, home: '4 BHK' }], rate: 10000, min: 5000, gst: true, label: 'Sample rate, for layout only',
      bands: [{ name: 'Lower floors', rise: 0, top: '66%', at: [585, 960] }, { name: 'Middle floors', rise: 0, top: '42%', at: [585, 620] }, { name: 'Higher floors', rise: 0, top: '18%', at: [585, 250] }] },   /* at: spot on the tower picture (740 x 1258 px) */
    master: {
      kind: 'pins', img: '/assets/img/cinq/master-plan.webp', w: 2400, h: 1806,
      alt: 'CINQ master plan: five towers around a clubhouse and central gardens, sports courts to the north and west, entry and exit on the 24 metre road to the south west',
      items: MP.map(m => ({ t: m.t, n: m.n || null, k: m.k || null, p: m.p || null, at: px(m.at), at2: m.at2 ? px(m.at2) : null, x: (m.at[0] - 40) / 1200, y: m.at[1] / 903, z: m.z,
        range: m.h ? rng(m.h) : null, homes: m.h ? m.h.map(h => ({ l: h[0], face: h[1], sft: num(h[2]), at: px([h[3], h[4]]) })) : null })),
    },
    walk: {
      cfg: CINQ_WALK, scripts: ['/cinq-plan.js'], aria: '360 degree walkthrough', poster: null,
      note: 'Home B in Towers 3 and 5, 3,584 sft, built to scale from the developer’s plan. Furniture and finishes are a design idea; the real finishes will differ.',
    },
    gallery: [['/assets/img/about-cinq.jpg', 'The crowns'], ['/assets/img/cinq/f09.jpg', 'The rooftop pool'], ['/assets/img/cq-3.jpg', 'The arrival lobby'], ['/assets/img/hero-cinq.jpg', 'The towers at night'], ['/assets/img/cq-2.jpg', 'The clubhouse'], ['/assets/img/cinq/f03.jpg', 'From the street'], ['/assets/img/cinq/f08.jpg', 'The podium'], ['/assets/img/cinq/f07.jpg', 'Morning light'], ['/assets/img/cinq/f11.jpg', 'The skyline']].map(g => ({ src: g[0], cap: g[1], alt: g[1] })),
    amenities: { kind: 'pins', img: '/assets/img/cq-2.jpg', alt: 'The clubhouse, pool and podium seen from above', items: AM.map(a => ({ img: a[0], t: a[1], k: a[2], p: a[3], x: a[4], y: a[5] })) },
    related: related(),
    location: { h: ['In the heart of ', 'the Financial District.'], addr: 'Road No. 2, Financial District, Nanakramguda, Hyderabad, Telangana 500032', title: 'Map showing CINQ by Raghava, Road No. 2, Financial District', q: 'CINQ by Raghava, Road No. 2, Financial District, Nanakramguda, Hyderabad, Telangana 500032', z: 17 },
    mbar: wa('Hello GoRealty, I would like details of ' + name + '.'),
  };
}

/* ---------------- projects made from the listing rows ---------------- */
const OWN = { 'Prestige Clairemont': ['/assets/img/pc-1c.jpg', '/assets/img/pc-2c.jpg', '/assets/img/pc-3c.jpg'], 'The Art': ['/assets/img/art-1.jpg', '/assets/img/art-2.jpg', '/assets/img/art-3c.jpg'] };
const INT = ['6980724', '7534561', '13722826', '33529500'], CAP = ['The building', 'Arrival', 'Another view'];
export const h1Size = len => len < 9 ? 'clamp(104px,15vw,220px)' : len < 14 ? 'clamp(68px,10.5vw,156px)' : len < 21 ? 'clamp(56px,8.2vw,118px)' : 'clamp(46px,6.4vw,92px)';
export const bkcSize = len => len < 9 ? 44 : len < 16 ? 32 : 25;

function generic(row, type, n) {
  const [name, cfg, size, poss, rera, , by, reg] = row, T = type === 'villas' ? 'Villas' : 'Apartments';
  const { b, l } = split(by), own = OWN[name], pool = D.stock[type], im = own || [pool[n % pool.length], INT[n % 4], pool[(n + 3) % pool.length]].map(x => `/assets/img/stock/${x}.jpg`);
  const dated = /\d{4}/.test(poss), nums = (size.match(/[\d,]+/g) || []).map(x => +x.replace(/,/g, '')), units = [...new Set(nums)].map((s, k, a) => ({ sft: s, label: a.length > 1 ? (k ? 'Largest home' : 'Smallest home') : 'Home' }));
  const line = [b && 'by ' + b, l ? l + ', Hyderabad' : 'Hyderabad'].filter(Boolean).join(' · '), sz = size ? size + ' sft' : 'On request', cfgS = cfg || T;
  const about = `${name} is a ${type === 'villas' ? 'villa community' : 'residential project'}${b ? ` by ${b}` : ''} in ${l ? l + ', ' : ''}Hyderabad${cfg ? `, with ${cfg}` : ''}${size ? ` of ${size.replace('From ', 'from ')} sft` : ''}.${dated ? ` The completion date on record is ${poss}.` : poss === 'Ready to move' ? ' It is ready to move in.' : ''}${reg ? ` RERA number ${reg}.` : rera ? ' RERA registered.' : ''}`;
  return {
    kind: 'generic', slug: D.pages[name], name, type,
    title: `${name}${l ? ', ' + l : ''}: ${cfgS}, sizes and price — GoRealty`, description: about,
    hero: {
      img: im[0], alt: own ? name : '', rep: !own, crumb: name, h1: name, h1Size: h1Size(name.length), by: line,
      pt: { href: '#gallery', img: im[1], icon: 'img', label: 'See photos' },
      facts: [['Homes', cfg ? (cfg.match(/^.*?BHK/) || [cfg])[0] : 'On request'], ['Size', sz], [dated ? 'Completion' : 'Possession', poss || 'On request'], ['Price', 'On request']],
      acts: [{ href: '/#enquire', label: 'Book a visit' }, { href: units.length ? '#price' : wa('Hello GoRealty, please send me the price for ' + name + '.'), label: 'Price', icon: 'calc', o: true }],
    },
    overview: {
      img: im[2], rep: !own, name, about,
      rows: [['Configuration', cfgS], ['Home sizes', sz], [dated ? 'Completion' : 'Possession', poss || 'On request'], l && ['Location', l], b && ['Developer', b], ['RERA', reg || (rera ? 'Registered' : 'On request')]].filter(Boolean),
      plans: wa('Hello GoRealty, please send me the floor plans for ' + name + '.'),
      bkc: { img: im[0], fs: bkcSize(name.length), builder: b },
      brochure: { href: wa('Hello GoRealty, please send me the brochure for ' + name + '.') },
    },
    price: units.length ? { units: units.map(u => ({ sft: u.sft, home: u.label, bhk: cfgS })), rate: 10000, min: 5000, gst: poss !== 'Ready to move', label: 'Sample rate, for layout only' } : null,
    gallery: im.map((g, k) => ({ src: g, cap: own ? CAP[k] : 'Representative image', alt: '' })),
    similar: { h: l ? ['Also in ', `${l}.`] : ['You may ', 'also like.'], cards: similar(name, l, type, false) },
    related: related(),
    mbar: wa('Hello GoRealty, I would like details of ' + name + '.'),
  };
}

/* ---------------- brochure projects (content/projects/<slug>.json) ---------------- */
function brochureSlugs() {
  try { return fs.readdirSync(CONTENT).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)); } catch { return []; }
}
function brochure(slug) {
  const P = JSON.parse(fs.readFileSync(path.join(CONTENT, slug + '.json'), 'utf8'));
  return { ...P, kind: 'brochure', related: related(), similar: { h: P.loc ? ['Also in ', `${P.loc}.`] : ['You may ', 'also like.'], cards: similar(P.name, P.loc, P.type, true) } };
}

/* every project page slug: one per listing row, plus the brochure-built projects */
export function projectSlugs() {
  return [...new Set([...Object.values(D.pages), ...brochureSlugs()])];
}
export function getProject(slug) {
  if (!/^[a-z0-9-]{1,80}$/.test(slug || '')) return null;
  if (brochureSlugs().includes(slug)) return brochure(slug);
  if (slug === 'cinq-by-raghava') return cinq();
  for (const type of ['apartments', 'villas']) {
    const n = D[type].findIndex(r => D.pages[r[0]] === slug);
    if (n >= 0) return generic(D[type][n], type, n);
  }
  return null;
}
