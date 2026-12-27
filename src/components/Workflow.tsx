import React from 'react';
import { motion } from 'framer-motion';
import { workflowSteps } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Workflow: React.FC = () => {
  return (
    <section
      aria-labelledby="workflow-heading"
      className="border-b border-[#232A2E]/70 bg-[#0B0D0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Development Workflow"
          title="From Idea to Launch"
          description="A structured four-stage process to keep communication clear and delivery dependable."
        />

        {/* Desktop: Horizontal timeline | Mobile: Vertical timeline */}
        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-[#B7F34A]/40 via-[#30393E] to-[#B7F34A]/40 lg:block"
          />

          <div className="relative space-y-8 border-l border-[#232A2E] pl-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:space-y-0 lg:border-l-0 lg:pl-0">
            {workflowSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#B7F34A] bg-[#0B0D0F] lg:hidden"
                />

                {/* Step Badge */}
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#30393E] bg-[#171C1F] font-mono text-sm font-bold text-[#B7F34A] shadow-sm">
                  {item.step}
                </div>

                <div className="mt-5 rounded-2xl border border-[#232A2E] bg-[#171C1F] p-5">
                  <h3 className="font-display text-lg font-semibold text-[#F5F7F5]">
                    {item.step} – {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0AAA5]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
