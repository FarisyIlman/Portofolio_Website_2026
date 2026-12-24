import { CopyEmail } from './CopyEmail';
import { PROFILE, UI, type Lang } from '@/data/content';

export function Contact({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  return (
    <footer id="contact" className="bg-[#17206b] text-[#f2f5fa] [--ink:#f2f5fa] [--line:#6670b5] [--paper:#17206b]">
      <div className="wrap py-20 md:py-28">
        <h2 className="max-w-[16ch] text-[clamp(2.5rem,7vw,5.5rem)]">{ui.contact.title}</h2>
        <p className="mt-6 max-w-[50ch] text-xl">{ui.contact.body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={`mailto:${PROFILE.email}`} className="link break-all font-display text-2xl font-bold tracking-tight md:text-4xl">
            {PROFILE.email}
          </a>
          <CopyEmail email={PROFILE.email} ui={ui.contact} />
        </div>
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3">
          <a className="link" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="link" href={PROFILE.cv} download="Farisy_Ilman_Syarif_CV.pdf">{ui.hero.cv}</a>
        </div>
      </div>
    </footer>
  );
}
