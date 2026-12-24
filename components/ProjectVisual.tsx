import { ReidDemo } from './ReidDemo';
import { UI, type Lang, type Project } from '@/data/content';

/** The picture for a project: a demo, its measured results, or a drawing. Null when there is nothing real to show. */
export function ProjectVisual({ project, lang }: { project: Project; lang: Lang }) {
  if (project.slug === 'person-reidentification') return <ReidDemo ui={UI[lang].reid} />;
  if (project.metrics) return <Accuracy project={project} lang={lang} />;
  if (project.slug === 'ptdi-governance-module') return <DocumentViewer />;
  return null;
}

function Accuracy({ project, lang }: { project: Project; lang: Lang }) {
  const format = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-GB', { minimumFractionDigits: 1 });
  return (
    <figure className="flex min-h-80 flex-1 flex-col justify-between gap-6 rounded-2xl bg-paper p-6 md:p-8">
      <figcaption className="text-soft">{UI[lang].project.accuracy}</figcaption>
      <dl className="space-y-4">
        {project.metrics?.map((m) => (
          <div key={m.label}>
            <dt className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-bold">{m.label}</span>
              <span className="text-base text-soft">{m.note[lang]}</span>
            </dt>
            <dd className="mt-1 flex items-center gap-3">
              <span className="h-6 flex-1 rounded-r-md bg-line/50">
                <span className="bar-draw block h-full rounded-r-md bg-marker" style={{ width: `${m.value}%` }} />
              </span>
              <span className="w-16 text-right font-display text-xl font-bold tabular-nums">{format.format(m.value)}%</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** A drawing of the document viewer. Abstract on purpose: real screens need the company's permission. */
function DocumentViewer() {
  const lines = [92, 100, 84, 96, 60];
  return (
    <div aria-hidden className="grid min-h-80 flex-1 grid-cols-[1fr_1.7fr] gap-4 overflow-hidden rounded-2xl bg-paper p-6 pb-0 md:p-8 md:pb-0">
      <div className="space-y-3">
        {[80, 64, 72, 56].map((w, i) => (
          <div key={w} className={`flex h-11 items-center rounded-lg px-3 ${i === 1 ? 'bg-ink' : 'border border-line'}`}>
            <span className={`h-2 rounded-full ${i === 1 ? 'bg-paper' : 'bg-line'}`} style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
      <div className="rounded-t-lg border-2 border-b-0 border-ink bg-panel p-5">
        <span className="block h-4 w-3/5 rounded-full bg-ink" />
        <div className="mt-6 space-y-3">
          {[...lines, ...lines].map((w, i) => (
            <span key={i} className={`block h-2 rounded-full ${i === 5 ? 'mb-3 mt-7' : ''} bg-line`} style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
