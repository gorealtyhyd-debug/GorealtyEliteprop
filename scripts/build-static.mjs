/* npm run build:static
   Builds the site as plain files in dist/ for shared hosting such as Hostinger (no Node server needed):
   1. next build in static mode (GOREALTY_STATIC=1, see next.config.mjs)
   2. removes what only this computer needs: the brochure tool pages and _work folders
   3. writes dist/.htaccess: clean addresses (/about serves about.html), the 404 page,
      redirects from the old .html addresses, and browser caching
   Upload everything inside dist/ (including the hidden .htaccess files) to public_html. */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, renameSync, rmSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

/* 1. build */
rmSync(DIST, { recursive: true, force: true });
const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
const r = spawnSync(process.execPath, [next, 'build'], { stdio: 'inherit', env: { ...process.env, GOREALTY_STATIC: '1' } });
if (r.status !== 0) process.exit(r.status || 1);

/* 1b. Next 16 bug on Windows: prefetch files should be flat (about/__next.about.__PAGE__.txt), but the export builds the name
   from a Windows path with backslashes and only turns "/" into ".", so it writes about/__next.about/__PAGE__.txt.
   Flatten them back to the names the browser asks for. (On Linux or macOS there is nothing to fix.) */
(function flatten(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next' || e.name === 'assets') continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith('__next.')) {
      (function lift(src, prefix) {
        for (const f of readdirSync(src, { withFileTypes: true })) {
          const s = path.join(src, f.name);
          if (f.isDirectory()) lift(s, `${prefix}.${f.name}`);
          else renameSync(s, path.join(dir, `${prefix}.${f.name}`));
        }
      })(p, e.name);
      rmSync(p, { recursive: true, force: true });
    } else flatten(p);
  }
})(DIST);

/* 2. local-only files */
const TOOL_PAGES = ['brochure-review.html', 'plan-tracer.html', 'plan-3d.html', 'walk-bake-plan.html', 'walk-bake2.html', 'cinq-iso.html'];
for (const f of TOOL_PAGES) rmSync(path.join(DIST, f), { force: true });
(function dropWork(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(dir, e.name);
    if (e.name === '_work') rmSync(p, { recursive: true, force: true });
    else dropWork(p);
  }
})(path.join(DIST, 'assets'));

/* 3. .htaccess */
const { oldPages } = await import('../next.config.mjs');
const pages = oldPages.filter(p => existsSync(path.join(DIST, `${p}.html`)));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

writeFileSync(path.join(DIST, '.htaccess'), `# GoRealty static site for Hostinger (Apache / LiteSpeed). Written by scripts/build-static.mjs: change that, not this.
Options -MultiViews -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
# every page is a file (about.html) next to a folder of the same name (about/) holding navigation data,
# so never add a slash to /about: the page must win over the folder
DirectorySlash Off

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /

# old addresses: /index.html -> /, /about.html -> /about (the query string is kept, e.g. apartments.html?q=3 bhk)
RewriteCond %{THE_REQUEST} \\s/+index\\.html[\\s?] [NC]
RewriteRule ^ / [R=301,L]
RewriteCond %{THE_REQUEST} \\s/+(${pages.map(esc).join('|')})\\.html[\\s?]
RewriteRule ^ /%1 [R=301,L]

# /about/ -> /about
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+?)/+$ /$1 [R=301,L]

# clean addresses: /about serves about.html
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^([^.]+)$ $1.html [L]
</IfModule>

<IfModule mod_mime.c>
AddType video/mp4 .mp4
AddType image/webp .webp
AddType text/plain .txt
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType image/jpeg "access plus 30 days"
ExpiresByType image/png "access plus 30 days"
ExpiresByType image/webp "access plus 30 days"
ExpiresByType image/svg+xml "access plus 30 days"
ExpiresByType video/mp4 "access plus 30 days"
ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript text/javascript application/json image/svg+xml
</IfModule>
`);

/* files under _next/static have content hashes in their names, so browsers can keep them for good */
writeFileSync(path.join(DIST, '_next', 'static', '.htaccess'), `<IfModule mod_headers.c>
Header set Cache-Control "public, max-age=31536000, immutable"
</IfModule>
`);

/* report */
let files = 0, bytes = 0;
(function walk(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { files++; bytes += statSync(p).size; } } })(DIST);
console.log(`\ndist/ is ready: ${files} files, ${(bytes / 1048576).toFixed(0)} MB, ${pages.length} pages with old-address redirects.`);
console.log('Upload everything inside dist/ (including the hidden .htaccess files) to public_html on Hostinger.');

/* 4. one zip for Hostinger's File Manager (upload it to public_html, then Extract) */
const zip = spawnSync('python', ['scripts/zip-dist.py', 'dist', 'gorealty-dist.zip'], { stdio: 'inherit' });
if (zip.status !== 0) console.log('(Could not make gorealty-dist.zip: Python was not found. Upload the dist/ folder contents instead.)');
