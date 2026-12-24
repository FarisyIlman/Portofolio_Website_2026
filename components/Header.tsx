'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Dictionary, Lang } from '@/data/content';

const SECTIONS = ['projects', 'experience', 'about', 'skills'] as const;

export function Header({ lang, ui, mark }: { lang: Lang; ui: Dictionary; mark: ReactNode }) {
  const pathname = usePathname();
  const other: Lang = lang === 'en' ? 'id' : 'en';

  const switchTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private mode: the choice simply lasts until the page is closed.
    }
  };

  const round = 'grid size-11 place-items-center rounded-full hover:bg-sage';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-1">
        <Link href={`/${lang}`} className="mr-auto flex items-center gap-2.5 whitespace-nowrap font-bold sm:text-lg tracking-tight lg:mr-6">
          {mark}
          Farisy Ilman
        </Link>
        <nav aria-label={ui.menu} className="mr-auto hidden lg:flex">
          {SECTIONS.map((id) => (
            <Link key={id} href={`/${lang}#${id}`} className="rounded-full px-3.5 py-2 hover:bg-sage">{ui.nav[id]}</Link>
          ))}
        </nav>
        <Link href={pathname.replace(/^\/[^/]+/, `/${other}`)} hrefLang={other} lang={other} aria-label={ui.otherLang} title={ui.otherLang} className={`${round} font-semibold uppercase`}>
          {other}
        </Link>
        <button type="button" onClick={switchTheme} aria-label={ui.theme} title={ui.theme} className={round}>
          <Moon className="size-5 dark:hidden" aria-hidden />
          <Sun className="hidden size-5 dark:block" aria-hidden />
        </button>
        <Link href={`/${lang}#contact`} className="btn btn-solid ml-1 !min-h-10 !px-4 sm:!px-5">{ui.nav.contact}</Link>
      </div>
    </header>
  );
}
