/* Shared by the light baker and the walkthrough: flattens the furnished home into a few meshes,
   gives every surface its own place in one light map, and builds the walkable floor grid. */
window.WALK_CORE = (() => {
  const SIZE = 3072;
  function flatten(THREE, I) {
    I.S.updateMatrixWorld(true);
    const list = []; I.S.traverse(o => { if (o.isMesh) list.push(o); });
    const parts = list.map(o => {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      const lit = !!o.material.isMeshStandardMaterial; return { o, g, m: o.material, lit, dbl: o.material.side === THREE.DoubleSide, n: g.attributes.position.count };
    });
    /* charts: every mesh is seen from six sides, each side becomes one rectangle */
    const charts = [];
    parts.forEach(p => { if (!p.lit) return; const a = p.g.attributes.position.array, ch = {}; p.face = new Int32Array(p.n / 3);
      for (let t = 0; t < p.n / 3; t++) { const i = t * 9, ux = a[i + 3] - a[i], uy = a[i + 4] - a[i + 1], uz = a[i + 5] - a[i + 2], vx = a[i + 6] - a[i], vy = a[i + 7] - a[i + 1], vz = a[i + 8] - a[i + 2]; const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, x = Math.abs(nx), y = Math.abs(ny), z = Math.abs(nz); const ax = x >= y && x >= z ? 0 : y >= z ? 1 : 2, d = ax * 2 + ([nx, ny, nz][ax] < 0 ? 1 : 0); p.face[t] = d;
        const c = ch[d] || (ch[d] = { ax, u0: 1e9, v0: 1e9, u1: -1e9, v1: -1e9 }); for (let k = 0; k < 3; k++) { const q = i + k * 3, u = ax === 0 ? a[q + 2] : a[q], v = ax === 1 ? a[q + 2] : a[q + 1]; if (u < c.u0) c.u0 = u; if (u > c.u1) c.u1 = u; if (v < c.v0) c.v0 = v; if (v > c.v1) c.v1 = v; } }
      p.ch = ch; const dn = (p.m.userData && p.m.userData.den) || 1; Object.values(ch).forEach(c => { c.d = dn; charts.push(c); }); });
    const pack = den => { const L = charts.map((c, i) => { c.w = Math.max(2, Math.ceil((c.u1 - c.u0) * den * c.d)) + 4; c.h = Math.max(2, Math.ceil((c.v1 - c.v0) * den * c.d)) + 4; return [i, c]; }).sort((a, b) => b[1].h - a[1].h || b[1].w - a[1].w || a[0] - b[0]); let x = 0, y = 0, row = 0; for (const [, c] of L) { if (c.w > SIZE) return false; if (x + c.w > SIZE) { x = 0; y += row; row = 0; } if (!row) row = c.h; if (y + c.h > SIZE) return false; c.x = x; c.y = y; x += c.w; } return true; };
    let lo = 1, hi = 24; for (let i = 0; i < 14; i++) { const k = (lo + hi) / 2; pack(k) ? lo = k : hi = k; } lo = Math.floor(lo * 100) / 100; pack(lo);
    parts.forEach(p => { const uv2 = new Float32Array(p.n * 2); if (p.lit) { const a = p.g.attributes.position.array; for (let t = 0; t < p.n / 3; t++) { const c = p.ch[p.face[t]]; for (let k = 0; k < 3; k++) { const q = t * 9 + k * 3, u = c.ax === 0 ? a[q + 2] : a[q], v = c.ax === 1 ? a[q + 2] : a[q + 1]; uv2[(t * 3 + k) * 2] = (c.x + 2 + (u - c.u0) / Math.max(1e-4, c.u1 - c.u0) * (c.w - 4)) / SIZE; uv2[(t * 3 + k) * 2 + 1] = (c.y + 2 + (v - c.v0) / Math.max(1e-4, c.v1 - c.v0) * (c.h - 4)) / SIZE; } } } p.uv2 = uv2; });
    return { parts, density: lo };
  }
  function merge(THREE, parts, colour, index) {
    const n = parts.reduce((a, p) => a + p.n, 0), g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), U2 = new Float32Array(n * 2), C = colour && new Float32Array(n * 3); let o = 0;
    parts.forEach(p => { P.set(p.g.attributes.position.array, o * 3); N.set(p.g.attributes.normal.array, o * 3); if (p.g.attributes.uv) U.set(p.g.attributes.uv.array.subarray(0, p.n * 2), o * 2); U2.set(p.uv2, o * 2); if (C) { const c = p.m.color; for (let i = 0; i < p.n; i++) { C[(o + i) * 3] = c.r; C[(o + i) * 3 + 1] = c.g; C[(o + i) * 3 + 2] = c.b; } } o += p.n; });
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('uv2', new THREE.BufferAttribute(U2, 2)); if (C) g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    if (index) { /* share equal corners so each is worked out once */ const map = new Map(), idx = new Uint32Array(n), keep = []; for (let i = 0; i < n; i++) { const k = Math.round(P[i * 3] * 2e3) + ',' + Math.round(P[i * 3 + 1] * 2e3) + ',' + Math.round(P[i * 3 + 2] * 2e3) + ',' + Math.round(N[i * 3] * 90) + ',' + Math.round(N[i * 3 + 1] * 90) + ',' + Math.round(N[i * 3 + 2] * 90) + ',' + Math.round(U2[i * 2] * 2e5) + ',' + Math.round(U2[i * 2 + 1] * 2e5) + ',' + Math.round(U[i * 2] * 2e3) + ',' + Math.round(U[i * 2 + 1] * 2e3); let j = map.get(k); if (j === undefined) { j = keep.length; map.set(k, j); keep.push(i); } idx[i] = j; } const m = keep.length, sel = (A, w) => { const B = new Float32Array(m * w); for (let i = 0; i < m; i++) for (let q = 0; q < w; q++) B[i * w + q] = A[keep[i] * w + q]; return new THREE.BufferAttribute(B, w); }; g.setAttribute('position', sel(P, 3)); g.setAttribute('normal', sel(N, 3)); g.setAttribute('uv', sel(U, 2)); g.setAttribute('uv2', sel(U2, 2)); if (C) g.setAttribute('color', sel(C, 3)); g.setIndex(new THREE.BufferAttribute(m < 65535 ? new Uint16Array(idx) : idx, 1)); }
    return g;
  }
  async function mergeSoft(THREE, parts, breathe) {
    const colour = true, index = true; let t0 = performance.now(); const rest = async () => { if (performance.now() - t0 > 10) { await breathe(); t0 = performance.now(); } };
    const n = parts.reduce((a, p) => a + p.n, 0), g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), U2 = new Float32Array(n * 2), C = colour && new Float32Array(n * 3); let o = 0;
    for (const p of parts) { await rest(); P.set(p.g.attributes.position.array, o * 3); N.set(p.g.attributes.normal.array, o * 3); if (p.g.attributes.uv) U.set(p.g.attributes.uv.array.subarray(0, p.n * 2), o * 2); U2.set(p.uv2, o * 2); if (C) { const c = p.m.color; for (let i = 0; i < p.n; i++) { C[(o + i) * 3] = c.r; C[(o + i) * 3 + 1] = c.g; C[(o + i) * 3 + 2] = c.b; } } o += p.n; }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('uv2', new THREE.BufferAttribute(U2, 2)); if (C) g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    if (index) { /* share equal corners so each is worked out once */ const map = new Map(), idx = new Uint32Array(n), keep = []; for (let i = 0; i < n; i++) { if (!(i & 2047)) await rest(); const k = Math.round(P[i * 3] * 2e3) + ',' + Math.round(P[i * 3 + 1] * 2e3) + ',' + Math.round(P[i * 3 + 2] * 2e3) + ',' + Math.round(N[i * 3] * 90) + ',' + Math.round(N[i * 3 + 1] * 90) + ',' + Math.round(N[i * 3 + 2] * 90) + ',' + Math.round(U2[i * 2] * 2e5) + ',' + Math.round(U2[i * 2 + 1] * 2e5) + ',' + Math.round(U[i * 2] * 2e3) + ',' + Math.round(U[i * 2 + 1] * 2e3); let j = map.get(k); if (j === undefined) { j = keep.length; map.set(k, j); keep.push(i); } idx[i] = j; } const m = keep.length, sel = (A, w) => { const B = new Float32Array(m * w); for (let i = 0; i < m; i++) for (let q = 0; q < w; q++) B[i * w + q] = A[keep[i] * w + q]; return new THREE.BufferAttribute(B, w); }; g.setAttribute('position', sel(P, 3)); g.setAttribute('normal', sel(N, 3)); g.setAttribute('uv', sel(U, 2)); g.setAttribute('uv2', sel(U2, 2)); if (C) g.setAttribute('color', sel(C, 3)); g.setIndex(new THREE.BufferAttribute(m < 65535 ? new Uint16Array(idx) : idx, 1)); }
    return g;
  }
  /* walkable grid from everything between shin and shoulder height */
  const CELL = .25, PW = (window.PLAN && PLAN.W) || 62, PH = (window.PLAN && PLAN.H) || 46, GW = Math.ceil(PW / CELL), GH = Math.ceil(PH / CELL), RAD = .5;
  function grid(THREE, parts) {
    const g = new Uint8Array(GW * GH), b = new THREE.Box3();
    parts.forEach(p => { if (p.o.parent && p.o.parent.type === 'Scene' ) return; b.setFromBufferAttribute(p.g.attributes.position); if (b.max.y < .55 || b.min.y > 5.6) return; if (b.max.x - b.min.x > 70) return; const x0 = Math.max(0, Math.floor((b.min.x - RAD) / CELL)), x1 = Math.min(GW - 1, Math.floor((b.max.x + RAD) / CELL)), z0 = Math.max(0, Math.floor((b.min.z - RAD) / CELL)), z1 = Math.min(GH - 1, Math.floor((b.max.z + RAD) / CELL)); for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) g[z * GW + x] = 1; });
    for (let z = 0; z < GH; z++) for (let x = 0; x < GW; x++) { const X = (x + .5) * CELL, Z = (z + .5) * CELL; if (X < .7 || X > PW - .7 || Z < .7 || Z > PH - .7 || (PLAN.block || []).some(b => X > b[0] && X < b[2] && Z > b[1] && Z < b[3])) g[z * GW + x] = 1; }
    return g;
  }
  const at = (g, x, z) => { const a = Math.floor(x / CELL), b = Math.floor(z / CELL); return a < 0 || b < 0 || a >= GW || b >= GH || g[b * GW + a] === 1; };
  const clear = (g, x0, z0, x1, z1) => { const d = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(d / .12)); for (let i = 0; i <= n; i++) if (at(g, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) return false; return true; };
  function nearest(g, x, z) { if (!at(g, x, z)) return [x, z]; for (let r = .25; r < 6; r += .25) for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (!at(g, X, Z)) return [X, Z]; } return null; }
  function path(g, x0, z0, x1, z1) {
    const s = nearest(g, x0, z0), e = nearest(g, x1, z1); if (!s || !e) return null; if (clear(g, s[0], s[1], e[0], e[1])) return [s, e];
    const id = (x, z) => Math.floor(z / CELL) * GW + Math.floor(x / CELL), S = id(...s), E = id(...e), ex = E % GW, ez = Math.floor(E / GW), G = new Float32Array(GW * GH).fill(1e9), from = new Int32Array(GW * GH).fill(-1), done = new Uint8Array(GW * GH), heap = [];
    const push = (f, i) => { heap.push([f, i]); let c = heap.length - 1; while (c) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } }, pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let c = 0; for (;;) { let k = c * 2 + 1; if (k >= heap.length) break; if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++; if (heap[c][0] <= heap[k][0]) break; [heap[c], heap[k]] = [heap[k], heap[c]]; c = k; } } return t; };
    G[S] = 0; push(0, S);
    while (heap.length) { const [, i] = pop(); if (done[i]) continue; done[i] = 1; if (i === E) break; const x = i % GW, z = Math.floor(i / GW);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz) continue; const X = x + dx, Z = z + dz; if (X < 0 || Z < 0 || X >= GW || Z >= GH) continue; const j = Z * GW + X; if (g[j] || done[j] || (dx && dz && (g[z * GW + X] || g[Z * GW + x]))) continue; let near = 0; for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) if (g[(Z + b) * GW + X + a]) near += .35; const c = G[i] + Math.hypot(dx, dz) + near; if (c < G[j]) { G[j] = c; from[j] = i; push(c + Math.hypot(X - ex, Z - ez), j); } } }
    if (from[E] < 0) return null; const raw = []; for (let i = E; i >= 0; i = from[i]) raw.push([(i % GW + .5) * CELL, (Math.floor(i / GW) + .5) * CELL]); raw.reverse(); raw[0] = s; raw[raw.length - 1] = e;
    const out = [raw[0]]; let k = 0; while (k < raw.length - 1) { let j = Math.min(raw.length - 1, k + 26); while (j > k + 1 && !clear(g, raw[k][0], raw[k][1], raw[j][0], raw[j][1])) j--; out.push(raw[j]); k = j; } return out;
  }
  return { SIZE, flatten, merge, mergeSoft, grid, at, clear, nearest, path };
})();
