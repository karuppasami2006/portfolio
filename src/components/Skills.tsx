import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="border-b border-[#232A2E]/70 bg-[#0B0D0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies & Capabilities"
          description="Practical tools and technologies I use to design, build, and ship responsive web and interactive experiences."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl border border-[#232A2E] bg-[#171C1F] p-6 transition-colors duration-300 hover:border-[#30393E]"
            >
              <div className="mb-5">
                <h3 className="font-display text-lg font-semibold text-[#F5F7F5]">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-[#A0AAA5]">{category.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#232A2E] bg-[#121619] px-3.5 py-2 text-sm transition-colors hover:border-[#B7F34A]/40"
                  >
                    <span className="font-medium text-[#F5F7F5]">{skill.name}</span>
                    {skill.level && (
                      <span className="rounded-md bg-[#B7F34A]/10 px-2 py-0.5 text-[11px] font-medium text-[#B7F34A]">
                        {skill.level}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
