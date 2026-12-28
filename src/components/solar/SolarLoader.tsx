import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Orbit } from 'lucide-react';

interface SolarLoaderProps {
  onSkip: () => void;
}

/**
 * Lightweight, colourful Solarverse loading screen.
 * Auto-finishes quickly so visitors never wait on an infinite loader.
 */
export const SolarLoader: React.FC<SolarLoaderProps> = ({ onSkip }) => {
  const [progress, setProgress] = useState(14);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 24);
      });
    }, 95);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 760);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          aria-label="Loading Solarverse"
          className="solar-stars-bg fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#080D25] px-6 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFD43B]/40 bg-[#FFD43B]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD43B]">
            <Orbit className="h-4 w-4 animate-spin" style={{ animationDuration: '6s' }} />
            Solarverse
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Launching Into Karuppasami_S&apos;s Universe
          </h2>
          <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#FFD43B] via-[#FF654F] to-[#35B8FF]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.14 }}
            />
          </div>
          <p className="mt-2 font-mono text-xs text-white/70">{progress}%</p>
          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onSkip();
            }}
            className="mt-6 text-xs font-semibold text-[#36E0D0] underline-offset-4 hover:underline"
          >
            Open Simplified View
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
