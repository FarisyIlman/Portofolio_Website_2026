import { ABOUT, EXPERIENCES, PROFILE, PROJECTS, UI, type Lang } from '../data/content.ts';
import type { SearchDoc } from './search.ts';

/** Turns the site's content into documents the ask box can search. */
export function buildDocs(lang: Lang): SearchDoc[] {
  const ui = UI[lang];
  const { education } = ABOUT;
  return [
    ...PROJECTS.map((p, i) => ({
      id: p.slug,
      title: p.title[lang],
      href: `/${lang}/projects/${p.slug}`,
      keywords: `${p.keywords} ${p.tech.join(' ')}`,
      sentences: [p.summary[lang], ...p.solution.map((s) => s[lang])],
      // The first project is the lead one, so it also leads when a question is broad.
      boost: i === 0 ? 1.8 : p.featured ? 1.4 : 1,
    })),
    ...EXPERIENCES.map((e) => ({
      id: e.id,
      title: `${e.role[lang]}, ${e.org}`,
      href: `/${lang}#${e.id}`,
      keywords: e.keywords,
      sentences: e.points.map((p) => p[lang]),
    })),
    {
      id: 'education',
      title: ui.docs.education,
      href: `/${lang}#about`,
      keywords: 'education gpa itenas semester graduate lulus mahasiswa student',
      sentences: [`${education.degree[lang]}, ${education.school[lang]}. ${education.gpa[lang]}.`],
    },
    {
      id: 'plans',
      title: ui.docs.plans,
      href: `/${lang}#about`,
      keywords: 'plan career karier karir mlops master s2 engineer',
      sentences: ABOUT.plans.map((p) => p[lang]),
    },
    {
      id: 'contact',
      title: ui.docs.contact,
      href: `/${lang}#contact`,
      keywords: `contact email hire hiring rekrut linkedin ${PROFILE.email}`,
      sentences: [ui.contact.body],
    },
  ];
}
