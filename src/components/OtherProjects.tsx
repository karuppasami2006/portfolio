import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { otherProjects } from '../data/portfolioData';

export const OtherProjects: React.FC = () => {
  return (
    <section aria-labelledby="other-projects-heading" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-indigo-200/80 bg-white/82 p-6 shadow-lg shadow-indigo-500/10 backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-500">
                Secondary Projects
              </span>
              <h3
                id="other-projects-heading"
                className="mt-1.5 font-display text-2xl font-bold text-slate-900"
              >
                Other JavaScript Projects
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              Focused frontend utilities built with core web technologies.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {otherProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-slate-50/90 p-5 transition-all hover:border-sky-300 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      {project.category}
                    </span>
                    <FolderGit2 className="h-4 w-4 text-rose-500" aria-hidden="true" />
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-indigo-100 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-indigo-100 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-rose-500"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
