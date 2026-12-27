import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto max-w-2xl rounded-3xl border border-indigo-200/80 bg-white/80 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur-xl sm:p-10">
          {siteConfig.isAvailableForFreelance && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700"
            >
              <Sparkles className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
              OPEN TO FREELANCE PROJECTS
            </motion.div>
          )}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-sky-600"
          >
            HEY, I&apos;M KARUPPASAMI_S
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl"
          >
            I BUILD THINGS FOR THE{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-rose-500 bg-clip-text text-transparent">
              DIGITAL WORLD.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            I&apos;m a Web Developer who enjoys transforming ideas into beautiful,
            responsive and functional digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-transform hover:scale-[1.03]"
            >
              EXPLORE MY WORK
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-rose-300 bg-rose-50 px-6 py-3 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-100"
            >
              LET&apos;S COLLABORATE
            </a>
          </motion.div>

          <div className="mt-8 flex items-center gap-3 border-t border-indigo-100 pt-5 text-xs font-medium text-slate-500">
            <ArrowDown className="h-4 w-4 animate-bounce text-indigo-600" aria-hidden="true" />
            <span>Scroll to explore the interactive 3D world</span>
          </div>
        </div>
      </div>
    </section>
  );
};
