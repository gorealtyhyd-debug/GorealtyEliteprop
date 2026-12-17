/* Turns a traced floor plan into a plan model: walls, doors, windows, railings, furniture and walkthrough stops.
   A trace is what the tracer screen saves: room boxes in picture pixels (drawn on the inside faces of the walls, as the
   brochure shows them), door and window points, the main door, and each room's printed size for the scale.
     node brochure-kit/trace-to-plan.js <slug> <unit number>      writes public/assets/projects/<slug>/plan-<n>.js
   Units are feet. x runs left to right on the plan, z top to bottom. */
const IS_NODE = typeof module !== 'undefined' && typeof require !== 'undefined', fs = IS_NODE ? require('fs') : null, path = IS_NODE ? require('path') : null;   // also runs in the tracer screen
const C = 0.25;                                   // grid cell, feet
const KIND = {
  living: { floor: 'marble', big: 1 }, dining: { floor: 'marble', big: 1 }, living_dining: { floor: 'marble', big: 1 }, drawing: { floor: 'marble', big: 1 }, family: { floor: 'marble', big: 1 },
  kitchen: { floor: 'stone' }, bedroom: { floor: 'wood', big: 1 }, master: { floor: 'wood', big: 1 }, bath: { floor: 'tile' }, dressing: { floor: 'wood' }, utility: { floor: 'tile' },
  balcony: { floor: 'deck', air: 1 }, deck: { floor: 'deck', air: 1 }, ledge: { floor: 'plain', air: 1 }, foyer: { floor: 'marble' }, passage: { floor: 'marble' }, puja: { floor: 'marble' },
  study: { floor: 'wood' }, staff: { floor: 'wood' }, store: { floor: 'tile' } };
const LABEL = { living: 'Living room', dining: 'Dining', living_dining: 'Living and dining', drawing: 'Drawing room', family: 'Family lounge', kitchen: 'Kitchen', bedroom: 'Bedroom', master: 'Master bedroom', bath: 'Bathroom', dressing: 'Dressing', utility: 'Utility', balcony: 'Balcony', deck: 'Deck', ledge: 'Service ledge', foyer: 'Foyer', passage: 'Passage', puja: 'Puja', study: 'Study', staff: 'Staff room', store: 'Store' };

/* printed sizes such as 11'0" x 11'6", 11' 6" X 12' 0", 3.5m x 4m */
function parseDims(s) {
  if (!s) return null; s = String(s).replace(/[’′]/g, "'").replace(/[”″]/g, '"').toLowerCase();
  const m = s.split(/\s*[x×*]\s*/); if (m.length < 2) return null;
  const one = t => { let r = /(\d+(?:\.\d+)?)\s*m\b/.exec(t); if (r) return +r[1] * 3.2808; r = /(\d+(?:\.\d+)?)\s*'\s*(?:(\d+(?:\.\d+)?)\s*"?)?/.exec(t); if (r) return +r[1] + (r[2] ? +r[2] / 12 : 0); r = /(\d+(?:\.\d+)?)/.exec(t); return r ? +r[1] : null; };
  const a = one(m[0]), b = one(m[1]); return a && b ? [a, b] : null;
}

function scaleOf(tr) {
  if (tr.scale && tr.scale.sx) return tr.scale;
  const xs = [], zs = [];
  tr.rooms.forEach(r => { const d = parseDims(r.dims); if (!d) return; const w = Math.abs(r.r[2] - r.r[0]), h = Math.abs(r.r[3] - r.r[1]);
    const A = [w / d[0], h / d[1]], B = [w / d[1], h / d[0]], pick = Math.abs(Math.log(A[0] / A[1])) <= Math.abs(Math.log(B[0] / B[1])) ? A : B; xs.push(pick[0]); zs.push(pick[1]); });
  const med = a => { const s = [...a].sort((p, q) => p - q); return s[s.length >> 1]; };
  if (!xs.length) return { sx: 15, sz: 15, from: 'default' };
  return { sx: med(xs), sz: med(zs), from: xs.length + ' rooms' };
}

function build(tr, opt = {}) {
  const sc = scaleOf(tr), N = tr.rooms.length;
  if (!N) throw new Error('no rooms traced');
  /* rooms in feet */
  let R = tr.rooms.map((r, i) => { const [a, b, c, d] = r.r; return { i, name: r.name || '', kind: KIND[r.kind] ? r.kind : 'passage', dims: r.dims || '', x1: Math.min(a, c) / sc.sx, z1: Math.min(b, d) / sc.sz, x2: Math.max(a, c) / sc.sx, z2: Math.max(b, d) / sc.sz }; });
  /* rooms drawn a hair apart (or overlapping) meet; real walls are at least 0.3 ft */
  for (const a of R) for (const b of R) { if (a === b) continue;
    const oz = Math.min(a.z2, b.z2) - Math.max(a.z1, b.z1), ox = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1), gx = b.x1 - a.x2, gz = b.z1 - a.z2;
    if (oz > 1 && gx > -.6 && gx < .3) { const m = (a.x2 + b.x1) / 2; a.x2 = m; b.x1 = m; }
    if (ox > 1 && gz > -.6 && gz < .3) { const m = (a.z2 + b.z1) / 2; a.z2 = m; b.z1 = m; } }
  const minX = Math.min(...R.map(r => r.x1)), minZ = Math.min(...R.map(r => r.z1)), maxX = Math.max(...R.map(r => r.x2)), maxZ = Math.max(...R.map(r => r.z2)), M = 1.25;
  const ox = minX - M, oz = minZ - M; R.forEach(r => { r.x1 = +(r.x1 - ox).toFixed(2); r.x2 = +(r.x2 - ox).toFixed(2); r.z1 = +(r.z1 - oz).toFixed(2); r.z2 = +(r.z2 - oz).toFixed(2); });
  const W = +(maxX - minX + 2 * M).toFixed(2), H = +(maxZ - minZ + 2 * M).toFixed(2), GW = Math.ceil(W / C), GH = Math.ceil(H / C);
  const toFt = p => [p[0] / sc.sx - ox, p[1] / sc.sz - oz];
  /* unique names */
  const cnt = {}; R.forEach(r => { r.label = r.name || LABEL[r.kind]; cnt[r.label] = (cnt[r.label] || 0) + 1; }); const seen = {};
  R.forEach(r => { if (cnt[r.label] > 1 && !/\d\s*$/.test(r.label)) { seen[r.label] = (seen[r.label] || 0) + 1; r.label = `${r.label} ${seen[r.label]}`; } });
  /* grid: room owner, then walls */
  const own = new Int16Array(GW * GH).fill(-1), st = new Uint8Array(GW * GH);      // st: 0 empty, 1 wall, 2 door/opening, 3 window, 4 outside, 5 sliding glass door
  const area = r => (r.x2 - r.x1) * (r.z2 - r.z1), ord = [...R].sort((a, b) => area(b) - area(a));
  for (const r of ord) for (let z = Math.floor(r.z1 / C); z < Math.ceil(r.z2 / C); z++) for (let x = Math.floor(r.x1 / C); x < Math.ceil(r.x2 / C); x++) { const cx = (x + .5) * C, cz = (z + .5) * C; if (cx > r.x1 && cx < r.x2 && cz > r.z1 && cz < r.z2) own[z * GW + x] = r.i; }
  const id = (x, z) => z * GW + x, inG = (x, z) => x >= 0 && z >= 0 && x < GW && z < GH;
  /* outside: flood from the edge through empty cells */
  const out = new Uint8Array(GW * GH), q = []; for (let x = 0; x < GW; x++) q.push([x, 0], [x, GH - 1]); for (let z = 0; z < GH; z++) q.push([0, z], [GW - 1, z]);
  while (q.length) { const [x, z] = q.pop(); if (!inG(x, z) || out[id(x, z)] || own[id(x, z)] >= 0) continue; out[id(x, z)] = 1; q.push([x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]); }
  /* distance (in cells) from rooms that have outer walls */
  const dist = new Uint8Array(GW * GH).fill(255), dq = [];
  for (let k = 0; k < GW * GH; k++) if (own[k] >= 0 && !KIND[R[own[k]].kind].air) { dist[k] = 0; dq.push(k); }
  for (let h = 0; h < dq.length; h++) { const k = dq[h], x = k % GW, z = (k / GW) | 0; if (dist[k] >= 3) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const X = x + a, Z = z + b; if (!inG(X, Z)) continue; const j = id(X, Z); if (dist[j] > dist[k] + 1) { dist[j] = dist[k] + 1; dq.push(j); } } }
  for (let k = 0; k < GW * GH; k++) { if (own[k] >= 0) continue; if (!out[k]) st[k] = 1; else if (dist[k] <= 3) st[k] = 1; else st[k] = 4; }
  /* openings */
  const cellOf = p => [Math.floor(p[0] / C), Math.floor(p[1] / C)];
  const nearestWall = (p, ext) => { const [x0, z0] = cellOf(p); let best = null, bd = 1e9; for (let dz = -6; dz <= 6; dz++) for (let dx = -6; dx <= 6; dx++) { const x = x0 + dx, z = z0 + dz; if (!inG(x, z) || st[id(x, z)] !== 1) continue; if (ext && !isExt(x, z)) continue; const d = dx * dx + dz * dz; if (d < bd) { bd = d; best = [x, z]; } } return best; };
  const isExt = (x, z) => { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2], [3, 0], [-3, 0], [0, 3], [0, -3], [4, 0], [-4, 0], [0, 4], [0, -4]]) { const X = x + a, Z = z + b; if (inG(X, Z) && (st[id(X, Z)] === 4 || (own[id(X, Z)] >= 0 && KIND[R[own[id(X, Z)]].kind].air))) return true; } return false; };
  const run = (x, z, dx, dz) => { let n = 0; while (inG(x + dx * (n + 1), z + dz * (n + 1)) && st[id(x + dx * (n + 1), z + dz * (n + 1))] === 1) n++; return n; };
  const ownAt = (x, z) => inG(x, z) ? own[id(x, z)] : -1;
  function cut(p, w, mark, ext) {
    const c0 = nearestWall(p, ext); if (!c0) return null; const [x, z] = c0;
    const tx = run(x, z, 1, 0) + run(x, z, -1, 0) + 1, tz = run(x, z, 0, 1) + run(x, z, 0, -1) + 1, vert = tx <= tz;       // vertical wall: thin in x, long in z
    const half = Math.max(1, Math.round(w / C / 2)); let lo, hi, a1, a2;
    if (vert) { a1 = x - run(x, z, -1, 0); a2 = x + run(x, z, 1, 0); lo = z - half; hi = z + half - 1; } else { a1 = z - run(x, z, 0, -1); a2 = z + run(x, z, 0, 1); lo = x - half; hi = x + half - 1; }
    for (let s = lo; s <= hi; s++) for (let t = a1; t <= a2; t++) { const X = vert ? t : s, Z = vert ? s : t; if (inG(X, Z) && st[id(X, Z)] === 1) st[id(X, Z)] = mark; }
    const rect = vert ? [a1 * C, lo * C, (a2 + 1) * C, (hi + 1) * C] : [lo * C, a1 * C, (hi + 1) * C, (a2 + 1) * C], mid = Math.round((lo + hi) / 2);
    const sA = vert ? ownAt(a1 - 1, mid) : ownAt(mid, a1 - 1), sB = vert ? ownAt(a2 + 1, mid) : ownAt(mid, a2 + 1);
    return { rect: rect.map(v => +v.toFixed(2)), vert, sA, sB };
  }
  const doors = [], wins = [], thresholds = [], links = []; let main = null;
  const SWING = ['bath', 'bedroom', 'master', 'kitchen', 'dressing', 'study', 'staff', 'store', 'puja', 'utility'];
  (tr.doors || []).forEach(d => { const kind = d.kind || 'door', w = d.w || (kind === 'slide' ? 6 : kind === 'open' ? 4 : 3);
    const o = cut(toFt(d.p), w, kind === 'slide' ? 5 : 2); if (!o) return; const [x1, z1, x2, z2] = o.rect;
    if (kind === 'slide') { const inw = o.vert ? (o.sB >= 0 && !KIND[R[o.sB].kind].air ? 'e' : 'w') : (o.sB >= 0 && !KIND[R[o.sB].kind].air ? 's' : 'n'); wins.push([x1, z1, x2, z2, 0, inw, 'open']); }
    else { let leaf = null; if (kind === 'door') { const into = [o.sA, o.sB].map(s => s >= 0 ? SWING.indexOf(R[s].kind) : -2), side = into[1] > into[0] ? 1 : 0, L = Math.min(3.2, (o.vert ? z2 - z1 : x2 - x1) - .15), rr = R[side ? o.sB : o.sA];
        const lowEnd = !rr ? true : o.vert ? (z1 - rr.z1) <= (rr.z2 - z2) : (x1 - rr.x1) <= (rr.x2 - x2);       // hinge on the side nearer the corner
        leaf = o.vert ? [side ? x2 : x1, lowEnd ? z1 + .06 : z2 - .06, L, side ? 'e' : 'w'] : [lowEnd ? x1 + .06 : x2 - .06, side ? z2 : z1, L, side ? 's' : 'n']; leaf = leaf.map(v => typeof v === 'number' ? +v.toFixed(2) : v); leaf.push(lowEnd ? 1 : -1); }
      doors.push([x1, z1, x2, z2, kind === 'open' ? 8 : 7, leaf]); }
    thresholds.push(['', x1, z1, x2, z2, 'marble']); if (o.sA >= 0 && o.sB >= 0) links.push([o.sA, o.sB, (x1 + x2) / 2, (z1 + z2) / 2]); });
  if (tr.main) { const o = cut(toFt(tr.main.p), tr.main.w || 4, 2, true); if (o) { main = o.rect; thresholds.push(['', ...o.rect, 'marble']); main.push(o.vert ? 'v' : 'h'); main.room = o.sA >= 0 ? o.sA : o.sB; } }
  (tr.wins || []).forEach(d => { const o = cut(toFt(d.p), d.w || 4, 3, true); if (!o) return; const room = o.sA >= 0 ? o.sA : o.sB, k = room >= 0 ? R[room].kind : '', inw = o.vert ? (o.sB >= 0 ? 'e' : 'w') : (o.sB >= 0 ? 's' : 'n');
    wins.push([...o.rect, k === 'bath' || k === 'utility' ? 4.5 : k === 'kitchen' ? 3.4 : 2.4, inw, d.kind || '']); });
  /* walls: largest rectangles of wall cells */
  const used = new Uint8Array(GW * GH), walls = [];
  for (let z = 0; z < GH; z++) for (let x = 0; x < GW; x++) { if (st[id(x, z)] !== 1 || used[id(x, z)]) continue; let x2 = x; while (x2 + 1 < GW && st[id(x2 + 1, z)] === 1 && !used[id(x2 + 1, z)]) x2++; let z2 = z;
    for (;;) { const Z = z2 + 1; if (Z >= GH) break; let ok = true; for (let X = x; X <= x2; X++) if (st[id(X, Z)] !== 1 || used[id(X, Z)]) { ok = false; break; } if (!ok) break; z2 = Z; }
    for (let Z = z; Z <= z2; Z++) for (let X = x; X <= x2; X++) used[id(X, Z)] = 1; walls.push([x * C, z * C, (x2 + 1) * C, (z2 + 1) * C]); }
  /* railings on the open edges of balconies and decks */
  const rails = [];
  R.filter(r => KIND[r.kind].air).forEach(r => { const sides = [['n', r.z1 - C / 2], ['s', r.z2 + C / 2], ['w', r.x1 - C / 2], ['e', r.x2 + C / 2]];
    for (const [s, at] of sides) { const hz = s === 'n' || s === 's', a = hz ? r.x1 : r.z1, b = hz ? r.x2 : r.z2; let cur = null;
      for (let u = a + C / 2; u < b; u += C) { const X = Math.floor((hz ? u : at) / C), Z = Math.floor((hz ? at : u) / C), open = inG(X, Z) && st[id(X, Z)] === 4;
        if (open && !cur) cur = [u - C / 2, u + C / 2]; else if (open) cur[1] = u + C / 2; else if (cur) { rails.push(hz ? [cur[0], s === 'n' ? r.z1 : r.z2, cur[1], s === 'n' ? r.z1 : r.z2] : [s === 'w' ? r.x1 : r.x2, cur[0], s === 'w' ? r.x1 : r.x2, cur[1]]); cur = null; } }
      if (cur) rails.push(hz ? [cur[0], s === 'n' ? r.z1 : r.z2, cur[1], s === 'n' ? r.z1 : r.z2] : [s === 'w' ? r.x1 : r.x2, cur[0], s === 'w' ? r.x1 : r.x2, cur[1]]); } });
  /* what is along each side of a room: solid wall, window, opening */
  function sides(r) { const o = {}; for (const [s, at] of [['n', r.z1 - C / 2], ['s', r.z2 + C / 2], ['w', r.x1 - C / 2], ['e', r.x2 + C / 2]]) { const hz = s === 'n' || s === 's', a = hz ? r.x1 : r.z1, b = hz ? r.x2 : r.z2, solid = [], low = []; let cs = null, cl = null;
      for (let u = a + C / 2; u < b + 1e-6; u += C) { const X = Math.floor((hz ? u : at) / C), Z = Math.floor((hz ? at : u) / C), v = inG(X, Z) ? st[id(X, Z)] : 4, isS = v === 1, isL = v === 1 || v === 3;
        if (isS) { if (cs) cs[1] = u + C / 2; else cs = [u - C / 2, u + C / 2]; } else if (cs) { solid.push(cs); cs = null; }
        if (isL) { if (cl) cl[1] = u + C / 2; else cl = [u - C / 2, u + C / 2]; } else if (cl) { low.push(cl); cl = null; } }
      if (cs) solid.push(cs); if (cl) low.push(cl); o[s] = { solid, low, at: hz ? (s === 'n' ? r.z1 : r.z2) : (s === 'w' ? r.x1 : r.x2) }; } return o; }
  R.forEach(r => r.sides = sides(r));
  /* keep clear: the swing of every door and the space in front of every opening */
  const zone = ([x1, z1, x2, z2], d) => x2 - x1 < z2 - z1 ? [x1 - d, z1 - .15, x2 + d, z2 + .15] : [x1 - .15, z1 - d, x2 + .15, z2 + d];
  const swing = d => { const [hx, hz, L, dir, sg] = d[5], v = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[dir], ax = dir === 'n' || dir === 's', a = [hx, hz], b = [hx + v[0] * L, hz + v[1] * L], c = ax ? [hx + sg * L, b[1]] : [b[0], hz + sg * L]; const xs = [a[0], b[0], c[0]], zs = [a[1], b[1], c[1]]; return [Math.min(...xs) - .2, Math.min(...zs) - .2, Math.max(...xs) + .2, Math.max(...zs) + .2]; };
  const clear = [...doors.map(d => zone(d, d[5] ? 2.2 : 2.6)), ...doors.filter(d => d[5]).map(swing), ...wins.filter(w => w[4] === 0).map(w => zone(w, 2.0)), ...(main ? [zone(main, 3.4)] : [])];
  const furn = furnish(R, clear);
  /* floors: rooms plus door thresholds */
  const rooms = R.map(r => [r.label, r.x1, r.z1, r.x2, r.z2, KIND[r.kind].floor, r.dims ? r.dims.replace(/\s*[x×X]\s*/, ' x ') : '']).concat(thresholds);
  const meta = R.map(r => ({ kind: r.kind, label: r.label })), inner = {}; R.forEach(r => { if (KIND[r.kind].big && r.x2 - r.x1 >= 9 && r.z2 - r.z1 >= 9) inner[r.label] = [r.x1, r.z1, r.x2, r.z2]; });
  /* walkthrough: a stop in each main room, looking in from its doorway */
  const STOPK = ['living', 'dining', 'living_dining', 'drawing', 'family', 'kitchen', 'bedroom', 'master', 'bath', 'balcony', 'deck', 'foyer', 'study', 'dressing'];
  const stops = {}, idOf = r => r.label.toLowerCase().replace(/[^a-z0-9]+/g, '-'), doorsOf = r => links.filter(l => l[0] === r.i || l[1] === r.i);
  R.filter(r => STOPK.includes(r.kind) && r.x2 - r.x1 > 3 && r.z2 - r.z1 > 3).forEach(r => { const cx = (r.x1 + r.x2) / 2, cz = (r.z1 + r.z2) / 2, d = doorsOf(r)[0] || (main && main.room === r.i ? [0, 0, (main[0] + main[2]) / 2, (main[1] + main[3]) / 2] : null);
    let x = cx, z = cz, yaw = 0; if (d) { const dx = cx - d[2], dz = cz - d[3], L = Math.hypot(dx, dz) || 1; x = d[2] + dx * .38; z = d[3] + dz * .38; yaw = Math.atan2(dx / L, -dz / L) * 180 / Math.PI; }
    x = Math.min(r.x2 - 1, Math.max(r.x1 + 1, x)); z = Math.min(r.z2 - 1, Math.max(r.z1 + 1, z)); stops[idOf(r)] = { name: r.label, x: +x.toFixed(2), z: +z.toFixed(2), yaw: Math.round((yaw + 360) % 360) }; });
  /* order: from the room with the main door, outwards through the doors */
  const startR = main && main.room >= 0 ? R[main.room] : R.find(r => ['foyer', 'living', 'living_dining'].includes(r.kind)) || R[0], seenR = new Set([startR.i]), qq = [startR.i], order = [];
  while (qq.length) { const i = qq.shift(); if (stops[idOf(R[i])]) order.push(idOf(R[i])); links.filter(l => l[0] === i || l[1] === i).forEach(l => { const j = l[0] === i ? l[1] : l[0]; if (!seenR.has(j)) { seenR.add(j); qq.push(j); } }); R.forEach(r => { if (!seenR.has(r.i) && Math.max(0, Math.min(r.x2, R[i].x2) - Math.max(r.x1, R[i].x1)) * Math.max(0, Math.min(r.z2, R[i].z2) - Math.max(r.z1, R[i].z1)) === 0 && (Math.abs(r.x1 - R[i].x2) < .01 || Math.abs(r.x2 - R[i].x1) < .01 || Math.abs(r.z1 - R[i].z2) < .01 || Math.abs(r.z2 - R[i].z1) < .01) && Math.min(r.x2, R[i].x2) - Math.max(r.x1, R[i].x1) > -0.01 && Math.min(r.z2, R[i].z2) - Math.max(r.z1, R[i].z1) > -0.01) { seenR.add(r.i); qq.push(r.i); } }); }
  Object.keys(stops).forEach(k => { if (!order.includes(k)) order.push(k); });
  const block2 = furn.filter(f => !['rug', 'side'].includes(f[0])).map(f => f[0] === 'dtable' ? (f[5] === 'v' ? [f[1] - 2.3, f[2] - .3, f[1] + f[3] + 2.3, f[2] + f[4] + .3] : [f[1] - .3, f[2] - 2.3, f[1] + f[3] + .3, f[2] + f[4] + 2.3]) : [f[1], f[2], f[1] + f[3], f[2] + f[4]]);
  const free = (x, z, r) => !block2.some(b => x > b[0] - 1.1 && x < b[2] + 1.1 && z > b[1] - 1.1 && z < b[3] + 1.1) && x > r.x1 + 1 && x < r.x2 - 1 && z > r.z1 + 1 && z < r.z2 - 1;
  R.forEach(r => { const st = stops[idOf(r)]; if (!st || free(st.x, st.z, r)) return; let best = null, bd = 1e9; for (let z = r.z1 + 1; z <= r.z2 - 1; z += .25) for (let x = r.x1 + 1; x <= r.x2 - 1; x += .25) if (free(x, z, r)) { const d = Math.hypot(x - st.x, z - st.z); if (d < bd) { bd = d; best = [x, z]; } } if (best) { st.x = +best[0].toFixed(2); st.z = +best[1].toFixed(2); } });
  R.forEach(r => { const st = stops[idOf(r)]; if (!st) return; let best = null, bl = 0; wins.forEach(w => { const cx = (w[0] + w[2]) / 2, cz = (w[1] + w[3]) / 2, L = Math.max(w[2] - w[0], w[3] - w[1]); if (cx < r.x1 - 1.2 || cx > r.x2 + 1.2 || cz < r.z1 - 1.2 || cz > r.z2 + 1.2) return; if (Math.hypot(cx - st.x, cz - st.z) < 3) return; if (L > bl) { bl = L; best = [cx, cz]; } });
    if (best) { const dx = best[0] - st.x, dz = best[1] - st.z, L = Math.hypot(dx, dz); st.yaw = Math.round((Math.atan2(dx / L, -dz / L) * 180 / Math.PI + 360 + (r.kind === 'living' || r.kind === 'living_dining' || r.kind === 'drawing' ? -25 : 0)) % 360); } });
  const linkMap = {}; links.forEach(([a, b, x, z]) => { for (const [p, q2] of [[a, b], [b, a]]) { const s = stops[idOf(R[q2])]; if (!s) continue; (linkMap[R[p].label] = linkMap[R[p].label] || []).push([idOf(R[q2]), +x.toFixed(2), +z.toFixed(2)]); } });
  const big = [...R].sort((a, b) => area(b) - area(a))[0];
  const liv = R.find(r => ['living_dining', 'living', 'drawing', 'family'].includes(r.kind) && stops[idOf(r)]), first0 = liv ? idOf(liv) : order[0]; if (liv) { order.splice(order.indexOf(first0), 1); order.unshift(first0); }
  const walk = { start: first0, order: order.filter(k => !/passage|foyer/.test(k)), film: order, stops, links: linkMap, cube: [+((big.x1 + big.x2) / 2).toFixed(2), 5.6, +((big.z1 + big.z2) / 2).toFixed(2)] };
  const block = []; R.filter(r => r.kind === 'ledge').forEach(r => block.push([r.x1, r.z1, r.x2, r.z2]));
  return { W, H, scale: sc, rooms, meta, inner, walls, doors, main, wins, rails, jali: [], furn, walk, block, north: tr.north || 0, from: tr.img };
}

/* ---- furniture by room type: the same list draws the 2D plan and builds the 3D home ---- */
function furnish(R, clearZones) {
  const F = [], taken = [...clearZones];
  const hit = (a, pad = 0) => taken.some(b => a[0] < b[2] - pad && a[2] > b[0] + pad && a[1] < b[3] - pad && a[3] > b[1] + pad);
  let room = null; const put = (it, pad = .05) => { let r = [it[1], it[2], it[1] + it[3], it[2] + it[4]]; if (it[0] === 'bed' && it[3] >= 4) { r = it[5] === 'n' || it[5] === 's' ? [r[0] - 1.3, r[1], r[2] + 1.3, r[3]] : [r[0], r[1] - 1.3, r[2], r[3] + 1.3]; pad = Math.max(pad, .95); }   /* the 3D bed always has a side table each side */ if (room && (r[0] < room.x1 - .01 || r[1] < room.z1 - .01 || r[2] > room.x2 + .01 || r[3] > room.z2 + .01)) return false; if (hit(r, pad)) return false; taken.push(r); F.push(it.map(v => typeof v === 'number' ? +v.toFixed(2) : v)); return true; };
  const longest = (iv, min = 0) => iv.filter(s => s[1] - s[0] >= min).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))[0];
  const OPP = { n: 's', s: 'n', e: 'w', w: 'e' };
  /* an item of length L and depth D against side s of room r, centred on interval iv (or at position u) */
  const against = (r, s, L, D, iv, u) => { const hz = s === 'n' || s === 's', a0 = iv ? iv[0] : (hz ? r.x1 : r.z1), a1 = iv ? iv[1] : (hz ? r.x2 : r.z2); let c = u ?? (a0 + a1) / 2; c = Math.max(a0 + L / 2, Math.min(a1 - L / 2, c));
    return hz ? [c - L / 2, s === 'n' ? r.z1 + .05 : r.z2 - D - .05, L, D] : [s === 'w' ? r.x1 + .05 : r.x2 - D - .05, c - L / 2, D, L]; };
  /* put an item against side s, trying the middle of the free wall first, then each end, then steps between */
  const putAlong = (r, s, L, D, iv, mk, pad) => { const a = iv[0] + L / 2 + .05, b = iv[1] - L / 2 - .05; if (b < a - 1e-6) return null; const tries = [(iv[0] + iv[1]) / 2, a, b]; for (let k = 1; k < 6; k++) tries.push(a + (b - a) * k / 6);
    for (const u of tries) { const g = against(r, s, L, D, iv, u); if (put(mk(g), pad)) return g; } return null; };
  const sideLen = (r, s) => (s === 'n' || s === 's') ? r.x2 - r.x1 : r.z2 - r.z1, depth = (r, s) => (s === 'n' || s === 's') ? r.z2 - r.z1 : r.x2 - r.x1;
  for (const r of R) {
    room = r; const S = r.sides, w = r.x2 - r.x1, h = r.z2 - r.z1, cx = (r.x1 + r.x2) / 2, cz = (r.z1 + r.z2) / 2, K = r.kind;
    if (w < 2.5 || h < 2.5) continue;
    const bestSide = (min, list = ['n', 's', 'e', 'w'], key = 'solid') => list.map(s => [s, longest(S[s][key], min)]).filter(x => x[1]).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]))[0];
    if (K === 'bedroom' || K === 'master' || K === 'staff') {
      const bw = K === 'master' ? 6 : K === 'staff' ? 3 : 5, bl = K === 'master' ? 6.8 : 6.4;
      let hs = null, g = null;
      for (const key of ['solid', 'low']) { const cands = ['n', 's', 'e', 'w'].filter(s => depth(r, s) >= bl + 2) .map(s => [s, longest(S[s][key], bw + (K === 'staff' ? .3 : .6))]).filter(x => x[1]).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]));
        for (const c of cands) { const sideRoom = K === 'staff' ? 0 : 1.5, iv2 = [c[1][0] + sideRoom, c[1][1] - sideRoom]; if (iv2[1] - iv2[0] < bw) continue; g = putAlong(r, c[0], bw, bl, iv2, g2 => ['bed', ...g2, c[0]], .05); if (g) { hs = c; break; } }   /* room for a side table each side */ if (hs) break; }
      if (hs) { const s = hs[0]; { if (K !== 'staff') { const hz = s === 'n' || s === 's'; [-1, 1].forEach(k => { const p = hz ? [g[0] + (k < 0 ? -1.4 : bw + .2), s === 'n' ? r.z1 + .1 : r.z2 - 1.3, 1.2, 1.2] : [s === 'w' ? r.x1 + .1 : r.x2 - 1.3, g[1] + (k < 0 ? -1.4 : bw + .2), 1.2, 1.2]; put(['side', ...p]); }); }
          const hz = s === 'n' || s === 's', rug = hz ? [g[0] - 1.2, s === 'n' ? g[1] + 2.2 : g[1] - 1.8, bw + 2.4, bl] : [s === 'w' ? g[0] + 2.2 : g[0] - 1.8, g[1] - 1.2, bl, bw + 2.4]; if (K !== 'staff') F.push(['rug', ...rug.map(v => +v.toFixed(2))]); } }
      const ws = ['n', 's', 'e', 'w'].filter(s => !hs || s !== hs[0]).map(s => [s, longest(S[s].solid, 3.5)]).filter(x => x[1]).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]));
      for (const [s, iv] of ws) { let done = false; for (const L of [Math.min(iv[1] - iv[0] - .2, K === 'master' ? 9 : 7), 5, 4]) { if (L < 3.4) continue; if (putAlong(r, s, L, 2, iv, g2 => ['ward', ...g2, OPP[s]])) { done = true; break; } } if (done) break; }
      if (K === 'master') { const free = bestSide(4, ['n', 's', 'e', 'w'], 'low'); if (free) { const g = against(r, free[0], 2.6, 2.6, free[1], free[1][1] - 1.6); put(['chair', ...g, free[0]]); } }
    } else if (['living', 'drawing', 'family', 'living_dining', 'dining'].includes(K)) {
      const sub = (q) => { const o = { ...q, sides: {} }; for (const s of ['n', 's', 'e', 'w']) { const hz = s === 'n' || s === 's', a = hz ? q.x1 : q.z1, b = hz ? q.x2 : q.z2, at = hz ? (s === 'n' ? q.z1 : q.z2) : (s === 'w' ? q.x1 : q.x2), same = Math.abs(hz ? (s === 'n' ? r.z1 : r.z2) - at : (s === 'w' ? r.x1 : r.x2) - at) < .01;
          const clip = iv => iv.map(([p, q2]) => [Math.max(p, a), Math.min(q2, b)]).filter(([p, q2]) => q2 - p > .5); o.sides[s] = same ? { solid: clip(S[s].solid), low: clip(S[s].low) } : { solid: [], low: [] }; } return o; };
      const sofaSides = q => { const lw = q.x2 - q.x1, lh = q.z2 - q.z1; return ['n', 's', 'e', 'w'].filter(s => (s === 'n' || s === 's' ? lh : lw) >= 8).map(s => [s, longest(q.sides[s].low, 5.6)]).filter(x => x[1]).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0])); }, sofaSide = q => sofaSides(q)[0];
      let lr = sub(r), dr = null;
      if (K === 'living_dining' && Math.max(w, h) >= 15) { const along = w >= h, opts = [.42, .58].map(f => { const c = along ? r.x1 + w * f : r.z1 + h * f; return [[sub(along ? { ...r, x2: c } : { ...r, z2: c }), sub(along ? { ...r, x1: c } : { ...r, z1: c })], [sub(along ? { ...r, x1: c } : { ...r, z1: c }), sub(along ? { ...r, x2: c } : { ...r, z2: c })]]; }).flat();
        const ok = opts.map(([d, l]) => [d, l, sofaSide(l)]).filter(o => o[2]).sort((a, b) => (b[2][1][1] - b[2][1][0]) - (a[2][1][1] - a[2][1][0]))[0] || [opts[0][0], opts[0][1]]; dr = ok[0]; lr = ok[1]; }
      if (K === 'dining') { dr = r; lr = null; }
      if (lr) { const lw = lr.x2 - lr.x1, lh = lr.z2 - lr.z1; let ss = null, g = null, L = 0;
        for (const c of sofaSides(lr)) { L = Math.min(9, c[1][1] - c[1][0] - .3); g = putAlong(lr, c[0], L, 3.3, c[1], g2 => ['sofa', ...g2, c[0]]); if (g) { ss = c; break; } }
        if (ss) { const [s] = ss; { const hz = s === 'n' || s === 's', dep = hz ? lh : lw, off = Math.max(1.2, Math.min(2.4, dep - 7));
            const t = hz ? [g[0] + L / 2 - 2, s === 'n' ? g[1] + 3.3 + off : g[1] - off - 2.2, 4, 2.2] : [s === 'w' ? g[0] + 3.3 + off : g[0] - off - 2.2, g[1] + L / 2 - 2, 2.2, 4]; put(['ctable', ...t]);
            F.push(['rug', ...(hz ? [g[0] - .2, s === 'n' ? g[1] + 1 : g[1] - off - 5.2, L + .4, off + 6.4] : [s === 'w' ? g[0] + 1 : g[0] - off - 5.2, g[1] - .2, off + 6.4, L + .4]).map(v => +v.toFixed(2))]);
            const o = OPP[s], tv = longest(lr.sides[o].solid, 4.5); if (tv && putAlong(lr, o, Math.min(7, tv[1] - tv[0] - .3), 1.3, tv, g2 => ['unit', ...g2, s, 'tv'])) {}
            else { [-1, 1].forEach(k => { const c = hz ? [g[0] + L / 2 + k * 1.9 - 1.25, s === 'n' ? t[1] + 3.3 : t[1] - 3.3 - 2.5, 2.5, 2.5] : [s === 'w' ? t[0] + 3.3 : t[0] - 3.3 - 2.5, g[1] + L / 2 + k * 1.9 - 1.25, 2.5, 2.5]; put(['chair', ...c, o]); }); } } }
        put(['plant', lr.x1 + .3, lr.z1 + .3, 1.6, 1.6], 0) || put(['plant', lr.x2 - 1.9, lr.z2 - 1.9, 1.6, 1.6], 0); }
      if (dr) { const dw = dr.x2 - dr.x1, dh = dr.z2 - dr.z1, along = dw >= dh, L = Math.max(4.5, Math.min(8, (along ? dw : dh) - 5.2)), T = 3.4, dcx = (dr.x1 + dr.x2) / 2, dcz = (dr.z1 + dr.z2) / 2;
        let done = false; for (const ax of [along, !along]) for (const LL of [L, 6.5, 5]) for (let k = 0; k < 9 && !done; k++) { const avail = (ax ? dw : dh) - 4.6, cross = (ax ? dh : dw) - 2 * 2.2 - .6; if (LL > avail + 2.2 || T > cross) continue;
          const sx = [0, -1, 1, -2, 2, -3, 3, -4, 4][k] * .5, sz = sx, X = dcx + (ax ? 0 : sx), Z = dcz + (ax ? sz : 0);
          const g = ax ? [X - LL / 2, Z - T / 2, LL, T] : [X - T / 2, Z - LL / 2, T, LL], foot = ax ? [g[0] - .3, g[1] - 2.3, g[2] + .6, g[3] + 4.6] : [g[0] - 2.3, g[1] - .3, g[2] + 4.6, g[3] + .6];
          if (!hit([foot[0], foot[1], foot[0] + foot[2], foot[1] + foot[3]], .25) && foot[0] >= dr.x1 - .3 && foot[1] >= dr.z1 - .3 && foot[0] + foot[2] <= dr.x2 + .3 && foot[1] + foot[3] <= dr.z2 + .3) { taken.push([foot[0], foot[1], foot[0] + foot[2], foot[1] + foot[3]]); F.push(['dtable', ...g.map(v => +v.toFixed(2)), ax ? 'h' : 'v']); done = true; } } }
    } else if (K === 'kitchen') {
      const ss = ['n', 's', 'e', 'w'].map(s => [s, longest(S[s].low, 3.5)]).filter(x => x[1]).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]));
      ss.slice(0, 2).forEach(([s, iv], k) => { const g = against(r, s, iv[1] - iv[0] - .1, 2, iv); if (put(['counter', ...g, OPP[s]], -.5) && k === 0) { const hz = s === 'n' || s === 's', c = hz ? g[0] + g[2] * .3 : g[1] + g[3] * .3; F.push(['hob', ...(hz ? [c - .8, g[1] + .15, 1.6, 1.7] : [g[0] + .15, c - .8, 1.7, 1.6]).map(v => +v.toFixed(2))]); const c2 = hz ? g[0] + g[2] * .72 : g[1] + g[3] * .72; F.push(['sink', ...(hz ? [c2 - .9, g[1] + .2, 1.8, 1.5] : [g[0] + .2, c2 - .9, 1.5, 1.8]).map(v => +v.toFixed(2))]); } });
      if (ss[2]) { const [s, iv] = ss[2]; put(['fridge', ...against(r, s, 2.4, 2.3, iv, iv[1] - 1.3), OPP[s]]); }
    } else if (K === 'bath') {
      const ss = ['n', 's', 'e', 'w'].map(s => [s, longest(S[s].solid, 2.2)]).filter(x => x[1]).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0]));
      const long = w >= h ? ['w', 'e'] : ['n', 's'], shs = long.find(s => longest(S[s].solid, 2.4)) || long[0];
      const sd = Math.min(3.4, Math.max(w, h) * .38), sh = shs === 'w' ? [r.x1 + .05, r.z1 + .05, sd, h - .1] : shs === 'e' ? [r.x2 - sd - .05, r.z1 + .05, sd, h - .1] : shs === 'n' ? [r.x1 + .05, r.z1 + .05, w - .1, sd] : [r.x1 + .05, r.z2 - sd - .05, w - .1, sd];
      put(['shower', ...sh, OPP[shs]], -.3);
      for (const [s, iv] of ss) { if (s === shs) continue; if (putAlong(r, s, 1.3, 2, iv, g2 => ['wc', ...g2, s])) break; }
      for (const [s, iv] of ss) { if (s === shs) continue; if (putAlong(r, s, Math.min(3.2, iv[1] - iv[0] - .2), 1.6, iv, g2 => ['basin', ...g2, OPP[s]])) break; }
    } else if (K === 'utility') {
      const ss = bestSide(3, ['n', 's', 'e', 'w'], 'low'); if (ss) { const g = against(r, ss[0], Math.min(5, ss[1][1] - ss[1][0] - .2), 2, ss[1]); put(['counter', ...g, OPP[ss[0]]], -.5); const hz = ss[0] === 'n' || ss[0] === 's'; F.push(['sink', ...(hz ? [g[0] + .4, g[1] + .2, 1.6, 1.4] : [g[0] + .2, g[1] + .4, 1.4, 1.6]).map(v => +v.toFixed(2))]); }
      const s2 = ['n', 's', 'e', 'w'].filter(s => !ss || s !== ss[0]).map(s => [s, longest(S[s].solid, 2.4)]).filter(x => x[1])[0]; if (s2) put(['washer', ...against(r, s2[0], 2.1, 2.1, s2[1]), OPP[s2[0]]]);
    } else if (K === 'dressing' || K === 'store') {
      ['n', 's', 'e', 'w'].map(s => [s, longest(S[s].solid, 2.5)]).filter(x => x[1]).slice(0, 2).forEach(([s, iv]) => put(['ward', ...against(r, s, iv[1] - iv[0] - .1, K === 'store' ? 1.5 : 2, iv), OPP[s]]));
    } else if (K === 'balcony' || K === 'deck') {
      if (Math.min(w, h) >= 3.4) { const along = w >= h, n = Math.max(1, Math.min(2, Math.floor((along ? w : h) / 7))); for (let k = 0; k < n; k++) { const c = along ? r.x1 + (k + .5) * w / n : r.z1 + (k + .5) * h / n; if (along) { put(['chair', c - 3, cz - 1.1, 2.2, 2.2, 'w']); put(['ctable', c - .7, cz - .7, 1.4, 1.4]); put(['chair', c + .8, cz - 1.1, 2.2, 2.2, 'e']); } else { put(['chair', cx - 1.1, c - 3, 2.2, 2.2, 'n']); put(['ctable', cx - .7, c - .7, 1.4, 1.4]); put(['chair', cx - 1.1, c + .8, 2.2, 2.2, 's']); } } }
      [[r.x1 + .2, r.z1 + .2], [r.x2 - 1.6, r.z2 - 1.6]].forEach(p => put(['plant', p[0], p[1], 1.4, 1.4], 0));
    } else if (K === 'foyer' || K === 'passage') {
      if (Math.min(w, h) >= 4) { const ss = bestSide(4); if (ss) put(['unit', ...against(r, ss[0], Math.min(4.5, ss[1][1] - ss[1][0] - .3), 1.2, ss[1]), OPP[ss[0]]]); }
    } else if (K === 'study') { const ss = bestSide(4, ['n', 's', 'e', 'w'], 'low'); if (ss) { const g = against(r, ss[0], 4.5, 2, ss[1]); put(['desk', ...g, OPP[ss[0]]]); } }
    else if (K === 'puja') { const ss = bestSide(2); if (ss) put(['unit', ...against(r, ss[0], Math.min(3, ss[1][1] - ss[1][0] - .2), 1.5, ss[1]), OPP[ss[0]], 'puja']); }
  }
  return F;
}

if (IS_NODE) module.exports = { build, parseDims, scaleOf, KIND, LABEL }; else window.TRACE = { build, parseDims, scaleOf, KIND, LABEL };

if (IS_NODE && require.main === module) {
  const ROOT = path.resolve(__dirname, '..'), [slug, n = '0'] = process.argv.slice(2);
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'brochures', slug, 'project.json'), 'utf8')), u = P.units[+n];
  if (!u || !u.trace) { console.error('This home type has no trace yet. Trace it in the tracer screen first.'); process.exit(2); }
  const plan = build(u.trace), dir = path.join(ROOT, 'public', 'assets', 'projects', slug); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `plan-${n}.js`), `/* ${P.facts.name}, ${u.label}${u.sft ? ', ' + u.sft + ' sft' : ''}: plan model made from the trace of the developer's plan. */\nwindow.PLAN = makePlan(${JSON.stringify(plan)});\n`);
  console.log(`plan-${n}.js: ${plan.W} x ${plan.H} ft, ${plan.rooms.length} floors, ${plan.walls.length} wall pieces, ${plan.doors.length} doors, ${plan.wins.length} windows, ${plan.rails.length} railings, ${plan.furn.length} furniture, ${Object.keys(plan.walk.stops).length} walk stops; scale ${plan.scale.sx.toFixed(2)} x ${plan.scale.sz.toFixed(2)} px/ft from ${plan.scale.from}`);
}
