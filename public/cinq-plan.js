/* CINQ by Raghava, 4 BHK east facing, 3,584 sft (home B, Towers 3 and 5). Redrawn to scale from the developer's unit plan.
   Feet. x runs left to right, z runs top to bottom, 0,0 is the outer top left corner. One model drives the 2D plan, the 3D plan and the walkthrough. */
window.PLAN = (() => {
  const W = 49, H = 54.75;
  /* name, x1, z1, x2, z2, floor, clear size as printed on the plan */
  const rooms = [
    ['Balcony', 3.43, .2, 20.22, 7.04, 'deck', '17\'3" x 5\'11"'], ['Balcony', 20.22, .2, 33.88, 8.5, 'deck', '12\'8" x 7\'5"'], ['Balcony', 33.88, .2, 48.8, 4.75, 'deck', '15\'0" x 3\'7"'], ['', .5, .2, 3.43, 7.04, 'plain'],
    ['Bathroom 2', .5, 7.04, 7.05, 15.8, 'tile', '5\'9" x 7\'11"'], ['Dressing 2', .5, 15.8, 7.05, 20.03, 'wood', '5\'9" x 3\'7"'], ['Bedroom 2', 7.05, 7.04, 20.22, 20.03, 'wood', '12\'4" x 12\'2"'], ['', 15.92, 20.03, 20.22, 24.35, 'wood'],
    ['Bathroom 1', .5, 20.03, 10.03, 26.45, 'tile', '8\'9" x 5\'7"'], ['Dressing 1', 10.03, 20.03, 15.92, 26.45, 'wood', '5\'3" x 5\'11"'], ['Bedroom 1', .5, 26.45, 15.92, 39.2, 'wood', '14\'8" x 12\'0"'],
    ['Living room', 20.22, 8.5, 33.88, 24.35, 'marble', '12\'8" x 15\'1"'], ['', 33.88, 17.68, 38.83, 24.35, 'marble'], ['Bedroom 3', 33.88, 4.75, 48.5, 17.68, 'wood', '13\'8" x 12\'1"'], ['Bathroom 3', 38.83, 17.68, 48.5, 24.35, 'tile', '8\'10" x 5\'8"'],
    ['Dining', 15.92, 24.35, 33.88, 37.95, 'marble', '17\'6" x 13\'0"'], ['Drawing room', 33.88, 24.35, 48.5, 37.95, 'marble', '13\'9" x 13\'0"'],
    ['', 15.92, 37.95, 19.85, 39.2, 'wood'], ['Master bedroom', .5, 39.2, 19.85, 54.2, 'wood', '18\'7" x 14\'2"'], ['Master dressing', 19.85, 37.95, 27.13, 44.93, 'wood', '6\'8" x 6\'0"'], ['Master bathroom', 19.85, 44.93, 27.13, 54.2, 'tile', '6\'8" x 8\'5"'],
    ['Kitchen', 27.13, 37.95, 41.73, 48.65, 'stone', '13\'11" x 10\'0"'], ['Store', 27.13, 48.65, 32.05, 54.2, 'tile', '4\'3" x 4\'9"'], ['Utility', 32.05, 48.65, 41.73, 54.2, 'tile', '9\'0" x 4\'9"'], ['Staff bathroom', 41.73, 37.95, 48.5, 43.05, 'tile', '6\'0" x 4\'1"'], ['Staff room', 41.73, 43.05, 48.5, 54.2, 'wood', '6\'0" x 10\'4"']];
  /* clear inside of the main rooms, for ceilings and mouldings */
  const inner = { 'Living room': [20.72, 9, 33.4, 24.1], Dining: [16.26, 24.6, 33.7, 37.6], 'Drawing room': [34.36, 24.67, 48, 37.6], 'Bedroom 1': [1, 26.95, 15.58, 38.85], 'Bedroom 2': [7.38, 7.54, 19.72, 19.72], 'Bedroom 3': [34.36, 5.26, 48, 17.35], 'Master bedroom': [1, 39.53, 19.5, 53.68] };
  /* walls as footprints that meet but never overlap: x1, z1, x2, z2 */
  const walls = [
    [0, 0, 1, 21.96], [0, 24.36, 1, 29.5], [0, 36.36, 1, 41.65], [0, 51.5, 1, 54.67], [1, 0, 8.35, .65],
    [1, 53.68, 23.6, 54.67], [25.9, 53.68, 32.4, 54.67], [41.4, 53.68, 42.6, 54.67], [47.5, 53.68, 48, 54.67],
    [48, 4.24, 49, 20.4], [48, 22.9, 49, 25.64], [48, 29.03, 49, 54.67],
    [1, 6.54, 3.46, 7.54], [5.86, 6.54, 8.94, 7.54], [17.76, 6.54, 19.72, 7.54], [19.72, 6.54, 20.72, 24.6], [20.72, 8, 21.6, 9], [32.4, 8, 33.4, 9], [33.4, 4.24, 34.36, 18], [34.36, 4.24, 36.36, 5.26], [45.2, 4.24, 48, 5.26],
    [6.73, 7.54, 7.38, 16.1], [1, 15.48, 4.14, 16.1], [6.73, 19.35, 7.38, 19.72], [1, 19.72, 16.26, 20.34], [9.72, 20.34, 10.34, 23], [9.72, 25.55, 10.34, 25.95], [1, 25.95, 10.34, 26.95], [13.6, 26.26, 15.58, 26.95], [15.58, 20.34, 16.26, 26.95], [15.58, 30.12, 16.26, 39.53], [1, 38.85, 15.58, 39.53],
    [19.5, 37.6, 20.19, 40.6], [19.5, 44.6, 20.19, 53.68], [20.19, 37.6, 26.79, 38.6], [26.79, 37.6, 29.1, 38.3], [20.19, 44.6, 20.7, 45.27], [23.05, 44.6, 26.79, 45.27], [26.79, 38.3, 27.48, 53.68], [33.7, 37.6, 48, 38.5],
    [27.48, 48.3, 29.1, 49], [31.7, 48.3, 34.4, 49], [39.9, 48.3, 41.4, 49], [31.7, 49, 32.4, 53.68], [41.4, 38.5, 42.06, 50.8], [41.4, 53.4, 42.06, 53.68], [44.7, 42.74, 48, 43.36],
    [34.36, 17.35, 34.86, 18], [37.95, 17.35, 48, 18], [38.5, 18, 39.16, 18.4], [38.5, 21, 39.16, 23.6], [38.5, 23.6, 48, 24.67]];
  /* openings in walls: x1, z1, x2, z2, head height, leaf [hinge x, hinge z, length, open direction] */
  const doors = [
    [4.14, 15.48, 6.73, 16.1, 7.5, [6.6, 15.48, 2.4, 'n']], [6.73, 16.1, 7.38, 19.35, 8], [9.72, 23, 10.34, 25.55, 7.5, [9.72, 25.45, 2.4, 'w']], [10.34, 26.26, 13.6, 26.95, 8], [15.58, 26.95, 16.26, 30.12, 8, [15.58, 27.05, 3, 'w']],
    [16.26, 24, 19.72, 24.6, 8, [19.6, 24, 3.2, 'n']], [16.26, 37.6, 19.5, 38.2, 8, [19.38, 38.2, 3, 's']], [19.5, 40.6, 20.19, 44.6, 8], [20.7, 44.6, 23.05, 45.27, 7.5, [20.8, 45.27, 2.2, 's']], [29.1, 37.6, 33.7, 38.3, 8.6],
    [29.1, 48.3, 31.7, 49, 7.5, [31.6, 49, 2.4, 's']], [34.4, 48.3, 36.9, 49, 7.5, [34.5, 49, 2.3, 's']], [41.4, 50.8, 42.06, 53.4, 7.5, [42.06, 53.3, 2.4, 'e']], [42.06, 42.74, 44.7, 43.36, 7.5, [42.16, 42.74, 2.4, 'n']], [34.86, 17.35, 37.95, 18, 8, [34.96, 17.35, 2.9, 'n']], [38.5, 18.4, 39.16, 21, 7.5, [39.16, 18.5, 2.4, 'e']]];
  const main = [48, 25.64, 49, 29.03];
  /* windows: x1, z1, x2, z2, sill, inward, kind */
  const wins = [
    [0, 21.96, 1, 24.36, 4, 'e'], [0, 29.5, 1, 36.36, 1.6, 'e', 'bay'], [0, 41.65, 1, 51.5, 1.6, 'e', 'bay'], [23.6, 53.68, 25.9, 54.67, 4, 'n'], [42.6, 53.68, 47.5, 54.67, 2.6, 'n'], [48, 20.4, 49, 22.9, 4, 'w'],
    [3.46, 6.54, 5.86, 7.54, 4, 's'], [8.94, 6.54, 17.76, 7.54, 0, 's', 'slide'], [21.6, 8, 32.4, 9, 0, 's', 'open'], [36.36, 4.24, 45.2, 5.26, 0, 's', 'slide'], [36.9, 48.3, 39.9, 49, 3.4, 's', 'in'], [32.4, 53.68, 41.4, 54.67, 3.4, 'n', 'air']];
  const rails = [[8.35, .3, 48.7, .3], [48.7, .3, 48.7, 4.24]];
  /* soft zones drawn on the 2D plan: carved screens and the puja */
  const jali = [[20.72, 24.12, 27.9, 24.58], [33.7, 31.7, 34.24, 37.6]], puja = [33.7, 28.35, 36.04, 31.7];
  /* furniture for the 2D drawing: type, x, z, w, h, side of the head or back */
  const furn = [
    ['rug', 23.2, 10.6, 7.2, 9], ['sofa', 20.9, 9.4, 3.2, 8.4, 'w'], ['sofa', 24.1, 9.4, 3, 2.6, 'n'], ['ctable', 25.4, 13, 2.1, 4, 'n'], ['chair', 24, 18.3, 2.4, 2.2, 's'], ['ctable', 21.1, 18.4, 1.6, 1.6], ['unit', 32.4, 9.2, 1, 8.8],
    ['dtable', 20.6, 28.9, 7.5, 3], ['unit', 19.56, 36.67, 9.4, .93], ['rug', 37.6, 29.5, 9.2, 5.6], ['sofa', 39.1, 34.4, 8.6, 3.1, 's'], ['sofa', 44.9, 31, 2.9, 3.4, 'e'], ['ctable', 40.9, 31.8, 3.3, 1.7], ['ctable', 37.1, 35.4, 1.5, 1.5], ['unit', 39.2, 24.7, 8.7, .9],
    ['bed', 7.45, 9.5, 6.4, 5.6, 'w'], ['side', 7.45, 8.1, 1.2, 1.2], ['side', 7.45, 15.3, 1.2, 1.2], ['ward', 17.76, 7.6, 1.92, 8.5], ['bed', 34.45, 8, 6.4, 5.6, 'w'], ['side', 34.45, 6.6, 1.2, 1.2], ['side', 34.45, 13.8, 1.2, 1.2], ['ward', 46, 5.3, 1.96, 3.3], ['unit', 46.1, 8.6, 1.85, 4.2], ['ward', 46, 12.8, 1.96, 4.5],
    ['bed', 4.7, 32.5, 5.3, 6.3, 's'], ['side', 3.4, 37.5, 1.2, 1.2], ['side', 10.2, 37.5, 1.2, 1.2], ['ward', 13.6, 31.15, 1.95, 7.6], ['unit', 1.05, 27, 3.8, 1.8], ['chair', 2, 28.9, 1.8, 1.4, 'n'], ['unit', 4.9, 27, 5.4, .9],
    ['rug', 6.2, 43.5, 8.2, 6], ['bed', 7.2, 47.3, 6, 6.3, 's'], ['side', 5.9, 52.3, 1.2, 1.2], ['side', 13.3, 52.3, 1.2, 1.2], ['sofa', 7.8, 45.3, 5, 1.9, 's'], ['ctable', 8.7, 43.2, 2.3, 1.5], ['unit', 1.05, 39.6, 13.2, 1],
    ['ward', 20.25, 38.65, 6.5, 1.9], ['wc', 22, 47.2, 1.2, 1.9, 's'], ['basin', 25.4, 45.4, 1.35, 3.4], ['shower', 20.25, 49.7, 6.5, 3.9],
    ['ward', 1.05, 16.15, 1.95, 3.5], ['shower', 1.05, 7.6, 5.6, 2.5], ['wc', 5.3, 10.5, 1.2, 1.8, 'n'], ['basin', 1.05, 12, 1.4, 2.9], ['ward', 13.6, 20.4, 1.95, 5.8], ['unit', 10.4, 20.4, 3.1, 1.2], ['shower', 1.05, 20.4, 2.7, 5.5], ['wc', 4.9, 20.4, 1.2, 1.8, 'n'], ['basin', 6.9, 20.4, 2.7, 1.5],
    ['shower', 45, 18.05, 2.95, 5.5], ['wc', 43, 21.6, 1.2, 1.9, 's'], ['basin', 39.3, 22.1, 2.9, 1.45], ['counter', 27.5, 38.35, 1.6, 9.9], ['counter', 35.6, 38.55, 5.75, 2], ['counter', 39.4, 40.55, 1.95, 7.7], ['unit', 33.75, 38.55, 1.85, 2], ['hob', 39.6, 42, 1.6, 2.1], ['basin', 39.7, 45.8, 1.4, 1.9],
    ['unit', 27.5, 52.2, 4.2, 1.4], ['counter', 32.45, 49.05, 1.9, 4.6], ['unit', 39.3, 49.05, 2.05, 2], ['wc', 45.6, 40.3, 1.2, 1.9, 's'], ['ward', 44.75, 43.4, 3.2, 1.5], ['bed', 44.9, 47.6, 3, 6, 's'],
    ['chair', 7.6, 2.4, 2.2, 2.2, 'w'], ['ctable', 10.2, 2.9, 1.5, 1.5], ['chair', 12.1, 2.4, 2.2, 2.2, 'e'], ['chair', 25, 3, 2.2, 2.2, 'w'], ['ctable', 27.6, 3.4, 1.5, 1.5], ['chair', 29.5, 3, 2.2, 2.2, 'e']];

  /* 2D drawing. o: ink, fill, soft, label, dims, furn, floors, mirror */
  const svg = (o = {}) => {
    o = Object.assign({ ink: '#15233D', fill: '#FBF8F2', soft: '#A98B5D', label: true, dims: true, furn: true, floors: true, mirror: false }, o);
    const F = { wood: '#EBD9BD', tile: '#DDE2E4', marble: '#F7F3EC', stone: '#F1EDE4', deck: '#C9A783', plain: '#EDE9E1' }, X = x => o.mirror ? W - x : x, RX = (x, w) => o.mirror ? W - x - w : x, f2 = n => +n.toFixed(2);
    const rc = (x, y, w, h, r = 0, ex = '') => `<rect x="${f2(RX(x, w))}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${r}" ${ex}/>`, box = (a, ex) => rc(a[0], a[1], a[2] - a[0], a[3] - a[1], 0, ex); let s = '';
    if (o.floors) { rooms.forEach(r => s += rc(r[1], r[2], r[3] - r[1], r[4] - r[2], 0, `fill="${F[r[5]]}"`)); rooms.filter(r => r[5] === 'deck').forEach(r => { for (let y = r[2] + .5; y < r[4]; y += .62) s += `<path d="M${X(r[1])} ${f2(y)}H${X(r[3])}" stroke="#6d4a2c" stroke-opacity=".22" stroke-width=".07"/>`; }); rooms.filter(r => r[5] === 'wood').forEach(r => { for (let x = r[1] + .7; x < r[3]; x += .7) s += `<path d="M${f2(X(x))} ${r[2]}V${r[4]}" stroke="#7a5630" stroke-opacity=".13" stroke-width=".06"/>`; }); }
    if (o.furn) { s += `<g fill="${o.fill}" stroke="${o.ink}" stroke-width=".11" stroke-opacity=".72">`; furn.forEach(([t, x, y, w, h, d]) => {
      if (t === 'rug') { s += rc(x, y, w, h, .15, `fill="${o.soft}" fill-opacity=".2" stroke-opacity=".2"`); return; }
      s += rc(x, y, w, h, { chair: .6, sofa: .4, ctable: .15, dtable: .2, wc: .55 }[t] || .08, t === 'ctable' || t === 'dtable' || t === 'side' ? 'fill="#C79A6B"' : t === 'counter' ? 'fill="#8D8A86"' : t === 'shower' ? 'fill="#fff" fill-opacity=".35"' : '');
      const q = (a, b, c, e, ex = '') => s += rc(a, b, c, e, .2, ex);
      if (t === 'bed') { if (d === 'w') { q(x + .3, y + .35, 1.3, h / 2 - .55); q(x + .3, y + h / 2 + .2, 1.3, h / 2 - .55); q(x + 2.4, y, w - 2.4, h, `fill="${o.soft}" fill-opacity=".3"`); } else { q(x + .3, y + h - 1.6, w / 2 - .45, 1.3); if (w > 4) q(x + w / 2 + .15, y + h - 1.6, w / 2 - .45, 1.3); q(x, y, w, h - 2.4, `fill="${o.soft}" fill-opacity=".3"`); } }
      if (t === 'sofa') { const b = .7; d === 's' ? q(x, y + h - b, w, b) : d === 'n' ? q(x, y, w, b) : d === 'w' ? q(x, y, b, h) : q(x + w - b, y, b, h); }
      if (t === 'chair') { const b = .5; d === 's' ? q(x, y + h - b, w, b) : d === 'n' ? q(x, y + h - b, w, b) : d === 'w' ? q(x, y, b, h) : q(x + w - b, y, b, h); }
      if (t === 'dtable') { for (let i = 0; i < 3; i++) { q(x + .6 + i * 2.3, y - 1.35, 1.5, 1.2); q(x + .6 + i * 2.3, y + h + .15, 1.5, 1.2); } q(x - 1.35, y + .75, 1.2, 1.5); q(x + w + .15, y + .75, 1.2, 1.5); }
      if (t === 'ward') { const n = Math.floor(Math.max(w, h) / .5); for (let i = 1; i < n; i++) s += w > h ? `<path d="M${f2(X(x + i * .5))} ${y + .3}v${f2(h - .6)}" stroke-opacity=".35"/>` : `<path d="M${f2(X(x + .3))} ${f2(y + i * .5)}h${f2((w - .6) * (o.mirror ? -1 : 1))}" stroke-opacity=".35"/>`; }
      if (t === 'basin') s += `<ellipse cx="${f2(X(x + w / 2))}" cy="${f2(y + h / 2)}" rx="${f2(Math.min(w, h) * .34)}" ry="${f2(Math.min(w, h) * .34)}"/>`;
      if (t === 'shower') s += `<circle cx="${f2(X(x + w / 2))}" cy="${f2(y + h / 2)}" r=".3"/>`;
      if (t === 'hob') [[.4, .5], [1.2, .5], [.4, 1.6], [1.2, 1.6]].forEach(p => s += `<circle cx="${f2(X(x + p[0]))}" cy="${f2(y + p[1])}" r=".28"/>`); }); s += '</g>'; }
    s += box(puja, `fill="${o.fill}" stroke="${o.soft}" stroke-width=".12" stroke-dasharray=".4 .25"`); jali.forEach(j => s += box(j, `fill="${o.soft}" fill-opacity=".55"`));
    walls.forEach(w => s += box(w, `fill="${o.ink}" stroke="${o.ink}" stroke-width=".04"`));
    wins.forEach(w => { s += box(w, `fill="${o.fill}"`); const v = w[2] - w[0] < w[3] - w[1], m = v ? (w[0] + w[2]) / 2 : (w[1] + w[3]) / 2; [-.22, .22].forEach(k => s += `<path d="${v ? `M${f2(X(m + k))} ${w[1]}V${w[3]}` : `M${X(w[0])} ${f2(m + k)}H${X(w[2])}`}" stroke="${o.ink}" stroke-width=".12" fill="none"/>`); });
    [...doors, [...main, 8, [48, 25.75, 3.2, 'w']]].forEach(d => { const l = d[5]; if (!l) return; const [hx, hz, L, dir] = l, v = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[dir], ex = hx + v[0] * L, ez = hz + v[1] * L, vert = d[2] - d[0] < d[3] - d[1], cx = vert ? hx : (Math.abs(hx - d[0]) < Math.abs(hx - d[2]) ? hx + L : hx - L), cz = vert ? (Math.abs(hz - d[1]) < Math.abs(hz - d[3]) ? hz + L : hz - L) : hz, cross = (ex - hx) * (cz - hz) - (ez - hz) * (cx - hx), sw = (cross > 0) !== o.mirror ? 1 : 0; s += `<path d="M${f2(X(hx))} ${f2(hz)}L${f2(X(ex))} ${f2(ez)}A${L} ${L} 0 0 ${sw} ${f2(X(cx))} ${f2(cz)}" fill="none" stroke="${o.ink}" stroke-width=".12" stroke-opacity=".7"/>`; });
    rails.forEach(g => s += `<path d="M${X(g[0])} ${g[1]}L${X(g[2])} ${g[3]}" stroke="${o.ink}" stroke-width=".3"/>`);
    if (o.label) { const P = { 'Living room': [29.3, 13.6], Dining: [24.4, 34.6], 'Drawing room': [42.5, 27.6], 'Bedroom 1': [8, 30.2], 'Bedroom 2': [13, 18], 'Bedroom 3': [40.8, 15.4], 'Master bedroom': [8.4, 42], Kitchen: [34.2, 43.4], 'Master dressing': [23.5, 42.6], 'Master bathroom': [23.5, 52], 'Bathroom 1': [5.6, 24.4], 'Dressing 1': [12, 24], 'Bathroom 2': [4.2, 14], 'Dressing 2': [4.9, 18], 'Bathroom 3': [43.2, 20], Store: [29.6, 50.8], Utility: [37, 52.6], 'Staff room': [44.8, 46.2], 'Staff bathroom': [45, 39.6] }, done = {}; rooms.filter(r => r[0]).forEach(r => { const bal = r[0] === 'Balcony', k = r[0] + (bal ? r[1] : ''); if (done[k]) return; done[k] = 1; const p = bal ? (r[1] < 10 ? [16.6, 4] : r[1] < 30 ? [22.6, 6.3] : [41.2, 2.6]) : P[r[0]], big = ['Living room', 'Dining', 'Drawing room', 'Bedroom 1', 'Bedroom 2', 'Bedroom 3', 'Master bedroom', 'Kitchen'].includes(r[0]), fs = big ? 1.12 : .74, t = r[0].replace('Master dressing', 'Dressing').replace('Master bathroom', 'Bathroom'), wd = Math.max(t.length * fs * .52, o.dims && r[6] ? r[6].length * fs * .44 : 0) + .6, h = fs * (o.dims && r[6] ? 2.35 : 1.5), x = X(p[0]), y = p[1];
      s += `<rect x="${f2(x - wd / 2)}" y="${f2(y - h / 2)}" width="${f2(wd)}" height="${f2(h)}" rx=".35" fill="${o.fill}" fill-opacity=".9"/><text x="${f2(x)}" y="${f2(y + (o.dims && r[6] ? -.12 : fs * .34))}" text-anchor="middle" font-family="Jost,sans-serif" font-weight="500" font-size="${fs}" fill="${o.ink}">${t}</text>` + (o.dims && r[6] ? `<text x="${f2(x)}" y="${f2(y + fs * .92)}" text-anchor="middle" font-family="Jost,sans-serif" font-size="${f2(fs * .86)}" fill="${o.ink}" fill-opacity=".78">${r[6].replace(/"/g, '&quot;').replace(' x ', ' × ')}</text>` : ''); });
      s += `<text x="${f2(X(34.88))}" y="30.3" text-anchor="middle" font-family="Jost,sans-serif" font-size=".74" fill="${o.ink}">Puja</text>`; }
    return `<svg viewBox="-1 -1 ${W + 2} ${H + 2}" style="display:block;width:100%;height:100%">${s}</svg>`;
  };
  return { W, H, rooms, inner, walls, doors, main, wins, rails, jali, puja, furn, svg };
})();
