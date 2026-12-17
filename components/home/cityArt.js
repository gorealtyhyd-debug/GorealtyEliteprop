/* Cities: original line-art skylines, built as SVG markup strings (classes s = filled shape, g = faint detail; styled in app/styles/home.css). */
const R = (x, y, w, h, c = 's') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const P = (d, c = '') => `<path${c ? ` class="${c}"` : ''} d="${d}"/>`;
const C = (x, y, r, c = '') => `<circle${c ? ` class="${c}"` : ''} cx="${x}" cy="${y}" r="${r}"/>`;
const E = (x, y, rx, ry, c = '') => `<ellipse${c ? ` class="${c}"` : ''} cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const floors = (x, y, w, h, step) => P(rep(Math.floor(h / step) - 1, i => `M${x + 3} ${y + step * (i + 1)}h${w - 6}`), 'g');
const merlons = (x0, x1, y, w = 4, gap = 4, h = 4) => { let d = ''; for (let x = x0; x + w <= x1; x += w + gap) d += `M${x} ${y}v-${h}h${w}v${h}`; return P(d); };
const tree = (x, g = 158, r = 6) => P(`M${x} ${g}v-${r + 4}`) + C(x, g - r - 8, r, 's');
const palm = (x, g = 158, h = 46) => P(`M${x} ${g}q3-${h / 2} 1-${h}`) + P(`M${x + 1} ${g - h}q-10-1-16 6M${x + 1} ${g - h}q11-3 16 4M${x + 1} ${g - h}q-5-9-14-9M${x + 1} ${g - h}q6-9 14-7`);
const minaret = (x, top = 40) => R(x, top, 10, 158 - top) + P(`M${x - 3} 64h16v4h-16zM${x - 3} 96h16v4h-16zM${x - 3} 128h16v4h-16z`, 's') + P(`M${x + 1} ${top}v-6h8v6`) + P(`M${x} ${top - 6}q5-10 10 0`, 's') + P(`M${x + 5} ${top - 11}v-6`);

export const ART = {
  hyd: /* Charminar, HITEC towers, cable bridge */
    R(18, 46, 24, 112) + floors(18, 46, 24, 112, 10) + R(44, 82, 16, 76) + floors(44, 82, 16, 76, 9) +
    P('M198 158L207 56L216 158', 's') + P('M207 62L180 140M207 62L188 140M207 62L196 140M207 66L220 140M207 66L230 140M207 66L240 140') + P('M168 140H240M168 146H240') +
    R(78, 84, 84, 74) + merlons(80, 160, 84, 4, 4, 4) + P('M104 158V122q16-26 32 0V158') + P('M109 158V124q11-18 22 0', 'g') +
    P(rep(6, i => `M${84 + i * 13} 104v-7q4.5-6 9 0v7`)) + P('M78 107h84M78 112h84', 'g') +
    minaret(68) + minaret(162) + tree(64) + tree(176, 158, 5),
  blr: /* Vidhana Soudha with a high-rise */
    R(8, 26, 22, 132) + P('M6 26L19 8L32 26', 's') + P('M19 8V0') + floors(8, 26, 22, 132, 9) + R(212, 72, 20, 86) + floors(212, 72, 20, 86, 9) +
    R(36, 112, 168, 46) + P('M32 112h176M36 120h168') + P(rep(20, i => `M${44 + i * 8} 124v34`), 'g') +
    R(96, 96, 48, 16) + P('M90 96L120 80L150 96Z', 's') + P(rep(5, i => `M${102 + i * 9} 98v12`), 'g') +
    R(106, 64, 28, 16) + P(rep(4, i => `M${110 + i * 7} 66v12`), 'g') + P('M103 64q17-32 34 0', 's') + P('M120 49v-9') + C(120, 37, 3) +
    R(38, 100, 16, 12) + P('M37 100q9-16 18 0', 's') + P('M46 92v-5') + R(186, 100, 16, 12) + P('M185 100q9-16 18 0', 's') + P('M194 92v-5') +
    tree(26, 158, 5) + tree(222, 158, 5),
  pun: /* Shaniwar Wada gateway with bastions */
    P('M0 114Q40 92 80 104T160 98T240 106', 'g') +
    R(8, 118, 224, 40) + merlons(10, 230, 118, 4, 5, 4) +
    P('M16 158V98h28v60Z', 's') + merlons(17, 43, 98, 3, 3, 4) + P('M30 108v10M24 140h12', 'g') +
    P('M196 158V98h28v60Z', 's') + merlons(197, 223, 98, 3, 3, 4) + P('M210 108v10M204 140h12', 'g') +
    R(94, 88, 52, 70) + merlons(96, 144, 88, 4, 4, 4) + P('M106 158V126q14-20 28 0V158') + P('M120 158V114', 'g') + P(rep(3, i => `M110 ${134 + i * 8}h20`), 'g') +
    R(104, 72, 32, 14) + P('M100 72L120 58L140 72Z', 's') + P('M120 58v-8l8 3-8 3') + P(rep(4, i => `M${108 + i * 8} 74v10`), 'g') +
    tree(70, 158, 5) + tree(170, 158, 5),
  che: /* Chennai Central clock tower and temple gopuram */
    palm(20) + palm(34, 158, 38) +
    R(44, 110, 124, 48) + P(rep(9, i => `M${50 + i * 13} 134v-10q4.5-6 9 0v10`)) + P(rep(9, i => `M${50 + i * 13} 152v-8h9v8`), 'g') +
    R(40, 94, 12, 64) + P('M38 94L46 82L54 94Z', 's') + R(160, 94, 12, 64) + P('M158 94L166 82L174 94Z', 's') +
    R(95, 50, 22, 60) + C(106, 66, 6.5) + P('M106 66v-4M106 66l3 2') + P(rep(3, i => `M100 ${84 + i * 8}h12`), 'g') + P('M92 50L106 28L120 50Z', 's') + P('M106 28v-10') +
    P('M182 158L186 132H226L230 158Z', 's') + P('M186 132L189 114H223L226 132Z', 's') + P('M189 114L192 98H220L223 114Z', 's') + P('M192 98L195 84H217L220 98Z', 's') + P('M195 84L198 72H214L217 84Z', 's') +
    P('M197 72q9-10 18 0', 's') + P('M201 66v-5M206 65v-6M211 66v-5') + P(rep(4, i => `M${196 + i * 7} 124v6M${197 + i * 6} 106v5`), 'g'),
  dxb: /* Burj Al Arab, Burj Khalifa, Museum of the Future, mosque */
    P('M212 30q4-4 8 0q4-4 8 0M28 44q3-3 6 0q3-3 6 0M150 26q2-3 5 0q2-3 5 0', 'g') +
    R(10, 140, 30, 18) + P('M14 140q11-20 22 0', 's') + P('M25 120v-4') + P('M6 158V110M4 110h6M44 158V116M42 116h6') +
    P('M52 158V34Q90 70 84 158Z', 's') + P('M52 34V24') + P('M52 64L74 74M52 92L80 100M52 120L82 126', 'g') +
    R(92, 96, 14, 62) + floors(92, 96, 14, 62, 8) + R(140, 86, 14, 72) + floors(140, 86, 14, 72, 8) +
    P('M108 158V112h4V84h4V60h3V40h2V22h2V40h2V60h3V84h4V112h4V158Z', 's') + P('M120 22V4') + P('M114 100h12M116 74h8M118 52h4', 'g') +
    E(194, 118, 28, 34, 's') + E(198, 116, 12, 20, 's') + P('M172 102q14 10 6 30M176 92q22 4 22 -6M210 138q-10-6-26 6', 'g') + P('M182 152l-6 6M206 152l6 6'),
};

/* faint skyline backdrop behind the cards (a seeded random row of towers, the same every time) */
export function skyline() {
  let d = '', x = 0, s = 7;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  while (x < 1600) {
    const w = 24 + rnd() * 40, h = 40 + rnd() * 170;
    d += `M${x.toFixed(0)} 300V${(300 - h).toFixed(0)}h${w.toFixed(0)}V300`;
    for (let y = 300 - h + 12; y < 292; y += 14) d += `M${(x + 5).toFixed(0)} ${y.toFixed(0)}h${(w - 10).toFixed(0)}`;
    if (rnd() > .7) d += `M${(x + w / 2).toFixed(0)} ${(300 - h).toFixed(0)}v-14`;
    x += w + 4 + rnd() * 10;
  }
  return d + 'M0 300H1600';
}
