import { SITE_URL } from '@/lib/seo';
import { projectSlugs } from '@/lib/projects';
import { seoCollectionSlugs } from '@/lib/seoCollections';

export default function sitemap() {
  const now = new Date();
  const staticRoutes = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/apartments`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_URL}/villas`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ];

  const corridorRoutes = seoCollectionSlugs().map(slug => ({
    url: `${SITE_URL}/hyderabad/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const projectRoutes = projectSlugs().map(slug => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: slug === 'cinq-by-raghava' || slug === 'prestige-beverly-hills' || slug === 'prestige-clairemont' ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...corridorRoutes, ...projectRoutes];
}
