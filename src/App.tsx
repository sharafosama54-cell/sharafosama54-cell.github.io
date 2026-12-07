import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Loader } from './components/layout/Loader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Journey } from './components/sections/Journey';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { useContent } from './content';
import { LangProvider, useLang } from './i18n/LangContext';

function Site() {
  const [ready, setReady] = useState(false);
  const { t } = useLang();
  const { site } = useContent();

  useEffect(() => {
    document.title = `${site.shortName} — ${site.role}`;
  }, [site]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          {t.skip}
        </a>
        <Loader onDone={() => setReady(true)} />
        <ScrollProgress />
        <Navbar ready={ready} />
        <main id="main">
          <Hero ready={ready} />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}
