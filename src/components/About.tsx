import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Sparkles } from 'lucide-react';
import { aboutHighlights, aboutParagraphs, HighlightItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<HighlightItem['icon'], React.FC<{ className?: string }>> = {
  sparkles: Sparkles,
  code: Code2,
  cpu: Cpu,
};

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-indigo-200/80 bg-white/82 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur-xl sm:p-10">
          <SectionHeader
            eyebrow="Scene 02 · The Portal"
            title="A Little About Me"
            accentWord="About Me"
            description="Final-year B.Tech IT student and independent web developer crafting responsive, creative digital experiences."
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              {aboutParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="text-base leading-relaxed text-slate-600 sm:text-[17px]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="grid gap-4 self-start lg:col-span-5">
              {aboutHighlights.map((item, idx) => {
                const Icon = iconMap[item.icon];
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 transition-all hover:border-sky-300 hover:bg-white"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
