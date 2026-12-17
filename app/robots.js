import { SITE_URL } from '@/lib/seo';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/brochures/',
          '/kit/',
          '/brochure-review.html',
          '/plan-tracer.html',
          '/plan-3d.html',
          '/walk-bake2.html',
          '/walk-bake-plan.html',
          '/cinq-iso.html',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
