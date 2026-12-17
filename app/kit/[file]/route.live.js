/* The plan tracer runs brochure-kit/trace-to-plan.js in the browser too (live preview). Serve just that file, to the local tools. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, toolsAllowed, notFound } from '@/lib/localTools';

const FILES = ['trace-to-plan.js'];

export async function GET(req, ctx) {
  const { file } = await ctx.params;
  if (!toolsAllowed(req) || !FILES.includes(file)) return notFound();
  return new Response(await readFile(path.join(ROOT, 'brochure-kit', file)), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' } });
}
