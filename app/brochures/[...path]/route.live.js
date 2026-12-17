/* The brochure tools read the imported brochures (brochures/index.json, brochures/<slug>/project.json and its pictures).
   The folder is not public: it is served here only to the local tools (see lib/localTools.js). */
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, toolsAllowed, notFound, typeOf } from '@/lib/localTools';

export async function GET(req, ctx) {
  if (!toolsAllowed(req)) return notFound();
  const parts = (await ctx.params).path || [];
  if (!parts.length || parts.some(p => !/^[\w.() -]{1,120}$/.test(p) || p === '..' || p === '.')) return notFound();
  const base = path.join(ROOT, 'brochures'), f = path.join(base, ...parts);
  if (!f.startsWith(base + path.sep)) return notFound();
  try { if (!(await stat(f)).isFile()) return notFound(); } catch { return notFound(); }
  return new Response(await readFile(f), { headers: { 'Content-Type': typeOf(f), 'Cache-Control': 'no-store' } });
}
