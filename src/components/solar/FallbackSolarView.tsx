import React from 'react';
import { PLANET_STOPS, PlanetId } from '../../data/solarverseData';
import { siteConfig } from '../../config/siteConfig';
import { PlanetPanelContent } from './PlanetPanelContent';

interface FallbackSolarViewProps {
  selectedSkill: string | null;
  onSelectSkill: (name: string) => void;
  onSelectProjectId: (id: string) => void;
  onNavigatePlanet: (id: PlanetId) => void;
}

/**
 * Accessible, colourful 2D scrolling Solarverse fallback for low-spec devices,
 * reduced-motion preferences, or visitors selecting "Simplified".
 */
export const FallbackSolarView: React.FC<FallbackSolarViewProps> = ({
  selectedSkill,
  onSelectSkill,
  onSelectProjectId,
  onNavigatePlanet,
}) => {
  const year = new Date().getFullYear();

  return (
    <div className="solar-stars-bg relative min-h-screen bg-[#080D25] pb-16 pt-24">
      <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
        {PLANET_STOPS.map((stop) => (
          <section
            key={stop.id}
            id={`planet-${stop.id}`}
            className="solar-glass rounded-3xl border border-white/15 p-6 shadow-cosmic-glow sm:p-8"
            style={{
              boxShadow: `0 0 40px -14px ${stop.accent}55`,
            }}
          >
            <PlanetPanelContent
              planetId={stop.id}
              selectedSkill={selectedSkill}
              onSelectSkill={onSelectSkill}
              onSelectProjectId={onSelectProjectId}
              onNavigatePlanet={onNavigatePlanet}
            />
          </section>
        ))}

        <footer className="border-t border-white/10 pt-8 text-center text-xs text-white/65">
          <p>
            &copy; {year} {siteConfig.brandName} · SOLARVERSE. Designed with creativity. Built with purpose.
          </p>
        </footer>
      </div>
    </div>
  );
};
