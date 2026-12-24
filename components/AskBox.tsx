'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Dictionary } from '@/data/content';
import { search, type SearchDoc } from '@/lib/search';

interface Props {
  ui: Dictionary['ask'];
  docs: SearchDoc[];
  email: string;
}

export function AskBox({ ui, docs, email }: Props) {
  // Opens with a question already answered, so the page explains itself.
  const [draft, setDraft] = useState('');
  const [question, setQuestion] = useState(ui.suggestions[0]);
  const hits = search(question, docs);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setDraft(text);
    setQuestion(text);
  };

  return (
    <div className="min-w-0">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <label htmlFor="ask" className="font-display text-2xl font-bold tracking-tight">{ui.label}</label>
        <div className="mt-3 flex rounded-xl border-2 border-ink bg-panel focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-ink">
          <input
            id="ask"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={ui.placeholder}
            autoComplete="off"
            enterKeyHint="search"
            maxLength={200}
            className="h-16 min-w-0 flex-1 bg-transparent px-5 text-lg outline-none placeholder:text-soft md:text-xl"
          />
          <button type="submit" className="m-1.5 rounded-lg bg-ink px-6 font-bold text-paper hover:opacity-85">{ui.button}</button>
        </div>
      </form>

      <ul className="mt-4 flex flex-wrap gap-2">
        {ui.suggestions.map((s) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => ask(s)}
              aria-pressed={question === s}
              className="min-h-11 rounded-full border border-line px-4 text-left hover:border-ink aria-pressed:border-ink aria-pressed:bg-panel aria-pressed:font-bold"
            >
              {s}
            </button>
          </li>
        ))}
      </ul>

      {/* Reserves room for a typical answer so the page below doesn't jump. */}
      <div aria-live="polite" aria-label={ui.results} role="region" className="mt-8 min-h-[24rem] sm:min-h-[19rem]">
        {hits.length > 0 ? (
          <ol key={question} className="space-y-6">
            {hits.map((hit, i) => (
              <li key={hit.id}>
                <p className="text-lg leading-relaxed md:text-xl md:leading-relaxed">
                  <span className="marked" style={{ animationDelay: `${0.15 + i * 0.45}s` }}>{hit.sentence}</span>
                </p>
                <Link href={hit.href} className="link mt-1.5 inline-block text-soft">{hit.title}</Link>
              </li>
            ))}
          </ol>
        ) : (
          <div>
            <p className="font-display text-2xl font-bold">{ui.emptyTitle}</p>
            <p className="mt-2 text-soft">
              {ui.emptyBody} <a className="link text-ink" href={`mailto:${email}`}>{email}</a>.
            </p>
          </div>
        )}
        <p className="mt-6 text-base text-soft">{ui.note}</p>
      </div>
    </div>
  );
}
