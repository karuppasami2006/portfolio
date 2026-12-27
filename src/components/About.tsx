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
    <section
      id="about"
      className="border-b border-[#232A2E]/70 bg-[#121619] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="A Little About Me"
          description="Independent web developer combining creative direction, modern frontend engineering, and AI-assisted workflows."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-7"
          >
            {aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#A0AAA5] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Three Highlight Cards */}
          <div className="grid gap-4 lg:col-span-5">
            {aboutHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-[#232A2E] bg-[#171C1F] p-5 transition-all duration-300 hover:border-[#B7F34A]/40 hover:shadow-glow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#232A2E] bg-[#121619] text-[#B7F34A] transition-colors group-hover:border-[#B7F34A]/40">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F5F7F5]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A0AAA5]">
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
    </section>
  );
};
