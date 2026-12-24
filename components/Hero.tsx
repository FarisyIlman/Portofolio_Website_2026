import { AskBox } from './AskBox';
import { PROFILE, UI, type Lang } from '@/data/content';
import { buildDocs } from '@/lib/docs';

export function Hero({ lang }: { lang: Lang }) {
  const { hero, ask } = UI[lang];
  return (
    <section className="wrap pb-20 pt-12 md:pb-28 md:pt-20">
      <h1 className={`leading-[0.98] tracking-[-0.04em] ${lang === 'id' ? 'max-w-[26ch] text-[clamp(2.5rem,6vw,4.75rem)]' : 'max-w-[17ch] text-[clamp(2.75rem,8vw,6.5rem)]'}`}>{hero.title}</h1>
      <div className="mt-10 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="max-w-[36ch] text-xl leading-snug">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PROFILE.cv} download="Farisy_Ilman_Syarif_CV.pdf" className="btn btn-solid">{hero.cv}</a>
            <a href="#projects" className="btn btn-line">{hero.projects}</a>
          </div>
        </div>
        <AskBox ui={ask} docs={buildDocs(lang)} email={PROFILE.email} />
      </div>
    </section>
  );
}
