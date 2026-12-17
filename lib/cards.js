/* Card data helpers (safe on the server and the client). */
import D from '@/lib/listings';

/* the developers' own photos, three per project (labels and name boards cropped out) */
const OWN = {
  'Prestige Clairemont': ['/assets/img/pc-1c.jpg', '/assets/img/pc-2c.jpg', '/assets/img/pc-3c.jpg'],
  'CINQ by Raghava': ['/assets/img/cq-2.jpg', '/assets/img/cq-3.jpg', '/assets/img/about-cinq.jpg'],
  'The Art': ['/assets/img/art-1.jpg', '/assets/img/art-2.jpg', '/assets/img/art-3c.jpg'],
};
const INTERIORS = ['6980724', '7534561', '13722826', '33529500'];
export const waLink = text => 'https://wa.me/919989860099?text=' + encodeURIComponent(text);

/* stand-in photos: an exterior from the type's pool, an interior, and another exterior */
const stand = (type, n) => {
  const pool = D.stock[type] || [];
  return [pool[n % pool.length], INTERIORS[n % INTERIORS.length], pool[(n + 3) % pool.length]].map(id => `/assets/img/stock/${id}.jpg`);
};
export function cardItem(row, type, n) {
  const [name, cfg, size, poss, rera, img, by, reg] = row, own = OWN[name], slug = D.pages[name];
  return { n: name, cfg: cfg || '', size: size || '', poss: poss || '', rera, by: by || '', reg: reg || '', page: slug ? '/' + slug : '', own: !!own, im: own || (img ? [img] : stand(type, n)) };
}

/* rows: four cards per row, fewer as the screen narrows */
export const cardGrid = 'grid grid-cols-4 max-[1181px]:grid-cols-3 max-[1000px]:grid-cols-2 max-[561px]:grid-cols-1 gap-[clamp(14px,1.6vw,24px)]';
