import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  Layout,
  Monitor,
  Plug,
  RefreshCw,
  Rocket,
} from 'lucide-react';
import { ServiceItem, services } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const serviceIcons: Record<ServiceItem['icon'], React.FC<{ className?: string }>> = {
  monitor: Monitor,
  layout: Layout,
  atom: Atom,
  refresh: RefreshCw,
  rocket: Rocket,
  plug: Plug,
};

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="border-b border-[#232A2E]/70 bg-[#121619] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="How I Can Help Your Project"
          description="Practical web development services focused on clean interfaces, responsive layouts, and reliable functionality."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = serviceIcons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-2xl border border-[#232A2E] bg-[#171C1F] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B7F34A]/40 hover:shadow-glow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#232A2E] bg-[#121619] text-[#B7F34A] transition-colors group-hover:border-[#B7F34A]/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#F5F7F5]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0AAA5]">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#232A2E] bg-[#171C1F] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="font-display text-xl font-bold text-[#F5F7F5] sm:text-2xl">
              Have an idea? Let&apos;s build it together.
            </p>
            <p className="mt-1 text-sm text-[#A0AAA5]">
              Share your requirements and let&apos;s plan a clean, responsive solution.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B7F34A] px-6 py-3 text-sm font-semibold text-[#0B0D0F] shadow-glow-sm transition-all hover:bg-[#C8F86E] hover:shadow-glow"
          >
            Start a Conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
