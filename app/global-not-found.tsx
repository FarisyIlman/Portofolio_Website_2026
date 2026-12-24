import type { Metadata } from 'next';
import './globals.css';
import { fontClasses } from './fonts';
import { ThemeScript } from '@/components/ThemeScript';
import { LANGS, UI } from '@/data/content';

export const metadata: Metadata = { title: '404 | Farisy Ilman' };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <main className="wrap grid min-h-dvh content-center gap-16 md:grid-cols-2">
          {LANGS.map((lang) => (
            <section key={lang} lang={lang}>
              <h1 className="text-4xl">{UI[lang].notFound.title}</h1>
              <p className="mt-4 text-soft">{UI[lang].notFound.body}</p>
              {/* A plain anchor: this page lives outside the app's root layout. */}
              <a className="btn btn-solid mt-8" href={`/${lang}`}>{UI[lang].notFound.home}</a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
