import { notFound } from 'next/navigation';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Experience } from '@/components/Experience';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { isLang } from '@/data/content';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <Hero lang={lang} />
      <Projects lang={lang} />
      <Experience lang={lang} />
      <About lang={lang} />
      <Skills lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
