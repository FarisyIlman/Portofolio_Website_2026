'use client';

import { useState } from 'react';

interface Role { id: string; title: string; org: string; start: string; period: string }
interface Props {
  roles: Role[];
  /** Last month on the chart, YYYY-MM. */
  until: string;
  lang: string;
  ui: { title: string; all: string; range: string };
}

const month = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1;

/** Roles taken on over time, read like a price chart. Every point is one real entry from the experience list. */
export function RolesChart({ roles, until, lang, ui }: Props) {
  const points = [...roles].sort((a, b) => a.start.localeCompare(b.start)).map((r, i) => ({ ...r, at: month(r.start), total: i + 1 }));
  const [range, setRange] = useState('all');
  const [pickedId, setPickedId] = useState(points[points.length - 1].id);

  const inRange = (year: string) => points.filter((p) => year === 'all' || p.start.startsWith(year));
  const years = [...new Set(points.map((p) => p.start.slice(0, 4)))].filter((y) => inRange(y).length > 1);
  const shown = inRange(range);
  const picked = shown.find((p) => p.id === pickedId) ?? shown[shown.length - 1];

  const from = range === 'all' ? points[0].at - 1 : Number(range) * 12 - 0.5;
  const to = range === 'all' ? month(until) + 1 : Math.min(Number(range) * 12 + 12, month(until) + 1);
  const base = shown[0].total - 1;
  const top = shown[shown.length - 1].total;
  const x = (at: number) => ((at - from) / (to - from)) * 100;
  const y = (total: number) => 88 - ((total - base) / (top - base)) * 74;

  const line = `M0 ${y(base)}${shown.map((p) => `H${x(p.at)}V${y(p.total)}`).join('')}H100`;
  const ticks = range === 'all'
    ? Array.from({ length: 10 }, (_, i) => Number(points[0].start.slice(0, 4)) + 1 + i).filter((yr) => yr * 12 < to).map((yr) => ({ at: yr * 12, label: String(yr) }))
    : [0, 3, 6, 9].map((m) => Number(range) * 12 + m).filter((at) => at < to).map((at) => ({
        at,
        label: new Intl.DateTimeFormat(lang, { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2024, at % 12, 1))),
      }));

  return (
    <div className="rounded-3xl border border-line bg-panel p-5 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
        <div className="min-h-32 min-w-0 flex-1 basis-72" aria-live="polite">
          <p className="text-soft">{ui.title}</p>
          <p className="text-4xl font-bold tabular-nums tracking-tight md:text-5xl">{picked.total}</p>
          <p className="mt-2 font-semibold text-accent">{picked.title}</p>
          <p className="text-[0.95rem] text-soft">{picked.org}, {picked.period}</p>
        </div>
        <div role="group" aria-label={ui.range} className="flex rounded-full bg-paper p-1">
          {['all', ...years].map((r) => (
            <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className="min-h-10 rounded-full px-3 sm:px-4 text-soft aria-pressed:bg-panel aria-pressed:font-semibold aria-pressed:text-ink">
              {r === 'all' ? ui.all : r}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-4 h-56 md:h-72">
        <svg key={range} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="roles-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--accent)" stopOpacity=".28" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[14, 51, 88].map((v) => <path key={v} d={`M0 ${v}H100`} stroke="var(--line)" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />)}
          <path d={`${line}V88H0Z`} fill="url(#roles-fill)" />
          <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={`M${x(picked.at)} ${y(picked.total)}V88`} stroke="var(--soft)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
        </svg>
        {shown.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-label={`${p.total}. ${p.title}, ${p.org}, ${p.period}`}
            aria-pressed={p.id === picked.id}
            onClick={() => setPickedId(p.id)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setPickedId(p.id)}
            className="group absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            style={{ left: `${x(p.at)}%`, top: `${y(p.total)}%` }}
          >
            <span className="size-3 rounded-full border-2 border-accent bg-panel transition-transform group-aria-pressed:scale-150 group-aria-pressed:bg-accent" />
          </button>
        ))}
        {ticks.map((t) => <span key={t.label} aria-hidden className="absolute bottom-0 -translate-x-1/2 text-sm text-soft" style={{ left: `${x(t.at)}%` }}>{t.label}</span>)}
      </div>
    </div>
  );
}
