import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { heroTechStack } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#232A2E]/70 bg-[#0B0D0F] pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pt-24"
    >
      {/* Subtle Animated Background */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.16, 0.24, 0.16],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#B7F34A]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0D0F] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Identity & CTA */}
          <div className="lg:col-span-7">
            {siteConfig.isAvailableForFreelance && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#B7F34A]/30 bg-[#121619]/90 px-3.5 py-1.5 text-xs font-medium text-[#F5F7F5]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B7F34A] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B7F34A]" />
                </span>
                Open to Freelance Projects
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#F5F7F5] sm:text-5xl lg:text-[3.5rem]"
            >
              Building Digital Experiences That{' '}
              <span className="bg-gradient-to-r from-[#B7F34A] to-[#E2FCA8] bg-clip-text text-transparent">
                Make an Impact.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0AAA5] sm:text-lg"
            >
              I&apos;m <span className="font-medium text-[#F5F7F5]">Karuppasami_S</span>, a Web
              Developer passionate about creating modern websites, interactive interfaces and
              meaningful digital experiences.
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#B7F34A] px-6 py-3 text-sm font-semibold text-[#0B0D0F] shadow-glow-sm transition-all hover:bg-[#C8F86E] hover:shadow-glow"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#30393E] bg-[#121619] px-6 py-3 text-sm font-semibold text-[#F5F7F5] transition-colors hover:border-[#B7F34A]/50 hover:bg-[#171C1F]"
              >
                Let&apos;s Work Together
              </a>
            </motion.div>

            {/* Small Technology Stack Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-10 border-t border-[#232A2E] pt-6"
            >
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#A0AAA5]">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {heroTechStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#232A2E] bg-[#121619] px-3 py-1 text-xs font-medium text-[#A0AAA5] transition-colors hover:border-[#30393E] hover:text-[#F5F7F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Decorative Abstract Developer-Themed Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-[#232A2E] bg-[#121619]/90 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              {/* Top Window Bar */}
              <div className="mb-5 flex items-center justify-between border-b border-[#232A2E] pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#30393E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#30393E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B7F34A]/80" />
                </div>
                <span className="font-mono text-[11px] text-[#A0AAA5]">
                  developer.config.ts
                </span>
              </div>

              {/* Code-Inspired Architecture Block */}
              <div className="space-y-2.5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="text-[#A0AAA5]">
                  <span className="text-[#B7F34A]">const</span>{' '}
                  <span className="text-[#F5F7F5]">developer</span> = {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-[#A0AAA5]">name:</span>{' '}
                  <span className="text-[#E2FCA8]">&apos;Karuppasami_S&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#A0AAA5]">role:</span>{' '}
                  <span className="text-[#E2FCA8]">&apos;Web Developer&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[#A0AAA5]">tagline:</span>{' '}
                  <span className="text-[#E2FCA8]">
                    &apos;{siteConfig.tagline}&apos;
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-[#A0AAA5]">focus:</span> [
                  <span className="text-[#F5F7F5]">&apos;React&apos;</span>,{' '}
                  <span className="text-[#F5F7F5]">&apos;Responsive UI&apos;</span>,{' '}
                  <span className="text-[#F5F7F5]">&apos;AI Workflow&apos;</span>],
                </div>
                <div className="text-[#A0AAA5]">{'};'}</div>
              </div>

              {/* Mini Pillar Cards */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-[#232A2E] pt-5">
                <div className="rounded-xl border border-[#232A2E] bg-[#171C1F] p-3">
                  <Code2 className="mb-2 h-4 w-4 text-[#B7F34A]" aria-hidden="true" />
                  <p className="text-xs font-semibold text-[#F5F7F5]">Clean UI</p>
                  <p className="mt-0.5 text-[11px] text-[#A0AAA5]">Responsive</p>
                </div>
                <div className="rounded-xl border border-[#232A2E] bg-[#171C1F] p-3">
                  <Layers className="mb-2 h-4 w-4 text-[#B7F34A]" aria-hidden="true" />
                  <p className="text-xs font-semibold text-[#F5F7F5]">Full Stack</p>
                  <p className="mt-0.5 text-[11px] text-[#A0AAA5]">Concept to Live</p>
                </div>
                <div className="rounded-xl border border-[#232A2E] bg-[#171C1F] p-3">
                  <Sparkles className="mb-2 h-4 w-4 text-[#B7F34A]" aria-hidden="true" />
                  <p className="text-xs font-semibold text-[#F5F7F5]">AI-Assisted</p>
                  <p className="mt-0.5 text-[11px] text-[#A0AAA5]">Human-Directed</p>
                </div>
              </div>

              {/* Subtle Status Bar */}
              <div className="mt-4 flex items-center justify-between rounded-lg bg-[#0B0D0F]/80 px-3 py-2 text-[11px] text-[#A0AAA5]">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-[#B7F34A]" aria-hidden="true" />
                  Creative direction + modern execution
                </span>
                <span className="font-mono text-[#B7F34A]">ready</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Scroll-Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-14 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-[#A0AAA5] transition-colors hover:text-[#B7F34A]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#232A2E] bg-[#121619] group-hover:border-[#B7F34A]/50"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
