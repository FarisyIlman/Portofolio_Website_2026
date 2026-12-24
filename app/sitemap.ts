import type { MetadataRoute } from 'next';
import { LANGS, PROJECTS } from '@/data/content';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...PROJECTS.map((p) => `/projects/${p.slug}`)].flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
