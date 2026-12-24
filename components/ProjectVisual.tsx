import Image from 'next/image';
import { BellRing, Bot, CalendarClock, FileText, HeartPulse, House, Map, Mic, ScanEye, ShieldCheck, Sprout, Table2, type LucideIcon } from 'lucide-react';
import { Plane } from './Landscape';
import { TechLogo } from './Logo';
import { ReidDemo } from './ReidDemo';
import lifePlan from '@/public/projects/life-plan.png';
import { UI, type Lang, type Project } from '@/data/content';

const LOOKS: Record<string, { icon: LucideIcon; tint: string }> = {
  'person-reidentification': { icon: ScanEye, tint: 'bg-sage' },
  'ft-transformer-tabular': { icon: Table2, tint: 'bg-lilac' },
  'ptdi-governance-module': { icon: FileText, tint: 'bg-mist' },
  'ptdi-whistleblowing-portal': { icon: ShieldCheck, tint: 'bg-mist' },
  'indonesian-speech-recognition': { icon: Mic, tint: 'bg-peach' },
  'mindmate-stress-chatbot': { icon: HeartPulse, tint: 'bg-lilac' },
  'wazuh-telegram-alerts': { icon: BellRing, tint: 'bg-sage' },
  'smart-home-app': { icon: House, tint: 'bg-peach' },
  'solveria-task-scheduler': { icon: CalendarClock, tint: 'bg-peach' },
  'hydroponics-monitor': { icon: Sprout, tint: 'bg-sage' },
  'life-plan': { icon: Map, tint: 'bg-mist' },
  'esp32-robot-chassis': { icon: Bot, tint: 'bg-lilac' },
};
const look = (slug: string) => LOOKS[slug] ?? { icon: FileText, tint: 'bg-sage' };

export function ProjectIcon({ slug }: { slug: string }) {
  const { icon: Icon, tint } = look(slug);
  return <span aria-hidden className={`grid size-12 place-items-center rounded-2xl ${tint}`}><Icon className="size-6 text-accent" strokeWidth={1.8} /></span>;
}

/** The picture for a project: a demo, measured results, a real screenshot, or a drawing with its tools. */
export function ProjectVisual({ project, lang, compact = false }: { project: Project; lang: Lang; compact?: boolean }) {
  if (project.slug === 'person-reidentification') return <ReidDemo ui={UI[lang].reid} />;
  if (project.metrics) return <Accuracy project={project} lang={lang} compact={compact} />;
  if (project.slug === 'ptdi-governance-module') return <PlaneAndPapers />;
  if (project.slug === 'life-plan') {
    return (
      <Image
        src={lifePlan}
        alt={UI[lang].project.lifePlanShot}
        sizes={compact ? '26rem' : '56rem'}
        className={compact ? 'w-full bg-[#0f1119] object-contain' : 'max-w-4xl rounded-3xl border border-line max-xl:w-full'}
      />
    );
  }
  return <Cover project={project} />;
}

const SPOTS = ['left-[9%] top-[16%] -rotate-12', 'right-[10%] top-[14%] rotate-12', 'left-[15%] bottom-[13%] rotate-6', 'right-[14%] bottom-[15%] -rotate-6'];

/** The project's symbol surrounded by the logos of what it is built with. */
function Cover({ project }: { project: Project }) {
  const { icon: Icon, tint } = look(project.slug);
  return (
    <div aria-hidden className={`relative grid h-72 max-w-2xl place-items-center overflow-hidden rounded-3xl ${tint}`}>
      <span className="grid size-28 place-items-center rounded-[2rem] bg-accent text-on-accent"><Icon className="size-14" strokeWidth={1.5} /></span>
      {project.tech.slice(0, 4).map((t, i) => (
        <span key={t} className={`absolute grid size-16 place-items-center rounded-2xl bg-panel ${SPOTS[i]}`}><TechLogo name={t} className="size-8" /></span>
      ))}
    </div>
  );
}

function Accuracy({ project, lang, compact }: { project: Project; lang: Lang; compact: boolean }) {
  const format = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-GB', { minimumFractionDigits: 1 });
  return (
    <figure className="flex min-h-80 flex-col justify-between gap-3 rounded-3xl bg-lilac p-5">
      <figcaption className="text-soft">{UI[lang].project.accuracy}</figcaption>
      <dl className={compact ? 'space-y-2.5' : 'space-y-4'}>
        {project.metrics?.map((m) => (
          <div key={m.label}>
            <dt className="flex items-baseline justify-between gap-x-3">
              <span><span className="font-semibold">{m.label}</span> {!compact && <span className="text-[0.95rem] text-soft">{m.note[lang]}</span>}</span>
              <span className="font-semibold tabular-nums">{format.format(m.value)}%</span>
            </dt>
            <dd aria-hidden className="mt-1.5 h-3 overflow-hidden rounded-full bg-panel">
              <span className="block h-full rounded-full bg-accent" style={{ width: `${m.value}%` }} />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** A drawing on purpose: real screens need the company's permission. */
function PlaneAndPapers() {
  return (
    <svg viewBox="0 0 480 320" className="scene min-h-80 w-full flex-1 rounded-3xl bg-panel" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="480" height="320" fill="var(--scene)" />
      <circle cx="376" cy="86" r="34" fill="var(--sun)" />
      <path d="M0 320v-64l90-46 70 30 96-58 80 52 60-26 84 44v68z" fill="var(--scene-far)" />
      <g fill="var(--cloud)" opacity=".75">
        <path d="M40 96a16 16 0 0 1 30-10 22 22 0 0 1 42 4 14 14 0 0 1 8 26H44a10 10 0 0 1-4-20z" />
        <path d="M330 176a14 14 0 0 1 26-8 20 20 0 0 1 38 3 12 12 0 0 1 6 23h-66a9 9 0 0 1-4-18z" />
      </g>
      <g transform="translate(112 108) rotate(-6) scale(1.35)"><Plane /></g>
      {[[70, 236, -10], [196, 250, 5], [322, 238, -4]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect width="86" height="110" rx="8" fill="var(--panel)" />
          <rect x="14" y="16" width="36" height="8" rx="4" fill="var(--accent)" />
          <path d="M16 40h54M16 54h48M16 68h54" stroke="var(--line)" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}
