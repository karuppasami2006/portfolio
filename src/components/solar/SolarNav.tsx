import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Menu, Orbit, X } from 'lucide-react';
import { PLANET_STOPS, PlanetId } from '../../data/solarverseData';

interface SolarNavProps {
  activePlanetId: PlanetId;
  scrollProgress: number;
  is3DActive: boolean;
  onNavigatePlanet: (id: PlanetId) => void;
  onToggle3D: () => void;
}

export const SolarNav: React.FC<SolarNavProps> = ({
  activePlanetId,
  scrollProgress,
  is3DActive,
  onNavigatePlanet,
  onToggle3D,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentPlanet =
    PLANET_STOPS.find((p) => p.id === activePlanetId) ?? PLANET_STOPS[0];

  const handleSelect = (id: PlanetId) => {
    setMobileOpen(false);
    onNavigatePlanet(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Solarverse Navigation"
        className="solar-glass mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-white/15 px-3.5 shadow-cosmic-glow sm:px-5"
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelect('sun')}
          className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-tight text-white sm:text-base"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFD43B] to-[#FF8C42] text-[#080D25] shadow-solar-glow">
            <Orbit className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            SOLAR<span className="text-[#FFD43B]">VERSE</span>
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {PLANET_STOPS.map((stop) => {
            const isActive = stop.id === activePlanetId;
            return (
              <li key={stop.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(stop.id)}
                  className={`relative rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider transition-colors ${
                    isActive ? 'text-[#080D25]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="solarActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${stop.accent}, ${stop.secondaryAccent})`,
                      }}
                    />
                  )}
                  {stop.navLabel}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggle3D}
            title={is3DActive ? 'Switch to Simplified 2D View' : 'Enter 3D Solar System'}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#36E0D0]"
          >
            <Compass className="h-3.5 w-3.5 text-[#36E0D0]" aria-hidden="true" />
            <span className="hidden sm:inline">
              {is3DActive ? 'Simplified' : '3D Journey'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Thin Cosmic Progress Bar */}
      <div className="mx-auto mt-1.5 h-1 max-w-6xl overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-150"
          style={{
            width: `${Math.max(4, scrollProgress * 100)}%`,
            background: `linear-gradient(90deg, #FFD43B, ${currentPlanet.accent}, #36E0D0)`,
          }}
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="solar-glass mx-auto mt-2 max-w-6xl rounded-2xl border border-white/15 p-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {PLANET_STOPS.map((stop) => {
                const isActive = stop.id === activePlanetId;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => handleSelect(stop.id)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                      isActive
                        ? 'border-white/50 bg-white/20 text-white'
                        : 'border-white/10 bg-white/5 text-white/80'
                    }`}
                  >
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: stop.accent }}
                    />
                    {stop.planetName} · {stop.navLabel}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
