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
    <section id="services" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-indigo-200/80 bg-white/82 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur-xl sm:p-10">
          <SectionHeader
            eyebrow="Services"
            title="How I Can Help Your Project"
            accentWord="Your Project"
            description="Practical freelance web development services focused on clean interfaces, responsive layouts, and reliable functionality."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = serviceIcons[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-2xl border border-indigo-100 bg-slate-50/90 p-5 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-md"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-sky-50 to-rose-50 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl font-bold text-slate-900">
                Have an idea?{' '}
                <span className="text-indigo-600">Let&apos;s make it real.</span>
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Share your requirements and let&apos;s build a clean, responsive solution.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
