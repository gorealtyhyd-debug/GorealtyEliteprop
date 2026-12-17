import { readFileSync } from 'node:fs';
import D from './lib/listings.js';

/* Two ways to build the same site:
   - server mode (npm run dev / build / start): Node server, cache components, and the local brochure tools (files named *.live.js)
   - static mode (npm run build:static, sets GOREALTY_STATIC=1): plain files in dist/ for shared hosting such as Hostinger.
     Static exports cannot use cache components or request-time routes, so the *.live.js files are left out,
     and the old-address redirects are written to dist/.htaccess instead (see scripts/build-static.mjs). */
const STATIC = process.env.GOREALTY_STATIC === '1';

/* old static-site addresses (cinq-by-raghava.html, apartments.html ...) keep working: they redirect to the new ones */
const brochureSlugs = (() => { try { return Object.keys(JSON.parse(readFileSync('./brochures/index.json', 'utf8'))); } catch { return []; } })();
export const oldPages = [...new Set(['about', 'apartments', 'villas', ...Object.values(D.pages), ...brochureSlugs])];

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: STATIC ? ['js'] : ['live.js', 'js'],
  ...(STATIC
    ? { output: 'export', distDir: 'dist' }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async redirects() {
          return [
            { source: '/index.html', destination: '/', permanent: true },
            ...oldPages.map(p => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
          ];
        },
      }),
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
