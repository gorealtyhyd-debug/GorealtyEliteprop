/* Server-mode settings for project pages (npm run dev / build / start). The static Hostinger export (npm run build:static) leaves this file out,
   because these settings need cacheComponents, which a static export cannot use.
   An address not in the build waits for its full render instead of getting the instant shell first, so notFound() still sends a real 404.
   The route waits for the slug on purpose: every real slug is prerendered, so visitors never notice. */
export const ensureStatic = 'navigation';
export const instant = false;

export default function ProjectLayout({ children }) {
  return children;
}
