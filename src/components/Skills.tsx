import React from 'react';
import { motion } from 'framer-motion';
import { chamberSkills } from '../three/scenes/SkillChamber';
import { skillCategories } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface SkillsProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

export const Skills: React.FC<SkillsProps> = ({ selectedSkill, onSelectSkill }) => {
  const activeDetail = chamberSkills.find((s) => s.name === selectedSkill);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-sky-200/80 bg-white/82 p-6 shadow-xl shadow-sky-500/10 backdrop-blur-xl sm:p-10">
          <SectionHeader
            eyebrow="Scene 03 · The Skill Chamber"
            title="Holographic Tech Arsenal"
            accentWord="Arsenal"
            description="Click any floating panel in the 3D scene or select a technology below to inspect its role."
          />

          <div className="mb-8 flex flex-wrap gap-2">
            {chamberSkills.map((skill) => {
              const isSelected = selectedSkill === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => onSelectSkill(skill.name)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'border-indigo-200 bg-indigo-50/70 text-slate-700 hover:border-sky-400 hover:bg-white'
                  }`}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>

          {activeDetail && (
            <motion.div
              key={activeDetail.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 rounded-2xl border border-sky-200 bg-sky-50/80 p-4 text-sm text-slate-800"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700">
                {activeDetail.category} ·{' '}
              </span>
              <span className="font-semibold text-slate-900">{activeDetail.name}:</span>{' '}
              <span className="text-slate-600">{activeDetail.detail}</span>
            </motion.div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-indigo-100 bg-slate-50/80 p-5"
              >
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {category.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">{category.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm"
                    >
                      {skill.name}
                      {skill.level && (
                        <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600">
                          {skill.level}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
