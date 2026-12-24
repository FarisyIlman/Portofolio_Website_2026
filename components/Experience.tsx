import { EXPERIENCES, UI, type Experience as Entry, type Lang } from '@/data/content';

const month = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const FIRST = Math.min(...EXPERIENCES.map((e) => month(e.start)));
const LAST = Math.max(...EXPERIENCES.map((e) => month(e.end))) + 1;
const percent = (months: number) => `${((months - FIRST) / (LAST - FIRST)) * 100}%`;
/** Every January inside the range, to read the bars against. */
const YEARS = Array.from({ length: Math.floor((LAST - 1) / 12) - Math.floor(FIRST / 12) }, (_, i) => Math.floor(FIRST / 12) + i + 1);

export function Experience({ lang }: { lang: Lang }) {
  const ui = UI[lang].experience;
  const date = (ym: string) =>
    new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${ym}-01`));

  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">{ui.title}</h2>
        <p className="mt-4 text-xl text-soft">{ui.lead}</p>

        <div aria-hidden className="mt-14 hidden lg:grid lg:grid-cols-[7fr_5fr] lg:gap-14">
          <div className="relative col-start-2 h-7 text-base text-soft">
            {YEARS.map((y) => (
              <span key={y} className="absolute -translate-x-1/2" style={{ left: percent(y * 12) }}>{y}</span>
            ))}
          </div>
        </div>

        <ol className="mt-10 lg:mt-0">
          {EXPERIENCES.map((e) => (
            <Row key={e.id} entry={e} lang={lang} period={`${date(e.start)} ${ui.to} ${date(e.end)}`} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Row({ entry, lang, period }: { entry: Entry; lang: Lang; period: string }) {
  const isWork = entry.kind === 'work';
  return (
    <li id={entry.id} className="grid scroll-mt-4 gap-x-14 border-t border-line lg:grid-cols-[7fr_5fr]">
      <div className={isWork ? 'py-8 lg:py-10' : 'py-6'}>
        <h3 className={isWork ? 'text-3xl md:text-4xl' : 'text-xl'}>{entry.role[lang]}</h3>
        <p className="mt-1.5 text-soft">
          <span className="font-bold text-ink">{entry.org}</span>, {period}
        </p>
        {isWork ? (
          <ul className="mt-5 max-w-[62ch] list-disc space-y-2 pl-5 marker:text-soft">
            {entry.points.map((p) => <li key={p.en}>{p[lang]}</li>)}
          </ul>
        ) : (
          entry.points.map((p) => <p key={p.en} className="mt-2 max-w-[62ch]">{p[lang]}</p>)
        )}
      </div>
      {/* The same period drawn on a shared time scale, so overlaps are visible. */}
      <div aria-hidden className="relative mb-6 h-3 lg:mb-0 lg:h-auto">
        {YEARS.map((y) => <span key={y} className="absolute inset-y-0 border-l border-line" style={{ left: percent(y * 12) }} />)}
        <span
          className={`bar-draw absolute top-0 h-full rounded-md lg:top-1/2 lg:h-7 lg:-mt-3.5 ${isWork ? 'bg-ink' : 'bg-soft/55'}`}
          style={{ left: percent(month(entry.start)), width: `calc(${percent(month(entry.end) + 1)} - ${percent(month(entry.start))})` }}
        />
      </div>
    </li>
  );
}
