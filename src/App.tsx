import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PLANET_STOPS, PlanetId } from './data/solarverseData';
import { usePerformanceMode } from './hooks/usePerformanceMode';
import { FallbackSolarView } from './components/solar/FallbackSolarView';
import { PlanetPanelContent } from './components/solar/PlanetPanelContent';
import { ProjectModal } from './components/solar/ProjectModal';
import { SolarLoader } from './components/solar/SolarLoader';
import { SolarNav } from './components/solar/SolarNav';

const SolarSystemScene = lazy(() =>
  import('./solar/SolarSystemScene').then((m) => ({ default: m.SolarSystemScene }))
);

export function App() {
  const { mode, skipCinematic, setSkipCinematic } = usePerformanceMode();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>('React.js');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const scrollProgressRef = useRef(0);

  const is3DActive = mode !== 'fallback-2d';
  const activePlanet = PLANET_STOPS[activeIndex] ?? PLANET_STOPS[0];

  // Track scroll progress across the 7 planetary destinations
  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const t = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = t;
      setScrollProgress(t);

      const nearest = Math.round(t * (PLANET_STOPS.length - 1));
      setActiveIndex(Math.min(PLANET_STOPS.length - 1, Math.max(0, nearest)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [is3DActive]);

  const navigateToPlanet = useCallback(
    (id: PlanetId) => {
      const idx = PLANET_STOPS.findIndex((p) => p.id === id);
      if (idx === -1) return;

      if (!is3DActive) {
        document.getElementById(`planet-${id}`)?.scrollIntoView({ behavior: 'smooth' });
        setActiveIndex(idx);
        return;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = PLANET_STOPS[idx].stopProgress * maxScroll;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [is3DActive]
  );

  // Keyboard navigation between planets (ArrowDown/ArrowRight = next, ArrowUp/ArrowLeft = prev)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProjectId) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        const next = Math.min(PLANET_STOPS.length - 1, activeIndex + 1);
        if (next !== activeIndex) {
          e.preventDefault();
          navigateToPlanet(PLANET_STOPS[next].id);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        const prev = Math.max(0, activeIndex - 1);
        if (prev !== activeIndex) {
          e.preventDefault();
          navigateToPlanet(PLANET_STOPS[prev].id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, navigateToPlanet, selectedProjectId]);

  // Determine whether camera is currently docked at a planet or warping through a Droste portal
  const distToNearest = Math.abs(
    scrollProgress * (PLANET_STOPS.length - 1) - activeIndex
  );
  const isWarping = is3DActive && distToNearest > 0.24;

  // Alternate panel placement left/right on desktop to sit harmoniously beside each 3D planet
  const alignRight = activeIndex % 2 === 1;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080D25] text-white">
        <SolarLoader onSkip={() => setSkipCinematic(true)} />

        <SolarNav
          activePlanetId={activePlanet.id}
          scrollProgress={scrollProgress}
          is3DActive={is3DActive}
          onNavigatePlanet={navigateToPlanet}
          onToggle3D={() => setSkipCinematic(!skipCinematic)}
        />

        {is3DActive ? (
          <>
            {/* Fixed Interactive 3D Solar System Canvas */}
            <Suspense
              fallback={
                <div className="solar-stars-bg fixed inset-0 z-0 bg-[#080D25]" />
              }
            >
              <SolarSystemScene
                mode={mode}
                scrollProgressRef={scrollProgressRef}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
                onSelectProjectId={setSelectedProjectId}
              />
            </Suspense>

            {/* Invisible Scrollable Journey Track (drives camera forward & backward) */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-0 w-full"
              style={{ height: `${PLANET_STOPS.length * 100}vh` }}
            />

            {/* Warp Portal Transition Indicator */}
            <AnimatePresence>
              {isWarping && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="pointer-events-none fixed inset-x-0 bottom-20 z-30 flex justify-center px-4"
                >
                  <div className="solar-glass rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFD43B]">
                    Entering {activePlanet.portalStyle} → {activePlanet.planetName}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Docked Planet Observatory Content Panel */}
            <div className="pointer-events-none fixed inset-0 z-20 flex items-end justify-center px-3 pb-20 pt-24 sm:px-6 lg:items-center lg:pb-16">
              <div
                className={`flex w-full max-w-6xl ${
                  alignRight ? 'lg:justify-end' : 'lg:justify-start'
                }`}
              >
                {!isWarping && (
                  <motion.div
                    key={activePlanet.id}
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className="solar-glass panel-scroll pointer-events-auto max-h-[68vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/20 p-5 shadow-cosmic-glow sm:p-7 lg:max-h-[76vh]"
                    style={{
                      boxShadow: `0 0 42px -12px ${activePlanet.accent}55`,
                    }}
                  >
                    <PlanetPanelContent
                      planetId={activePlanet.id}
                      selectedSkill={selectedSkill}
                      onSelectSkill={setSelectedSkill}
                      onSelectProjectId={setSelectedProjectId}
                      onNavigatePlanet={navigateToPlanet}
                    />
                  </motion.div>
                )}
              </div>
            </div>

            {/* Bottom Planet Destination HUD (Prev / Current / Next) */}
            <div className="pointer-events-none fixed inset-x-0 bottom-3 z-30 px-3 sm:px-6">
              <div className="solar-glass pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-3 rounded-full border border-white/15 px-3 py-1.5 shadow-lg">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() =>
                    navigateToPlanet(PLANET_STOPS[Math.max(0, activeIndex - 1)].id)
                  }
                  aria-label="Previous planet"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-[#FFD43B] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="text-center">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
                    {activeIndex + 1} / {PLANET_STOPS.length} · {activePlanet.stationTitle}
                  </p>
                  <p
                    className="font-display text-xs font-bold tracking-wider"
                    style={{ color: activePlanet.accent }}
                  >
                    {activePlanet.planetName} — {activePlanet.navLabel}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={activeIndex === PLANET_STOPS.length - 1}
                  onClick={() =>
                    navigateToPlanet(
                      PLANET_STOPS[Math.min(PLANET_STOPS.length - 1, activeIndex + 1)].id
                    )
                  }
                  aria-label="Next planet"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-[#36E0D0] disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <FallbackSolarView
            selectedSkill={selectedSkill}
            onSelectSkill={setSelectedSkill}
            onSelectProjectId={setSelectedProjectId}
            onNavigatePlanet={navigateToPlanet}
          />
        )}

        <ProjectModal
          projectId={selectedProjectId}
          onClose={() => setSelectedProjectId(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
