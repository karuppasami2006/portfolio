import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface CinematicLoaderProps {
  onSkip: () => void;
}

export const CinematicLoader: React.FC<CinematicLoaderProps> = ({ onSkip }) => {
  const [progress, setProgress] = useState(12);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 22);
      });
    }, 110);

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
          aria-label="Loading Shinobi Dimension"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF6FF] via-[#F8FAFC] to-[#FFF1F5] px-6 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
            Shinobi Dimension
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Entering Karuppasami_S&apos;s World
          </h2>

          <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-indigo-100">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-rose-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.15 }}
            />
          </div>
          <p className="mt-2 font-mono text-xs text-slate-500">{progress}%</p>

          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onSkip();
            }}
            className="mt-6 text-xs font-semibold text-indigo-600 underline-offset-4 hover:underline"
          >
            Skip to Standard View
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
