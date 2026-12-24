import { TechLogo } from './Logo';
import { SkillPicker } from './SkillPicker';
import { SKILL_GROUPS, UI, evidenceFor, type Lang } from '@/data/content';

export function Skills({ lang }: { lang: Lang }) {
  const ui = UI[lang].skills;
  const groups = SKILL_GROUPS.map((g) => ({
    title: g.title[lang],
    skills: g.skills.map((name) => ({
      name,
      logo: <TechLogo name={name} className="size-5" />,
      evidence: evidenceFor(name).map((e) => ({ label: e.label[lang], href: e.href.startsWith('http') ? e.href : `/${lang}${e.href}` })),
    })),
  }));
  return (
    <section id="skills" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title max-w-[26ch]">{ui.title}. <span className="text-soft">{ui.lead}</span></h2>
        <SkillPicker groups={groups} usedIn={ui.usedIn} />
      </div>
    </section>
  );
}
