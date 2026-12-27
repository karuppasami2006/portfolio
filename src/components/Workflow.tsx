import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, Rocket, Terminal } from 'lucide-react';
import { workflowSteps } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const stageIcons = [Compass, Layers, Terminal, Rocket];

export const Workflow: React.FC = () => {
  return (
    <section aria-labelledby="workflow-heading" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-indigo-200/80 bg-white/82 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur-xl sm:p-10">
          <SectionHeader
            eyebrow="Development Workflow"
            title="From Idea to Launch"
            accentWord="Launch"
            description="A structured four-stage process to keep communication clear and delivery dependable."
          />

          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-indigo-500 via-sky-500 to-rose-500 lg:block"
            />

            <div className="relative space-y-6 border-l border-indigo-200 pl-6 lg:grid lg:grid-cols-4 lg:gap-5 lg:space-y-0 lg:border-l-0 lg:pl-0">
              {workflowSteps.map((item, idx) => {
                const Icon = stageIcons[idx % stageIcons.length];
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-indigo-600 bg-white lg:hidden"
                    />
                    <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-600 to-sky-500 font-mono text-sm font-bold text-white shadow-sm">
                      {item.step}
                    </div>

                    <div className="mt-4 rounded-2xl border border-indigo-100 bg-slate-50/90 p-5">
                      <div className="mb-2.5 flex items-center justify-between">
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {item.step} – {item.title}
                        </h3>
                        <Icon className="h-4 w-4 text-rose-500" aria-hidden="true" />
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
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
