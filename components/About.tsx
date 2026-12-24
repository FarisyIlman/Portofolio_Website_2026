import Image from 'next/image';
import photo from '@/public/farisy.jpg';
import { ABOUT, UI, type Lang } from '@/data/content';

export function About({ lang }: { lang: Lang }) {
  const ui = UI[lang].about;
  const { education, story, plans } = ABOUT;
  const [opening, ...rest] = story;

  return (
    <section id="about" className="border-t border-line bg-panel py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[4fr_7fr] lg:gap-20">
        {/* The same box and label the thesis demo draws around people. */}
        <figure className="w-full max-w-xs self-start pt-9 lg:sticky lg:top-28 lg:max-w-none">
          <div className="relative border-[3px] border-ink">
            <span className="absolute -left-[3px] bottom-full rounded-t-md bg-marker px-3 py-1 font-bold text-on-marker">Farisy</span>
            <Image src={photo} alt={ui.photo} sizes="(min-width: 1024px) 26rem, 20rem" placeholder="blur" className="block w-full" />
          </div>
        </figure>

        <div className="min-w-0">
          <h2 className="section-title">{ui.title}</h2>
          <p className="mt-8 font-display text-2xl leading-snug tracking-tight md:text-3xl md:leading-snug">{opening[lang]}</p>
          <div className="mt-6 max-w-[62ch] space-y-5">
            {rest.map((p) => <p key={p.en}>{p[lang]}</p>)}
          </div>

          <div className="mt-14 grid gap-12 sm:grid-cols-2">
            <div>
              <h3 className="text-2xl">{ui.education}</h3>
              <p className="mt-4 font-bold">{education.degree[lang]}</p>
              <p>{education.school[lang]}</p>
              <p className="mt-2">{education.gpa[lang]}</p>
              <p className="text-soft">{education.period[lang]}</p>
            </div>
            <div>
              <h3 className="text-2xl">{ui.plans}</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-bold">
                {plans.map((p) => <li key={p.en} className="pl-1">{p[lang]}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
