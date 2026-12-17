/* Builds the page data for /<slug> in the CINQ project-page design from a reviewed brochure (brochures/<slug>/project.json).
   node brochure-kit/build-brochure.js <slug>          (run from the gorealty-next folder or anywhere: it changes to it)
   The chosen pictures are copied unchanged to public/assets/projects/<slug>/ (served at /assets/projects/<slug>/),
   and the page data is written to content/projects/<slug>.json, which app/[slug]/page.js renders (see lib/projects.js). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..'); process.chdir(ROOT);
const slug = process.argv[2]; if (!/^[a-z0-9-]{1,60}$/.test(slug || '')) { console.error('usage: node brochure-kit/build-brochure.js <slug>'); process.exit(1); }
const dir = `brochures/${slug}`, P = JSON.parse(fs.readFileSync(`${dir}/project.json`, 'utf8')), F = P.facts;
const D = (m => m.default || m)(require(path.join(ROOT, 'lib/listings.js')));
const num = n => Number(n).toLocaleString('en-IN');
const wa = t => 'https://wa.me/919989860099?text=' + encodeURIComponent(t);

/* ---- pictures: copy the chosen ones unchanged ---- */
const outA = `public/assets/projects/${slug}`, url = f => '/' + f.replace(/^public\//, '');   /* file on disk -> address on the site */
fs.mkdirSync(outA, { recursive: true }); for (const f of fs.readdirSync(outA)) if (!/^(plan-\d+(-3d\.webp|\.js)|walk-\d+|_work)$/.test(f)) fs.rmSync(`${outA}/${f}`, { recursive: true, force: true });
const used = new Map(); const put = f => { if (!f) return ''; if (used.has(f)) return used.get(f); const src = `${dir}/${f}`; if (!fs.existsSync(src)) return ''; const dst = `${outA}/${path.basename(f)}`; fs.copyFileSync(src, dst); used.set(f, url(dst)); return url(dst); };
const all = [...P.images.map(i => ({ ...i })), ...P.pages.map(p => ({ ...p, file: p.hi || p.file }))];
const pics = t => all.filter(x => x.tag === t);
const gallery = [...pics('hero'), ...pics('gallery')], hero = gallery[0], master = pics('master_plan')[0], stockOnly = gallery.length && gallery.every(g => g.stock);
if (!hero) { console.error('No photo is marked Gallery or Hero. Mark at least one in the review screen.'); process.exit(2); }
const G = gallery.slice(0, 14).map(g => ({ src: put(g.file), cap: g.stock ? 'Representative image' : g.page ? `From the brochure, page ${g.page}` : 'From the developer', stock: !!g.stock }));
const units = (P.units || []).map((u, i) => [u, i]).filter(([u]) => u.sft || u.plan).map(([u, i]) => ({ i, label: u.label || 'Home', bhk: u.bhk || F.config || '', sft: +u.sft || null, facing: u.facing || '', plan: put(u.plan) }));
const masterSrc = master && put(master.file);
global.window = global.window || {}; require(path.join(ROOT, 'public/assets/js/plan-runtime.js'));
units.forEach(u => { const f = `${outA}/plan-${u.i}.js`; if (!fs.existsSync(f)) return; const ctx = { makePlan: window.makePlan, window: {} }; vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx); u.model = url(f); u.svg = ctx.window.PLAN.svg(); u.pic = fs.existsSync(`${outA}/plan-${u.i}-3d.webp`) ? url(`${outA}/plan-${u.i}-3d.webp`) : ''; u.walkDir = fs.existsSync(`${outA}/walk-${u.i}/lightmap.jpg`) ? `${outA}/walk-${u.i}/` : ''; u.walkCfg = ctx.window.PLAN.walk; });
const WU = units.find(u => u.walkDir);
let brochure = ''; if (P.brochure && fs.existsSync(P.brochure)) { const sz = fs.statSync(P.brochure).size; if (sz <= 40e6) { fs.copyFileSync(P.brochure, `${outA}/brochure.pdf`); brochure = url(`${outA}/brochure.pdf`); } else console.log(`brochure is ${(sz / 1e6).toFixed(0)} MB, too large to put on the site: the button asks on WhatsApp instead`); }

/* ---- words ---- */
const name = F.name, type = F.type === 'villa' ? 'villas' : 'apartments', T = type === 'villas' ? 'Villas' : 'Apartments', loc = F.locality || '';
const sizes = units.map(u => u.sft).filter(Boolean).concat(F.sizes_sft || []).filter(Boolean), lo = sizes.length ? Math.min(...sizes) : 0, hi = sizes.length ? Math.max(...sizes) : 0;
const sizeS = lo ? (lo === hi ? `${num(lo)} sft` : `${num(lo)} – ${num(hi)} sft`) : 'On request';
const poss = (() => { const m = /^(\d{4})-(\d{2})/.exec(F.possession || ''); return m ? new Date(+m[1], +m[2] - 1, 1).toLocaleString('en-GB', { month: 'long', year: 'numeric' }) : F.possession || 'On request'; })();
const cfg = F.config || [...new Set(units.map(u => u.bhk).filter(Boolean))].join(', ') || T;
const rate = F.show_price && +F.rate_psf ? +F.rate_psf : 0;
const about = F.description || `${name} is a ${type === 'villas' ? 'villa community' : 'residential project'}${F.builder ? ` by ${F.builder}` : ''} in ${loc ? loc + ', ' : ''}${F.city || 'Hyderabad'}${cfg ? `, with ${cfg} homes` : ''}${lo ? ` of ${sizeS}` : ''}${F.towers ? ` across ${F.towers} tower${+F.towers > 1 ? 's' : ''}` : ''}${F.floors ? ` (${F.floors})` : ''}${F.acres ? ` on ${F.acres} acres` : ''}.`;
const rows = [['Configuration', cfg], ['Home sizes', sizeS], ['Possession', poss], loc && ['Location', loc], F.builder && ['Developer', F.builder], F.towers && ['Towers', F.towers], F.floors && ['Floors', F.floors], F.acres && ['Land', F.acres + ' acres'], F.total_units && ['Homes', num(F.total_units)], F.approval && ['Approved by', F.approval], ['RERA', F.rera || 'On request']].filter(Boolean).map(r => [r[0], String(r[1])]);
const len = name.length, fs1 = len < 9 ? 'clamp(104px,15vw,220px)' : len < 14 ? 'clamp(68px,10.5vw,156px)' : len < 21 ? 'clamp(56px,8.2vw,118px)' : 'clamp(46px,6.4vw,92px)';
const mapQ = F.address && (!loc || F.address.toLowerCase().includes(loc.toLowerCase())) ? F.address : [name, loc, F.city || 'Hyderabad'].filter(Boolean).join(', ');
const priceUnits = units.filter(u => u.sft);
const poster = WU && (fs.existsSync(WU.walkDir + 'poster.jpg') ? { url: url(WU.walkDir + 'poster.jpg') } : { url: WU.pic, contain: true });

/* ---- the page data (same shape as the CINQ and listing pages in lib/projects.js) ---- */
const page = {
  slug, name, type, loc,
  title: `${name}${loc ? ', ' + loc : ''}: ${cfg}, floor plans and price — GoRealty`, description: about,
  hero: {
    img: G[0].src, alt: name, rep: G[0].stock, crumb: name, h1: name, h1Size: fs1, by: [F.builder && 'by ' + F.builder, (loc ? loc + ', ' : '') + (F.city || 'Hyderabad')].filter(Boolean).join(' · '),
    pt: { href: '#gallery', img: (G[1] || G[0]).src, icon: 'img', label: 'See photos' },
    facts: [['Homes', cfg], ['Size', sizeS], ['Possession', poss], ['Price', rate ? `From ₹${num(Math.round(lo * rate / 1e5) / 100)} Cr` : 'On request']],
    acts: [{ href: '/#enquire', label: 'Book a visit' }, { href: '#plans', label: 'Floor plans', icon: 'plan', o: true }],
  },
  overview: {
    img: (G[2] || G[1] || G[0]).src, rep: !!stockOnly, name, about, rows, plans: null,
    bkc: { img: G[0].src, fs: len < 9 ? 44 : len < 16 ? 32 : 25, builder: F.builder || '' },
    brochure: brochure ? { href: brochure, download: `${slug}-brochure.pdf` } : { href: wa('Hello GoRealty, please send me the brochure for ' + name + '.') },
  },
  plans: units.length ? {
    count: units.length,
    units: units.map((u, i) => ({ label: u.label, sub: [u.bhk, u.sft && num(u.sft) + ' sft', u.facing].filter(Boolean).join(' · '),
      views: [u.pic && { k: 'd3', label: '3D plan', img: u.pic, alt: `3D plan: ${u.label}`, lazy: true }, u.svg && { k: 'd2', label: '2D plan', svg: u.svg }, u.plan && { k: 'br', label: 'Brochure plan', img: u.plan, alt: `Floor plan: ${u.label}${u.sft ? ', ' + num(u.sft) + ' sft' : ''}`, lazy: !!i }].filter(Boolean) })),
    note: `Plans and sizes as in the developer’s brochure${units.some(u => u.svg) ? '. The 2D and 3D plans are redrawn from it, with furniture as a design idea' : ''}; confirm the final plan and area with our team before booking.`,
  } : null,
  walk: WU ? {
    cfg: Object.assign({ three: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', scene: '/assets/js/home3d.js', light: 5, exposure: 1.22, style: 'base', lightmap: url(WU.walkDir + 'lightmap'), env: false, mirrors: {} }, WU.walkCfg),
    scripts: ['/assets/js/plan-runtime.js', WU.model], aria: '3D walkthrough', poster,
    note: `${WU.label}${WU.sft ? ', ' + num(WU.sft) + ' sft' : ''}, built to scale from the developer’s plan. Furniture and finishes are a design idea; the real finishes will differ.`,
  } : null,
  price: priceUnits.length ? { units: priceUnits.map(u => ({ sft: u.sft, home: u.label + (u.bhk ? ' · ' + u.bhk : ''), bhk: u.bhk })), rate: rate || 10000, min: 3000, gst: true, label: rate ? 'Indicative rate, confirm with us' : 'Sample rate, for layout only' } : null,
  gallery: G.map((g, k) => ({ src: g.src, cap: g.cap, alt: `${name}, photo ${k + 1}`, lazy: k > 2 })),
  amenities: (F.amenities || []).length ? { kind: 'list', items: F.amenities } : null,
  master: masterSrc ? { kind: 'one', img: masterSrc, w: master.w, h: master.h, alt: `${name} master plan` } : null,
  location: { h: loc ? ['In ', `${loc}.`] : ['Where it ', 'is.'], addr: F.address || [loc, F.city || 'Hyderabad'].filter(Boolean).join(', '), title: `Map showing ${name}`, q: mapQ, z: 16 },
  mbar: wa('Hello GoRealty, I would like details of ' + name + '.'),
};
fs.mkdirSync('content/projects', { recursive: true });
fs.writeFileSync(`content/projects/${slug}.json`, JSON.stringify(page, null, 1));

P.status = 'built'; P.page = '/' + slug; P.built = new Date().toISOString().slice(0, 16).replace('T', ' ');
fs.writeFileSync(`${dir}/project.json`, JSON.stringify(P, null, 1));
const idxF = 'brochures/index.json', idx = fs.existsSync(idxF) ? JSON.parse(fs.readFileSync(idxF, 'utf8')) : {}; idx[slug] = { ...(idx[slug] || {}), name, status: 'built', page: '/' + slug }; fs.writeFileSync(idxF, JSON.stringify(idx, null, 1));
const listed = Object.entries(D.pages || {}).find(([, p]) => p === slug);
console.log(`built content/projects/${slug}.json: ${G.length} photos, ${units.length} plans${units.filter(u => u.svg).length ? `, ${units.filter(u => u.svg).length} traced (2D${units.some(u => u.pic) ? ', 3D' : ''})` : ''}${WU ? ', walkthrough' : ''}${masterSrc ? ', master plan' : ''}${brochure ? ', brochure' : ''}, ${used.size} pictures copied to ${outA}/`);
console.log(listed ? `This replaces the listing page for "${listed[0]}" at /${slug}.` : `Not in the listings yet: open http://localhost:3000/${slug} directly. (Adding it to the Apartments list comes with the Atlas step.)`);
