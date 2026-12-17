/* Actions of the brochure tools (moved from serve.py):
   POST /api/brochures/<slug>/save            save the reviewed project.json
   POST /api/brochures/<slug>/build           build the project page data (brochure-kit/build-brochure.js)
   POST /api/brochures/<slug>/upload?name=f   results from the 3D picture and lighting pages → public/assets/projects/<slug>/_work/f
   POST /api/brochures/<slug>/make3d?u=N[&walk=0]  start brochure-kit/make_3d.py in the background; the tracer reads its log */
import { spawn, execFile } from 'node:child_process';
import { createWriteStream, existsSync, mkdirSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, PUB, SLUG, toolsAllowed, json, notFound } from '@/lib/localTools';

const PY = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

export async function POST(req, ctx) {
  if (!toolsAllowed(req)) return notFound();
  const { slug, action } = await ctx.params;
  if (!SLUG.test(slug)) return json(403, { error: 'not allowed' });
  const q = new URL(req.url).searchParams;

  if (action === 'upload') {
    const name = q.get('name') || '';
    if (!/^[\w.-]{1,40}$/.test(name)) return json(400, { error: 'bad name' });
    const n = +(req.headers.get('content-length') || 0);
    if (n > 80_000_000) return json(413, { error: 'too large' });
    const d = path.join(PUB, 'assets', 'projects', slug, '_work'); mkdirSync(d, { recursive: true });
    await writeFile(path.join(d, name), Buffer.from(await req.arrayBuffer()));
    return json(200, { ok: true });
  }

  if (action === 'make3d') {
    const u = q.get('u') || '';
    if (!/^\d{1,2}$/.test(u)) return json(400, { error: 'bad unit' });
    const d = path.join(PUB, 'assets', 'projects', slug, '_work'); mkdirSync(d, { recursive: true });
    const log = createWriteStream(path.join(d, `make3d-${u}.log`));
    await new Promise(r => log.on('open', r));
    const p = spawn(/*turbopackIgnore: true*/ PY, ['-u', '-W', 'ignore', 'brochure-kit/make_3d.py', slug, u, ...(q.get('walk') === '0' ? ['--no-walk'] : [])],
      { cwd: ROOT, stdio: ['ignore', log, log], env: { ...process.env, PYTHONIOENCODING: 'utf-8' }, detached: true, windowsHide: true });
    p.unref();
    return json(200, { ok: true, log: `assets/projects/${slug}/_work/make3d-${u}.log` });
  }

  const folder = path.join(ROOT, 'brochures', slug);
  if (action !== 'save' && action !== 'build') return json(404, { error: 'not allowed' });
  if (!existsSync(path.join(folder, 'project.json'))) return json(404, { error: 'unknown project' });

  if (action === 'save') {
    const n = +(req.headers.get('content-length') || 0);
    if (n > 5_000_000) return json(413, { error: 'too large' });
    let data;
    try { data = JSON.parse(await req.text()); if (!data || typeof data !== 'object' || Array.isArray(data) || data.slug !== slug) throw 0; }
    catch { return json(400, { error: 'bad data' }); }
    await writeFile(path.join(folder, 'project.json'), JSON.stringify(data, null, 1), 'utf8');
    return json(200, { ok: true });
  }

  /* build */
  const r = await new Promise(res => execFile(/*turbopackIgnore: true*/ 'node', ['brochure-kit/build-brochure.js', slug], { cwd: ROOT, timeout: 300_000, maxBuffer: 8 << 20 },
    (err, stdout, stderr) => res({ ok: !err, log: (String(stdout) + String(stderr)).slice(-3000) })));
  return json(r.ok ? 200 : 500, r);
}
