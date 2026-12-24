import { OrgLogo, TechLogo } from './Logo';
import { RolesChart } from './RolesChart';
import { EXPERIENCES, UI, type Lang } from '@/data/content';

export function Experience({ lang }: { lang: Lang }) {
  const ui = UI[lang].experience;
  const date = (ym: string) =>
    new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${ym}-01`));
  const period = (e: { start: string; end: string }) => `${date(e.start)} ${ui.to} ${date(e.end)}`;
  const work = EXPERIENCES.filter((e) => e.kind === 'work');
  const campus = EXPERIENCES.filter((e) => e.kind === 'organization');

  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title max-w-[26ch]">{ui.title}. <span className="text-soft">{ui.lead}</span></h2>

        <div className="mt-10">
          <RolesChart
            roles={EXPERIENCES.map((e) => ({ id: e.id, title: e.role[lang], org: e.org, start: e.start, period: period(e) }))}
            until={EXPERIENCES.map((e) => e.end).sort().at(-1) ?? ''}
            lang={lang}
            ui={{ title: ui.chart, all: ui.all, range: ui.range }}
          />
        </div>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[5fr_6fr]">
          {work.map((e) => (
            <article key={e.id} id={e.id} className="scroll-mt-8 rounded-3xl bg-sage p-7 md:p-9 lg:sticky lg:top-24">
              <OrgLogo src={e.logo} fills={e.logoFills} initials={e.initials} className="size-16" />
              <h3 className="mt-5 text-2xl md:text-3xl">{e.role[lang]}</h3>
              <p className="mt-1 text-lg font-semibold text-accent">{e.org}</p>
              <p className="text-soft">{period(e)}</p>
              <ul className="mt-6 space-y-3">
                {e.points.map((p) => <li key={p.en}>{p[lang]}</li>)}
              </ul>
              {e.tech && (
                <ul className="mt-7 flex flex-wrap gap-2">
                  {e.tech.map((t) => <li key={t} className="flex items-center gap-2 rounded-full bg-panel px-3 py-1.5 text-[0.95rem]"><TechLogo name={t} className="size-4" />{t}</li>)}
                </ul>
              )}
            </article>
          ))}

          <div className="rounded-3xl border border-line bg-panel px-5 pb-2 pt-7 md:px-8">
            <h3 className="text-2xl">{ui.campus}</h3>
            <ol className="mt-3 divide-y divide-line">
              {campus.map((e) => (
                <li key={e.id} id={e.id} className="flex scroll-mt-8 gap-4 py-5">
                  <OrgLogo src={e.logo} fills={e.logoFills} initials={e.initials} />
                  <div>
                    <h4 className="font-semibold leading-snug">{e.role[lang]}</h4>
                    <p className="text-[0.95rem] text-soft">{e.org}, {period(e)}</p>
                    {e.points.map((p) => <p key={p.en} className="mt-1.5">{p[lang]}</p>)}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
