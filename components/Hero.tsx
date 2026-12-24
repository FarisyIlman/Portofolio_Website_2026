import Image from 'next/image';
import { BriefcaseBusiness, FolderKanban, House, MessageCircleQuestion, Sparkles } from 'lucide-react';
import { AskBox } from './AskBox';
import { OrgLogo, TechLogo } from './Logo';
import photo from '@/public/farisy.jpg';
import lifePlan from '@/public/projects/life-plan.png';
import { ABOUT, PROFILE, UI, type Lang } from '@/data/content';
import { buildDocs } from '@/lib/docs';

const TOOLS = ['Python', 'PyTorch', 'YOLOv8', 'Laravel', 'PHP', 'Next.js', 'TypeScript', 'PostgreSQL', 'ESP32', 'Flutter'];

export function Hero({ lang }: { lang: Lang }) {
  const { hero, ask } = UI[lang];
  return (
    <>
      <section id="home" className="overflow-hidden">
        <div className="wrap grid items-center gap-x-10 gap-y-14 pb-14 pt-10 lg:grid-cols-[5fr_6fr] lg:pb-20 lg:pt-16">
          <div>
            <h1 className="text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.13] tracking-[-0.022em]">
              {hero.greeting} <span className="block text-soft">{hero.title}</span>
            </h1>
            <p className="mt-5 max-w-[38ch] text-lg md:text-xl md:leading-relaxed">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PROFILE.cv} download="Farisy_Ilman_Syarif_CV.pdf" className="btn btn-solid">{hero.cv}</a>
              <a href="#projects" className="btn btn-line">{hero.projects}</a>
            </div>
          </div>
          <Preview lang={lang} />
        </div>

        <div className="wrap">
          <div className="flex flex-col gap-x-10 gap-y-5 border-y border-line py-6 lg:flex-row lg:items-center">
            <h2 className="shrink-0 text-base font-medium tracking-normal text-soft">{hero.tools}</h2>
            <ul className="grid flex-1 grid-cols-5 gap-x-4 gap-y-5 lg:flex lg:justify-between">
              {TOOLS.map((t) => (
                <li key={t} title={t} className="grid place-items-center">
                  <TechLogo name={t} className="size-7" />
                  <span className="sr-only">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="ask-me" className="wrap pt-16 md:pt-24">
        <AskBox ui={ask} docs={buildDocs(lang)} email={PROFILE.email} />
      </section>
    </>
  );
}

/** The profile as an app: a phone in front of a real project screenshot. */
function Preview({ lang }: { lang: Lang }) {
  const { hero, ask, project } = UI[lang];
  const rows = [
    { logo: <OrgLogo src="/logos/ptdi.png" initials="PTDI" className="size-10" />, name: 'PTDI', note: hero.internship, value: '2026' },
    { logo: <OrgLogo src="/logos/itenas.svg" initials="ITENAS" className="size-10" />, name: 'ITENAS Bandung', note: ABOUT.education.degree[lang], value: lang === 'id' ? '3,67' : '3.67' },
    { logo: <span className="grid size-10 place-items-center rounded-2xl bg-mist"><TechLogo name="YOLOv8" className="size-5" /></span>, name: 'Person Re-ID', note: hero.thesis, value: UI[lang].projects.inProgress },
  ];
  return (
    <div className="relative mx-auto h-[35rem] w-full max-w-[36rem]">
      <div role="img" aria-label={hero.preview} className="absolute inset-0">
        <div className="rise absolute right-0 top-10 hidden w-[92%] overflow-hidden rounded-2xl border border-line bg-panel sm:block">
          <div className="flex h-9 items-center gap-1.5 px-4">
            {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-line" />)}
            <span className="ml-3 h-5 flex-1 rounded-full bg-paper" />
          </div>
          <div className="h-[21rem] bg-[#0f1119] pl-[47%]">
            <Image src={lifePlan} alt="" priority sizes="20rem" className="block w-full" />
          </div>
        </div>

        <div className="rise absolute left-1/2 top-0 w-[17.5rem] -translate-x-1/2 overflow-hidden rounded-[2.6rem] border-[7px] border-[#0a0f0e] bg-paper [animation-delay:.12s] sm:left-2 sm:translate-x-0">
          <Image src={photo} alt="" priority sizes="18rem" className="block h-52 w-full object-cover object-[50%_22%]" />
          <div className="relative -mt-6 rounded-t-3xl bg-paper px-4 pt-4">
            <p className="text-xl font-bold tracking-tight">Farisy Ilman</p>
            <p className="text-sm font-semibold text-accent">{hero.status}</p>
            <ul className="mt-3 divide-y divide-line">
              {rows.map((r) => (
                <li key={r.name} className="flex items-center gap-3 py-2.5 leading-tight">
                  {r.logo}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.82rem] font-semibold">{r.name}</span>
                    <span className="block truncate text-xs text-soft">{r.note}</span>
                  </span>
                  <span className="text-[0.82rem] font-semibold text-accent">{r.value}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-line px-3 pb-5 pt-3 text-soft">
              <House className="size-5 text-accent" /><FolderKanban className="size-5" /><BriefcaseBusiness className="size-5" /><Sparkles className="size-5" />
            </div>
          </div>
        </div>

        <div className="rise absolute bottom-8 right-0 hidden w-52 rounded-2xl border border-line bg-panel p-4 [animation-delay:.24s] sm:block md:right-4">
          <div className="flex items-center gap-2">
            <TechLogo name="PyTorch" className="size-5" />
            <span className="text-sm font-semibold">FT-Transformer</span>
          </div>
          <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight">{lang === 'id' ? '98,8%' : '98.8%'}</p>
          <p className="text-xs text-soft">Breast Cancer, {project.accuracyShort}</p>
        </div>
      </div>

      <a href="#ask-me" className="rise absolute right-4 top-[17.5rem] hidden items-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-on-accent [animation-delay:.36s] sm:flex">
        <MessageCircleQuestion className="size-5" aria-hidden />
        {ask.label}
      </a>
    </div>
  );
}
