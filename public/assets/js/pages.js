/* GoRealty — shared behaviour for the inner pages: header, Projects menu, mobile menu, films, and the listing search. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- smooth scrolling (same feel as the home page) ---- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .075, smoothWheel: true, wheelMultiplier: .95, touchMultiplier: 1.6 });
    document.documentElement.classList.add('lenis', 'lenis-smooth');
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  /* ---- header: dark glass over dark areas, light glass over paper ---- */
  const hdr = $('#hdr');
  if (hdr) {
    const dark = $$('[data-dark]'); let q = false;
    const top = document.querySelector('.lhero');
    const upd = () => { q = false; hdr.classList.toggle('scr', top ? top.getBoundingClientRect().bottom < 90 : scrollY > 40); const y = hdr.offsetHeight - 22; hdr.classList.toggle('lt', !dark.some(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; })); };
    const req = () => { if (!q) { q = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('load', upd); upd();
  }

  /* ---- Projects menu: opens on hover and on click, closes on Escape or a click elsewhere ---- */
  $$('.dd').forEach(dd => {
    const btn = $('.dd-btn', dd); let t = 0;
    const open = v => { clearTimeout(t); dd.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); };
    btn.addEventListener('click', e => { e.preventDefault(); open(!dd.classList.contains('open')); });
    if (matchMedia('(hover: hover)').matches) {
      dd.addEventListener('mouseenter', () => open(true));
      dd.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 180); });
    }
    dd.addEventListener('focusout', () => setTimeout(() => { if (!dd.contains(document.activeElement)) open(false); }, 0));
    addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('open')) { open(false); btn.focus(); } });
    addEventListener('click', e => { if (!dd.contains(e.target)) open(false); });
  });

  /* ---- mobile menu ---- */
  const sheet = $('#sheet');
  if (sheet) {
    const open = v => { sheet.classList.toggle('open', v); sheet.setAttribute('aria-hidden', !v); document.body.style.overflow = v ? 'hidden' : ''; if (lenis) v ? lenis.stop() : lenis.start(); };
    $('#openMenu').onclick = () => open(true); $('#closeMenu').onclick = () => open(false);
    $$('a', sheet).forEach(a => a.addEventListener('click', () => open(false)));
    const pj = $('.mn-pj', sheet); if (pj) pj.onclick = () => pj.setAttribute('aria-expanded', pj.getAttribute('aria-expanded') !== 'true');
    addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
  }

  /* ---- films: ultra-HD on screens that can show it, HD otherwise; play only while on screen ---- */
  const big = screen.width * (devicePixelRatio || 1) > 1920 && !(navigator.connection && navigator.connection.saveData);
  $$('video[data-film]').forEach(v => {
    if (reduce) return;
    v.src = `assets/video/${v.dataset.film}-${big ? 'uhd' : 'hd'}.mp4`;
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .1 }).observe(v);
  });

  /* ---- listing page ---- */
  const grid = $('#lGrid'), D = window.GR_LISTINGS;
  if (!grid || !D) return;
  const type = grid.dataset.type, rows = D[type] || [], pool = D.stock[type], one = type === 'villas' ? 'villa community' : 'apartment project', many = type === 'villas' ? 'villa communities' : 'apartment projects';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* every BHK a configuration covers, so that "3 bhk" finds "2 to 4 BHK" and "2, 2.5 & 3 BHK" */
  const bhks = cfg => { const out = new Set(); const m = cfg.match(/([\d.,\s&–-]|to)+(?=\s*BHK)/gi) || [];
    m.forEach(part => { const nums = (part.match(/\d+(?:\.\d)?/g) || []).map(Number); if (!nums.length) return;
      if (/to|–|-/.test(part) && nums.length === 2) { for (let n = Math.ceil(nums[0]); n <= nums[1]; n++) out.add(n); out.add(nums[0]); out.add(nums[1]); }
      else nums.forEach(n => out.add(n)); });
    return [...out]; };
  let stockI = 0;
  const items = rows.map((row, k) => { let [n, cfg, size, poss, rera, img, by, reg] = row;
    const own = !!img, src = own ? img : `assets/img/stock/${pool[stockI++ % pool.length]}.jpg`;
    by = by || ''; reg = reg || ''; return { row, k, n, cfg, size, poss, rera, src, own, by, reg, bhk: bhks(cfg), hay: `${n} ${by} ${cfg} ${size} ${size.replace(/,/g, '')} ${poss} ${rera ? 'rera approved' : ''} hyderabad`.toLowerCase() };
  });
  const isDate = p => /\d{4}/.test(p);
  const wa = n => 'https://wa.me/919989860099?text=' + encodeURIComponent(`Hello GoRealty, I would like details of ${n}.`);
  /* project card: design C2, photo carousel with a glass panel (assets/js/gcard.js) */
  const card = (o, i) => GR_CARD.html(GR_CARD.item(o.row, type, o.k), { pre: true, eager: i < 4 });

  const input = $('#lQ'), form = $('#lSearch'), count = $('#lCount'), more = $('#lMore'), STEP = 12;
  let shown = STEP, list = items;

  /* Location and Type menus. Localities come from the projects themselves; Type moves between the two pages. */
  const CITY = { Bangalore: 'On request', Dubai: 'On request', Pune: 'Coming soon', Chennai: 'Coming soon' };
  const places = {}; rows.forEach(r => { const l = (r[6] || '').split(' · ')[1]; if (l) places[l] = 0; });
  items.forEach(o => { o.place = Object.keys(places).find(l => o.by === l || o.by.endsWith('· ' + l)) || ''; if (o.place) places[o.place]++; });
  let loc = '';   /* '' = all of Hyderabad, otherwise a locality or another city */
  const locSel = $('#lLoc'), typeSel = $('#lType');
  const opt = (v, label, side) => `<button type="button" role="option" data-v="${v}" aria-checked="${v === ''}">${label}<span>${side}</span></button>`;
  $('.hmenu', locSel).innerHTML = '<div class="grp">Hyderabad</div>' + opt('', 'All Hyderabad', items.length)
    + Object.keys(places).sort((a, b) => places[b] - places[a] || a.localeCompare(b)).map(l => opt(l, l, places[l])).join('')
    + '<div class="grp">Other cities in India</div>' + ['Bangalore', 'Pune', 'Chennai'].map(c => opt(c, c, CITY[c])).join('')
    + '<div class="grp">United Arab Emirates</div>' + opt('Dubai', 'Dubai', CITY.Dubai);
  const showLoc = () => { $$('[role=option]', locSel).forEach(x => x.setAttribute('aria-checked', x.dataset.v === loc)); $('[data-v]', locSel).textContent = loc || 'Hyderabad'; };
  const sels = [locSel, typeSel];
  const shut = except => sels.forEach(m => { if (m !== except) { m.classList.remove('open'); m.firstElementChild.setAttribute('aria-expanded', 'false'); } });
  sels.forEach(m => {
    GR_MENU(m);
    const b = m.firstElementChild, opts = $$('[role=option]', m);
    b.addEventListener('click', () => { const o = !m.classList.contains('open'); shut(m); m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); if (o) (opts.find(x => x.getAttribute('aria-checked') === 'true') || opts[0]).focus({ preventScroll: true }); });
    opts.forEach((x, i) => {
      x.addEventListener('click', () => {
        shut(); b.focus({ preventScroll: true });
        if (m === locSel) { loc = x.dataset.v; showLoc(); apply(); return; }
        if (x.dataset.v === type) return;
        const u = new URLSearchParams(); if (input.value.trim()) u.set('q', input.value.trim()); if (loc) u.set('loc', loc);
        location.href = x.dataset.v + '.html' + (u.toString() ? '?' + u : '');
      });
      x.addEventListener('keydown', e => { const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); opts[(i + d + opts.length) % opts.length].focus(); } });
    });
  });
  addEventListener('click', e => { if (!sels.some(m => m.contains(e.target))) shut(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const m = sels.find(m => m.classList.contains('open')); if (m) { shut(); m.firstElementChild.focus({ preventScroll: true }); } } });
  form.addEventListener('focusout', () => setTimeout(() => { const f = document.activeElement; if (f && f !== document.body && !sels.some(m => m.contains(f))) shut(); }, 0));

  const match = q => {
    q = q.toLowerCase().trim(); if (!q) return items;
    const want = []; q = q.replace(/(\d+(?:\.\d)?)\s*bhk/g, (m, n) => { want.push(+n); return ' '; });
    const toks = q.split(/\s+/).filter(Boolean);
    return items.filter(o => want.every(n => o.bhk.includes(n)) && toks.every(t => o.hay.includes(t)));
  };
  const io = reduce ? null : new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  const render = () => {
    const q = input.value.trim(), on = !!(q || loc), part = on ? list : list.slice(0, shown), city = CITY[loc];
    const what = [q && `“${esc(q)}”`, loc && !city && `in ${esc(loc)}`].filter(Boolean).join(' ');
    const ask = 'https://wa.me/919989860099?text=' + encodeURIComponent(`Hello GoRealty, I am looking for ${q || many}${loc ? ' in ' + loc : ''}.`);
    const head = city ? `Projects in ${loc} are ${city === 'On request' ? 'shared on request' : 'coming soon'}.` : `Nothing matches ${what}.`;
    grid.innerHTML = part.length ? part.map(card).join('') : `<div class="lempty"><b>${head}</b><p>Tell us what you are looking for and we will send a shortlist that fits.</p><a class="pill pill-paper" href="${ask}" target="_blank" rel="noopener">Ask GoRealty</a></div>`;
    GR_CARD.mount(grid); $$('.gc', grid).forEach((c, i) => { if (io) { c.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(c); } else c.classList.remove('pre'); });
    count.innerHTML = city ? `${loc} · ${city}` : on ? `<b>${list.length}</b> of ${items.length} ${many} ${q ? 'match ' : ''}${what}` : `Showing <b>${part.length}</b> of ${items.length} ${items.length === 1 ? one : many} · Hyderabad`;
    more.hidden = on || shown >= list.length;
    form.classList.toggle('has', !!q);
  };
  const apply = () => { list = CITY[loc] ? [] : match(input.value).filter(o => !loc || o.place === loc); render(); };
  let deb = 0;
  input.addEventListener('input', () => { clearTimeout(deb); deb = setTimeout(apply, 90); });
  form.addEventListener('submit', e => { e.preventDefault(); clearTimeout(deb); shut(); apply(); const y = grid.getBoundingClientRect().top + scrollY - 150; if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: 'smooth' }); });
  $('.clr', form).addEventListener('click', () => { input.value = ''; apply(); input.focus(); });
  more.addEventListener('click', () => { shown += STEP; render(); });
  /* a search passed in the address, e.g. apartments.html?q=3 bhk or ?loc=Kokapet */
  const P = new URLSearchParams(location.search), l0 = P.get('loc') || '';
  if (P.get('q')) input.value = P.get('q');
  if (l0 in places || l0 in CITY) loc = l0;
  showLoc(); apply();
})();
