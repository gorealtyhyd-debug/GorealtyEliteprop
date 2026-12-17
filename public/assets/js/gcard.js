/* GoRealty project card (design C2) — builds the card and runs its photo carousel.
   GR_CARD.item(row, type, n) turns a row of listings-data.js into a card object;
   GR_CARD.html(card) returns the markup; GR_CARD.mount(root) wires every carousel inside root. */
(() => {
  const D = window.GR_LISTINGS || { stock: {} };
  /* the developers' own photos, three per project (labels and name boards cropped out) */
  const OWN = {
    'Prestige Clairemont': ['assets/img/pc-1c.jpg', 'assets/img/pc-2c.jpg', 'assets/img/pc-3c.jpg'],
    'CINQ by Raghava': ['assets/img/cq-2.jpg', 'assets/img/cq-3.jpg', 'assets/img/about-cinq.jpg'],
    'The Art': ['assets/img/art-1.jpg', 'assets/img/art-2.jpg', 'assets/img/art-3c.jpg']
  };
  const INTERIORS = ['6980724', '7534561', '13722826', '33529500'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = n => 'https://wa.me/919989860099?text=' + encodeURIComponent(`Hello GoRealty, I would like details of ${n}.`);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* stand-in photos: an exterior from the type's pool, an interior, and another exterior */
  const stand = (type, n) => {
    const pool = (D.stock && D.stock[type]) || [];
    const a = pool[n % pool.length], b = INTERIORS[n % INTERIORS.length], c = pool[(n + 3) % pool.length];
    return [a, b, c].map(id => `assets/img/stock/${id}.jpg`);
  };
  const item = (row, type, n) => {
    const [name, cfg, size, poss, rera, img, by, reg] = row;
    const own = OWN[name];
    return { n: name, cfg: cfg || '', size: size || '', poss: poss || '', rera, by: by || '', reg: reg || '', page: (D.pages || {})[name] || '', own: !!own, im: own || (img ? [img] : stand(type, n)) };
  };
  const html = (c, opt = {}) => {
    const dated = /\d{4}/.test(c.poss);
    const chips = [c.size ? `${esc(c.size)} sq ft` : '', c.poss ? (dated ? `Completion ${esc(c.poss)}` : esc(c.poss)) : ''].filter(Boolean);
    return `<article class="gc${opt.pre ? ' pre' : ''}${c.page ? ' go' : ''}"${c.page ? ` data-href="${esc(c.page)}"` : ''}>
      <div class="gc-ph"><div class="gc-car" data-gc><div class="gc-track">${c.im.map((s, j) => `<div class="gc-sl"><img src="${s}" alt="${j ? '' : esc(c.n)}" loading="${opt.eager && !j ? 'eager' : 'lazy'}" decoding="async"></div>`).join('')}</div></div>
      ${c.own ? '' : '<span class="gc-rep">Representative image</span>'}
      ${c.im.length > 1 ? `<div class="gc-dots">${c.im.map((_, j) => `<button type="button" data-dot="${j}" class="${j ? '' : 'on'}" aria-label="Photo ${j + 1} of ${c.im.length}"></button>`).join('')}</div>
      <button type="button" class="gc-arr pv" data-prev aria-label="Previous photo">‹</button><button type="button" class="gc-arr nx" data-next aria-label="Next photo">›</button>` : ''}</div>
      <div class="gc-info"><div class="gc-bg" aria-hidden="true"></div>
        <h3 class="gc-nm" title="${esc(c.n)}">${c.page ? `<a href="${esc(c.page)}">${esc(c.n)}</a>` : esc(c.n)}</h3>${c.by ? `<p class="gc-by" title="${esc(c.by)}">${esc(c.by)}</p>` : ''}
        <p class="gc-cf">${c.cfg ? esc(c.cfg) : 'Configuration on request'}</p>
        ${chips.length ? `<div class="gc-chips">${chips.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
        <div class="gc-ft"><span class="gc-rg">${c.reg ? 'RERA ' + esc(c.reg) : (c.rera ? 'RERA registered' : 'RERA on request')}</span>${c.page ? `<a class="gc-enq" href="${esc(c.page)}" aria-label="Explore ${esc(c.n)}">Explore<i>→</i></a>` : `<a class="gc-enq" href="${wa(c.n)}" target="_blank" rel="noopener" aria-label="Explore ${esc(c.n)}: ask on WhatsApp">Explore<i>→</i></a>`}</div>
      </div></article>`;
  };
  const mount = root => {
    root.querySelectorAll('.gc').forEach(card => {
      if (card.dataset.ready) return; card.dataset.ready = 1;
      const car = card.querySelector('[data-gc]'), n = car.querySelectorAll('.gc-sl').length, dots = [...card.querySelectorAll('[data-dot]')];
      /* the whole card opens the project page; a swipe on the photos does not */
      let swiped = 0;
      if (card.dataset.href) card.addEventListener('click', e => { if (e.target.closest('a,button') || Date.now() - swiped < 400) return; if (e.ctrlKey || e.metaKey) window.open(card.dataset.href, '_blank', 'noopener'); else location.href = card.dataset.href; });
      if (n < 2) return;
      let i = 0;
      const set = k => { i = (k % n + n) % n; car.style.setProperty('--i', i); dots.forEach((d, j) => d.classList.toggle('on', j === i)); };
      const stop = e => { e.preventDefault(); e.stopPropagation(); };
      card.querySelector('[data-prev]').addEventListener('click', e => { stop(e); set(i - 1); });
      card.querySelector('[data-next]').addEventListener('click', e => { stop(e); set(i + 1); });
      dots.forEach(d => d.addEventListener('click', e => { stop(e); set(+d.dataset.dot); }));
      let x0 = null;
      car.addEventListener('pointerdown', e => { x0 = e.clientX; });
      car.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 10) swiped = Date.now(); if (Math.abs(dx) > 36) set(i + (dx < 0 ? 1 : -1)); });
      car.addEventListener('pointercancel', () => { x0 = null; });
      car.tabIndex = 0; car.setAttribute('role', 'region'); car.setAttribute('aria-roledescription', 'carousel');
      car.setAttribute('aria-label', 'Photos of ' + (card.querySelector('.gc-nm') || {}).textContent);
      car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') set(i + 1); if (e.key === 'ArrowLeft') set(i - 1); if (e.key === 'Enter' && card.dataset.href && e.target === car) location.href = card.dataset.href; });
      if (reduce) car.querySelector('.gc-track').style.transition = 'none';
    });
  };
  window.GR_CARD = { item, html, mount };
})();
