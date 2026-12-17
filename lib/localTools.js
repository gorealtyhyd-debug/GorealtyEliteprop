/* The brochure tools (review screen, plan tracer, 3D maker) write files on this computer.
   Their routes answer only while developing locally (npm run dev, or GOREALTY_TOOLS=1) and only to requests
   addressed to this computer itself. On a deployed site they answer 404. */
import path from 'node:path';

export const ROOT = process.cwd();                       /* the Next.js project folder */
export const PUB = path.join(ROOT, 'public');
export const SLUG = /^[a-z0-9-]{1,60}$/;

export function toolsAllowed(req) {
  if (process.env.NODE_ENV === 'production' && process.env.GOREALTY_TOOLS !== '1') return false;
  /* Next.js puts the caller's address in x-forwarded-for; anything but this computer (or a chain of proxies) is refused */
  const from = (req.headers.get('x-forwarded-for') || '').trim();
  if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(from)) return false;
  const host = (req.headers.get('host') || '').replace(/:\d+$/, '').toLowerCase();
  return ['localhost', '127.0.0.1', '[::1]', '::1'].includes(host);
}

export const json = (code, obj) => Response.json(obj, { status: code, headers: { 'Cache-Control': 'no-store' } });
export const notFound = () => new Response('Not found', { status: 404 });

const TYPES = { '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf', '.js': 'text/javascript; charset=utf-8', '.log': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml' };
export const typeOf = f => TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream';
