import { CopyEmail } from './CopyEmail';
import { BackScene, FrontHill } from './Landscape';
import { LookAround } from './LookAround';
import { TechLogo } from './Logo';
import { PROFILE, UI, type Lang } from '@/data/content';

/** The page always ends at night over Bandung. */
export function Contact({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  return (
    <footer id="contact" data-theme="dark" className="text-ink">
      <LookAround className="sky relative overflow-hidden max-lg:pb-16">
      <div className="absolute inset-x-0 bottom-0 h-80 md:h-[26rem]"><BackScene /></div>
      <div className="wrap relative pb-72 pt-20 text-center md:pb-96 md:pt-28">
        <h2 className="mx-auto max-w-[20ch] text-[clamp(2rem,4.6vw,3.5rem)]">{ui.contact.title}</h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-lg text-soft">{ui.contact.body}</p>
        <a href={`mailto:${PROFILE.email}`} className="link mt-8 inline-block break-all text-xl font-semibold md:text-2xl">{PROFILE.email}</a>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CopyEmail email={PROFILE.email} ui={ui.contact} />
          <a className="btn btn-line" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn btn-line" href={PROFILE.github} target="_blank" rel="noopener noreferrer"><TechLogo name="GitHub" className="size-5" />GitHub</a>
          <a className="btn btn-line" href={PROFILE.cv} download="Farisy_Ilman_Syarif_CV.pdf">{ui.hero.cv}</a>
        </div>
      </div>
      <FrontHill className="h-24 md:h-40" />
      </LookAround>
    </footer>
  );
}
