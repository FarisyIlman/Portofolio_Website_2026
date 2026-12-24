'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Dictionary, Lang } from '@/data/content';

const SECTIONS = ['projects', 'experience', 'about', 'skills', 'contact'] as const;

export function Header({ lang, ui }: { lang: Lang; ui: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const other: Lang = lang === 'en' ? 'id' : 'en';

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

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

  const iconButton = 'grid size-11 place-items-center rounded-lg hover:bg-panel';
  const links = SECTIONS.map((id) => (
    <Link key={id} href={`/${lang}#${id}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 hover:bg-panel">
      {ui.nav[id]}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center gap-2">
        <Link href={`/${lang}`} className="mr-auto font-display text-xl font-bold tracking-tight">
          Farisy Ilman
        </Link>
        <nav aria-label={ui.menu} className="hidden lg:flex">{links}</nav>
        <Link
          href={pathname.replace(/^\/[^/]+/, `/${other}`)}
          hrefLang={other}
          lang={other}
          aria-label={ui.otherLang}
          title={ui.otherLang}
          className={`${iconButton} font-bold uppercase`}
        >
          {other}
        </Link>
        <button type="button" onClick={switchTheme} aria-label={ui.theme} title={ui.theme} className={iconButton}>
          <Moon className="size-5 dark:hidden" aria-hidden />
          <Sun className="hidden size-5 dark:block" aria-hidden />
        </button>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={ui.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`${iconButton} lg:hidden`}
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label={ui.menu} hidden={!open} className="border-t border-line lg:hidden">
        <div className="wrap flex flex-col py-4 font-display text-2xl font-bold [&>a]:-mx-3">{links}</div>
      </nav>
    </header>
  );
}
