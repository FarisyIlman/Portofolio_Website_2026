'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import photo from '@/public/farisy.jpg';
import type { Dictionary } from '@/data/content';
import { search, type SearchDoc } from '@/lib/search';

interface Props {
  ui: Dictionary['ask'];
  docs: SearchDoc[];
  email: string;
}

/** A small conversation. The answers are sentences from this site, found by lib/search.ts. */
export function AskBox({ ui, docs, email }: Props) {
  const [draft, setDraft] = useState('');
  // Opens with a question already answered, so the page explains itself.
  const [question, setQuestion] = useState(ui.suggestions[0]);
  const hits = search(question, docs);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setQuestion(text.trim());
    setDraft('');
  };

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-line bg-panel">
      <div className="flex items-center gap-4 px-6 pt-6 md:px-9 md:pt-8">
        <Image src={photo} alt="" sizes="56px" className="size-14 rounded-full object-cover" />
        <div>
          <h2 className="text-xl md:text-2xl">{ui.label}</h2>
          <p className="text-[0.95rem] leading-snug text-soft">{ui.note}</p>
        </div>
      </div>

      {/* Reserves room for a typical answer so the page below doesn't jump. */}
      <div role="region" aria-live="polite" aria-label={ui.results} className="min-h-80 px-6 py-7 md:px-9">
        <div key={question} className="flex flex-col items-start gap-3">
          <p className="bubble max-w-[85%] self-end rounded-3xl rounded-br-md bg-accent px-5 py-3 text-on-accent [overflow-wrap:anywhere]">{question}</p>
          {hits.map((hit, i) => (
            <div key={hit.id} className="bubble max-w-[92%] rounded-3xl rounded-bl-md bg-sage px-5 py-3 md:max-w-[80%]" style={{ animationDelay: `${0.2 + i * 0.18}s` }}>
              <p>{hit.sentence}</p>
              <Link href={hit.href} className="link mt-1 inline-block py-0.5 text-[0.95rem] font-semibold text-accent">{hit.title}</Link>
            </div>
          ))}
          {hits.length === 0 && (
            <div className="bubble max-w-[92%] rounded-3xl rounded-bl-md bg-peach px-5 py-3 md:max-w-[80%]" style={{ animationDelay: '0.2s' }}>
              <p className="font-semibold">{ui.emptyTitle}</p>
              <p>{ui.emptyBody} <a className="link" href={`mailto:${email}`}>{email}</a>.</p>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line px-4 py-5 md:px-9 md:py-6">
        <ul className="flex flex-wrap gap-2">
          {ui.suggestions.filter((s) => s !== question).map((s) => (
            <li key={s}>
              <button type="button" onClick={() => ask(s)} className="min-h-11 rounded-full bg-mist px-4 text-left text-[0.95rem] hover:bg-marker hover:text-on-marker">{s}</button>
            </li>
          ))}
        </ul>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
          className="mt-4 flex items-center rounded-full border border-line bg-paper pl-5 pr-1.5 focus-within:border-accent focus-within:outline-2 focus-within:outline-accent"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label={ui.label}
            placeholder={ui.placeholder}
            autoComplete="off"
            enterKeyHint="send"
            maxLength={200}
            id="ask"
            className="h-14 min-w-0 flex-1 bg-transparent outline-none placeholder:text-soft"
          />
          <button type="submit" aria-label={ui.button} title={ui.button} className="grid size-11 place-items-center rounded-full bg-accent text-on-accent">
            <ArrowUp className="size-5" aria-hidden />
          </button>
        </form>
      </div>
    </div>
  );
}
