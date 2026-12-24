import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contact } from '@/components/Contact';
import { TechLogo } from '@/components/Logo';
import { ProjectVisual } from '@/components/ProjectVisual';
import { PROJECTS, UI, isLang } from '@/data/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

type Props = PageProps<'/[lang]/projects/[slug]'>;

async function load(params: Props['params']) {
  const { lang, slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (!isLang(lang) || index < 0) notFound();
  return { lang, project: PROJECTS[index], next: PROJECTS[(index + 1) % PROJECTS.length] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, project } = await load(params);
  const path = `/projects/${project.slug}`;
  const title = project.title[lang];
  const description = project.summary[lang];
  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { en: `/en${path}`, id: `/id${path}`, 'x-default': `/en${path}` } },
    openGraph: { title, description, url: `/${lang}${path}`, type: 'article', images: [`/${lang}/opengraph-image`] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, project, next } = await load(params);
  const ui = UI[lang];
  const { live, source } = project.links ?? {};

  return (
    <>
      <article className="wrap pb-24 pt-10">
        <Link href={`/${lang}#projects`} className="link text-soft">{ui.projects.back}</Link>
        <h1 className="mt-6 max-w-[22ch] text-[clamp(2.1rem,4.8vw,3.5rem)]">{project.title[lang]}</h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">{project.plain[lang]}</p>

        <div className="mt-14 empty:hidden [&>figure]:min-h-0 [&>svg]:h-auto [&>svg]:max-w-2xl"><ProjectVisual project={project} lang={lang} /></div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[7fr_4fr] lg:gap-20">
          <div className="max-w-[62ch] space-y-12">
            <section>
              <h2 className="text-2xl">{ui.project.problem}</h2>
              <p className="mt-4">{project.problem[lang]}</p>
            </section>
            <section>
              <h2 className="text-2xl">{project.inProgress ? ui.project.approach : ui.project.solution}</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-soft">
                {project.solution.map((s) => <li key={s.en}>{s[lang]}</li>)}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl">{ui.project.result}</h2>
              <p className="mt-4"><span className={project.inProgress ? '' : 'marked'}>{project.result[lang]}</span></p>
            </section>
          </div>

          <aside className="space-y-8 self-start rounded-3xl bg-sage p-7">
            <dl className="space-y-6">
              <div>
                <dt className="text-soft">{ui.project.role}</dt>
                <dd className="font-semibold">{project.role[lang]}</dd>
              </div>
              <div>
                <dt className="text-soft">{ui.project.tech}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.tech.map((t) => <span key={t} className="flex items-center gap-2 rounded-full bg-panel px-3 py-1.5 text-[0.95rem]"><TechLogo name={t} className="size-4" />{t}</span>)}
                </dd>
              </div>
              {project.officialTitle && (
                <div>
                  <dt className="text-soft">{ui.project.official}</dt>
                  <dd lang="id">{project.officialTitle}</dd>
                </div>
              )}
            </dl>
            {(live || source) && (
              <div className="flex flex-wrap gap-3">
                {live && <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{ui.project.live}</a>}
                {source && <a href={source} target="_blank" rel="noopener noreferrer" className="btn btn-line">{ui.project.source}</a>}
              </div>
            )}
          </aside>
        </div>

        <nav className="mt-20 rounded-3xl bg-panel p-8">
          <p className="text-soft">{ui.projects.next}</p>
          <Link href={`/${lang}/projects/${next.slug}`} className="mt-2 inline-block text-2xl font-semibold tracking-tight hover:underline md:text-3xl">
            {next.title[lang]}
          </Link>
        </nav>
      </article>
      <Contact lang={lang} />
    </>
  );
}
