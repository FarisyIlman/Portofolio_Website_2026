import { OrgLogo } from './Logo';
import { ABOUT, UI, type Lang } from '@/data/content';

export function About({ lang }: { lang: Lang }) {
  const ui = UI[lang].about;
  const { education, story, plans } = ABOUT;
  const [opening, ...rest] = story;

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          <h2 className="section-title">{ui.title}</h2>
          <p className="mt-7 text-xl leading-relaxed md:text-2xl md:leading-relaxed">{opening[lang]}</p>
          <div className="mt-6 max-w-[62ch] space-y-5">
            {rest.map((p) => <p key={p.en}>{p[lang]}</p>)}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl bg-lilac p-7 md:p-8">
            <div className="flex items-center gap-4">
              <OrgLogo src="/logos/itenas.svg" initials="ITENAS" className="size-14" />
              <h3 className="text-xl">{ui.education}</h3>
            </div>
            <p className="mt-3 font-semibold">{education.degree[lang]}, {education.gpa[lang]}</p>
            <p>{education.school[lang]}</p>
            <p className="text-soft">{education.period[lang]}</p>
          </div>
          <div className="rounded-3xl bg-peach p-7 md:p-8">
            <h3 className="text-xl">{ui.plans}</h3>
            <ol className="mt-3 list-decimal space-y-2.5 pl-5 marker:font-semibold marker:text-accent">
              {plans.map((p) => <li key={p.en} className="pl-1.5">{p[lang]}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
