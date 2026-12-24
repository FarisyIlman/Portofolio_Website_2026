import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TechLogo } from './Logo';
import { ProjectList } from './ProjectList';
import { ProjectIcon, ProjectVisual } from './ProjectVisual';
import { PROJECTS, UI, type Lang, type Project } from '@/data/content';

const TILES = ['ft-transformer-tabular', 'ptdi-governance-module', 'life-plan'];

export function Projects({ lang }: { lang: Lang }) {
  const ui = UI[lang].projects;
  const lead = PROJECTS[0];
  const tiles = TILES.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter((p): p is Project => !!p);
  const tag = (p: Project) => (p.inProgress ? ui.inProgress : p.links?.live ? ui.website : p.links?.source ? ui.code : null);

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">{ui.title} <span className="text-soft">{ui.lead}</span></h2>

        <article className="mt-10 rounded-3xl border border-line bg-panel p-4 md:p-7">
          <ProjectVisual project={lead} lang={lang} />
          <div className="mt-8 grid gap-x-12 gap-y-4 px-2 pb-3 md:grid-cols-2">
            <div>
              <h3 className="text-2xl md:text-3xl">
                <Link href={`/${lang}/projects/${lead.slug}`} className="hover:text-accent">{lead.title[lang]}</Link>
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {lead.tech.map((t) => (
                  <li key={t} className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.95rem]"><TechLogo name={t} className="size-4" />{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p>{lead.plain[lang]}</p>
              <Link href={`/${lang}/projects/${lead.slug}`} className="link mt-3 inline-block font-semibold text-accent">{ui.read} {lead.short[lang]}</Link>
            </div>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tiles.map((p) => (
            <article key={p.slug} className="group relative flex flex-col rounded-3xl border border-line bg-panel p-4 transition-colors hover:border-accent md:max-lg:last:col-span-2">
              <div className="h-72 overflow-hidden rounded-2xl [&>*]:h-full [&>*]:min-h-0"><ProjectVisual project={p} lang={lang} compact /></div>
              <div className="flex flex-1 items-end gap-4 px-2 pb-2 pt-5">
                <div className="flex-1 self-start">
                  <h3 className="text-xl">
                    <Link href={`/${lang}/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{p.title[lang]}</Link>
                  </h3>
                  <p className="mt-1.5 text-[0.98rem] leading-relaxed text-soft">{p.summary[lang]}</p>
                </div>
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent"><ArrowRight className="size-5" /></span>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-16 text-2xl">{ui.more}</h3>
        <ProjectList
          label={ui.filter}
          tabs={[{ id: 'all', label: ui.all }, { id: 'ai', label: ui.ai }, { id: 'web', label: ui.web }, { id: 'hardware', label: ui.hardware }]}
          rows={PROJECTS.map((p) => ({
            id: p.slug,
            category: p.category,
            content: (
              <Link href={`/${lang}/projects/${p.slug}`} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 px-4 py-4 transition-colors hover:bg-sage md:grid-cols-[auto_1fr_9rem_8rem_auto] md:gap-x-6 md:px-6">
                <ProjectIcon slug={p.slug} />
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug">{p.title[lang]}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-snug text-soft max-md:line-clamp-2">{p.summary[lang]}</span>
                </span>
                <span className="hidden gap-3 md:flex">
                  {p.tech.slice(0, 4).map((t) => <span key={t} title={t}><TechLogo name={t} className="size-5" /></span>)}
                  <span className="sr-only">{p.tech.join(', ')}</span>
                </span>
                <span className="hidden text-right md:block">
                  {tag(p) && <span className={`rounded-full px-3 py-1 text-sm font-semibold ${p.inProgress ? 'bg-peach' : 'bg-sage text-accent'}`}>{tag(p)}</span>}
                </span>
                <ArrowRight className="size-5 text-soft" aria-hidden />
              </Link>
            ),
          }))}
        />
      </div>
    </section>
  );
}
