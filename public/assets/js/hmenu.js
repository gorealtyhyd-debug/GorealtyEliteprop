/* Search menus (Location, Type): the wheel or a finger over an open menu scrolls the menu, never the page,
   and a menu is never taller than the space it has. */
window.GR_MENU = sel => {
  const menu = sel.querySelector('.hmenu'), btn = sel.firstElementChild;
  menu.setAttribute('data-lenis-prevent', '');
  const stuck = dy => { const max = menu.scrollHeight - menu.clientHeight; return max <= 1 || (dy < 0 && menu.scrollTop <= 0) || (dy > 0 && menu.scrollTop >= max - 1); };
  menu.addEventListener('wheel', e => { e.stopPropagation(); if (stuck(e.deltaY)) e.preventDefault(); }, { passive: false });
  let y0 = 0;
  menu.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; e.stopPropagation(); }, { passive: true });
  menu.addEventListener('touchmove', e => { const y = e.touches[0].clientY, dy = y0 - y; y0 = y; e.stopPropagation(); if (e.cancelable && stuck(dy)) e.preventDefault(); }, { passive: false });
  const fit = () => {
    if (!sel.classList.contains('open')) return;
    let bottom = innerHeight;
    for (let p = sel.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowY === 'hidden') bottom = Math.min(bottom, p.getBoundingClientRect().bottom);
    const r = btn.getBoundingClientRect(), below = bottom - r.bottom - 22, above = r.top - 96;
    const up = below < 120 && above > below;
    sel.classList.toggle('up', up);
    menu.style.maxHeight = Math.max(130, Math.min(380, up ? above : below)) + 'px';
  };
  new MutationObserver(fit).observe(sel, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', fit); fit();
};
