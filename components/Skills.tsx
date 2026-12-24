import Link from 'next/link';
import { Fragment } from 'react';
import { OTHER_SKILLS, SKILL_GROUPS, UI, evidenceFor, type Lang } from '@/data/content';

export function Skills({ lang }: { lang: Lang }) {
  const ui = UI[lang].skills;
  return (
    <section id="skills" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">{ui.title}</h2>
        <p className="mt-4 text-xl text-soft">{ui.lead}</p>
        <div className="mt-14 grid gap-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title.en}>
              <h3 className="text-2xl">{group.title[lang]}</h3>
              <dl className="mt-5 space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill}>
                    <dt className="font-bold">{skill}</dt>
                    <dd className="text-soft">
                      {evidenceFor(skill).map((e, i) => (
                        <Fragment key={e.href}>
                          {i > 0 && ', '}
                          <Link href={`/${lang}${e.href}`} className="link">{e.label[lang]}</Link>
                        </Fragment>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-[70ch] text-soft">{ui.other} {OTHER_SKILLS}.</p>
      </div>
    </section>
  );
}
