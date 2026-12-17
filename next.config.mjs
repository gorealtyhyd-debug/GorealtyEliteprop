import { readdirSync } from 'node:fs';
import D from './lib/listings.js';

/* old static-site addresses (cinq-by-raghava.html, apartments.html ...) keep working: they redirect to the new ones */
const brochureSlugs = (() => {
  try {
    return readdirSync('./content/projects').filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
  } catch {
    return [];
  }
})();
export const oldPages = [...new Set(['about', 'apartments', 'villas', ...Object.values(D.pages), ...brochureSlugs])];

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['**.run.app', '**.googleusercontent.com', '**.google.com', 'localhost', '127.0.0.1'],
  pageExtensions: ['live.js', 'js'],
  output: 'standalone',
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...oldPages.map(p => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
  },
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
