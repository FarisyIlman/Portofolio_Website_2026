'use client';

import { useState, type ReactNode } from 'react';

interface Props {
  label: string;
  tabs: { id: string; label: string }[];
  rows: { id: string; category: string; content: ReactNode }[];
}

/** A watchlist of projects with category filters. */
export function ProjectList({ label, tabs, rows }: Props) {
  const [picked, setPicked] = useState('all');
  const count = (id: string) => rows.filter((r) => id === 'all' || r.category === id).length;
  return (
    <>
      <div role="group" aria-label={label} className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={picked === t.id}
            onClick={() => setPicked(t.id)}
            className="min-h-11 rounded-full border border-line px-5 text-left transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-on-accent"
          >
            {t.label} <span className="ml-1 tabular-nums opacity-70">{count(t.id)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-5 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-panel">
        {rows.map((r) => (
          <li key={r.id} hidden={picked !== 'all' && r.category !== picked}>{r.content}</li>
        ))}
      </ul>
    </>
  );
}
