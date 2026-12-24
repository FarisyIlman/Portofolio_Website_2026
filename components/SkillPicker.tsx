'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';

interface Props {
  groups: { title: string; skills: { name: string; logo: ReactNode; evidence: { label: string; href: string }[] }[] }[];
  usedIn: string;
}

/** Pick a skill, see where it was used. */
export function SkillPicker({ groups, usedIn }: Props) {
  const [picked, setPicked] = useState(groups[0].skills[0].name);
  const current = groups.flatMap((g) => g.skills).find((s) => s.name === picked);

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
      <div className="space-y-9">
        {groups.map((g) => (
          <div key={g.title} role="group" aria-label={g.title}>
            <h3 className="text-lg">{g.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.skills.map(({ name, logo }) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={picked === name}
                  onClick={() => setPicked(name)}
                  className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-panel px-4 text-[0.95rem] transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-sage"
                >
                  {logo}
                  {name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div aria-live="polite" className="max-lg:order-first max-lg:sticky max-lg:top-[4.5rem] max-lg:z-10 self-start rounded-3xl bg-sage p-6 md:p-8 lg:sticky lg:top-24">
        <div className="flex items-center gap-4">
          <span className="[&>svg]:size-8">{current?.logo}</span>
          <div>
            <p className="leading-tight text-soft">{usedIn}</p>
            <p className="text-2xl font-semibold leading-tight tracking-tight">{picked}</p>
          </div>
        </div>
        <ul key={picked} className="mt-4 flex flex-wrap gap-x-6 gap-y-2 lg:flex-col">
          {current?.evidence.map((e, i) => (
            <li key={e.href} className="bubble" style={{ animationDelay: `${i * 0.07}s` }}>
              {e.href.startsWith('http') ? (
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 font-semibold text-accent">
                  {e.label}<ArrowUpRight className="size-4" aria-hidden /><span className="sr-only">(GitHub)</span>
                </a>
              ) : (
                <Link href={e.href} className="link font-semibold text-accent">{e.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
