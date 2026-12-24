import Link from 'next/link';
import { ProjectVisual } from './ProjectVisual';
import { PROJECTS, UI, type Lang, type Project } from '@/data/content';

export function Projects({ lang }: { lang: Lang }) {
  const ui = UI[lang].projects;
  const [lead, ...others] = PROJECTS.filter((p) => p.featured);

  const heading = (p: Project, size: string) => (
    <>
      <h3 className={size}>
        <Link href={`/${lang}/projects/${p.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
          {p.title[lang]}
        </Link>
      </h3>
      <p className="mt-3 max-w-[58ch] text-soft">{p.summary[lang]}</p>
      <Link href={`/${lang}/projects/${p.slug}`} className="link mt-4 inline-block font-bold">
        {ui.read} {p.short[lang]}
      </Link>
    </>
  );

  return (
    <section id="projects" className="border-t border-line bg-panel py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">{ui.title}</h2>

        <article className="mt-12">
          <ProjectVisual project={lead} lang={lang} />
          <div className="mt-8">{heading(lead, 'text-3xl md:text-5xl max-w-[20ch]')}</div>
        </article>

        <div className="mt-20 grid gap-16 md:mt-28 lg:grid-cols-[7fr_5fr] lg:gap-14">
          {others.map((p) => (
            <article key={p.slug} className="flex min-w-0 flex-col">
              <ProjectVisual project={p} lang={lang} />
              <div className="mt-6">{heading(p, 'text-2xl md:text-3xl')}</div>
            </article>
          ))}
        </div>

        <h3 className="mt-24 text-3xl md:mt-32">{ui.more}</h3>
        <ul className="mt-6 border-t border-line">
          {PROJECTS.filter((p) => !p.featured).map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/${lang}/projects/${p.slug}`}
                className="group -mx-4 grid gap-x-10 gap-y-1 rounded-lg px-4 py-5 hover:bg-paper md:grid-cols-[4fr_6fr_3fr]"
              >
                <span className="font-display text-xl font-bold leading-tight tracking-tight group-hover:underline">{p.title[lang]}</span>
                <span className="text-soft">{p.summary[lang]}</span>
                <span className="text-base text-soft md:text-right">{p.tech.slice(0, 3).join(', ')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
