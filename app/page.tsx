// app/page.tsx
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Education } from '@/components/sections/Education';
import { Work } from '@/components/sections/Work';
import { Experience } from '@/components/sections/Experience';
import { Vision } from '@/components/sections/Vision';
import { Ambitions } from '@/components/sections/Ambitions';
import { Footer } from '@/components/shared/Footer';

// Navbar and <main> already live in app/layout.tsx — rendering them again here
// caused a duplicate fixed nav, duplicate scroll listeners, and an invalid nested <main>.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Work />
      <Experience />
      <Vision />
      <Ambitions />
      <Footer />
    </>
  );
}