'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BriefcaseBusiness, FolderKanban, House, Sparkles, UserRound } from 'lucide-react';
import type { Dictionary, Lang } from '@/data/content';

const TABS = [
  { id: 'home', icon: House },
  { id: 'projects', icon: FolderKanban },
  { id: 'experience', icon: BriefcaseBusiness },
  { id: 'about', icon: UserRound },
  { id: 'skills', icon: Sparkles },
] as const;

/** App-style navigation at the bottom of small screens. */
export function TabBar({ lang, ui }: { lang: Lang; ui: Dictionary }) {
  const pathname = usePathname();
  const onHome = pathname === `/${lang}`;
  const [visible, setVisible] = useState('home');

  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const { id } of TABS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [onHome]);

  const active = onHome ? visible : 'projects';
  return (
    <nav aria-label={ui.menu} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-panel/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
        {TABS.map(({ id, icon: Icon }) => (
          <li key={id}>
            <Link
              href={`/${lang}#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className="grid h-full place-items-center content-center gap-0.5 text-[0.72rem] text-soft aria-[current]:font-semibold aria-[current]:text-accent"
            >
              <Icon className="size-5" aria-hidden />
              {id === 'home' ? ui.home : ui.nav[id]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
