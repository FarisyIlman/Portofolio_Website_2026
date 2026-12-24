import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { fontClasses } from '../fonts';
import { Header } from '@/components/Header';
import { TabBar } from '@/components/TabBar';
import { Mark } from '@/components/Logo';
import { ThemeScript } from '@/components/ThemeScript';
import { LANGS, PROFILE, UI, isLang } from '@/data/content';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f7f5' },
    { media: '(prefers-color-scheme: dark)', color: '#101615' },
  ],
};

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { title, description } = UI[lang].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: '%s | Farisy Ilman' },
    description,
    alternates: { canonical: `/${lang}`, languages: { en: '/en', id: '/id', 'x-default': '/en' } },
    openGraph: { title, description, url: `/${lang}`, type: 'website', siteName: 'Farisy Ilman', locale: lang === 'id' ? 'id_ID' : 'en_US' },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const ui = UI[lang];

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    url: SITE_URL,
    email: PROFILE.email,
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Institut Teknologi Nasional Bandung' },
    knowsAbout: ['Deep learning', 'Computer vision', 'Web development'],
    sameAs: [PROFILE.github, PROFILE.linkedin],
  };

  return (
    <html lang={lang} className={fontClasses} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a href="#content" className="btn btn-solid fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
          {ui.skip}
        </a>
        <Header lang={lang} ui={ui} mark={<Mark />} />
        <main id="content">{children}</main>
        <TabBar lang={lang} ui={ui} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
