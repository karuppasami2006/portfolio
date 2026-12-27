import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CinematicLoader } from './components/CinematicLoader';
import { FallbackBackdrop } from './components/FallbackBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { OtherProjects } from './components/OtherProjects';
import { Services } from './components/Services';
import { Workflow } from './components/Workflow';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { usePerformanceMode } from './hooks/usePerformanceMode';

const ShinobiScene = lazy(() =>
  import('./three/ShinobiScene').then((m) => ({ default: m.ShinobiScene }))
);

const trackedSections = ['home', 'about', 'skills', 'projects', 'services', 'contact'];

export function App() {
  const { mode, skipCinematic, setSkipCinematic } = usePerformanceMode();
  const [activeSection, setActiveSection] = useState('home');
  const [selectedSkill, setSelectedSkill] = useState<string | null>('React');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const elements = trackedSections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const is3DActive = mode !== 'fallback-2d';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#EEF6FF] text-slate-900">
        <CinematicLoader onSkip={() => setSkipCinematic(true)} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        {is3DActive ? (
          <Suspense fallback={<FallbackBackdrop />}>
            <ShinobiScene
              mode={mode}
              scrollProgressRef={scrollProgressRef}
              selectedSkill={selectedSkill}
              onSelectSkill={(skill) => setSelectedSkill(skill)}
              onSelectProjectId={(id) => setSelectedProjectId(id)}
            />
          </Suspense>
        ) : (
          <FallbackBackdrop />
        )}

        <Navbar
          activeSection={activeSection}
          is3DActive={is3DActive}
          onToggle3D={() => setSkipCinematic(!skipCinematic)}
        />

        <main id="main-content" className="pointer-events-none relative z-10">
          <Hero />
          <About />
          <Skills
            selectedSkill={selectedSkill}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
          />
          <Projects
            selectedProjectId={selectedProjectId}
            onSelectProjectId={setSelectedProjectId}
          />
          <OtherProjects />
          <Services />
          <Workflow />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
