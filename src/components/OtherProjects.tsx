import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { otherProjects } from '../data/portfolioData';

export const OtherProjects: React.FC = () => {
  return (
    <section
      aria-labelledby="other-projects-heading"
      className="border-b border-[#232A2E]/70 bg-[#0B0D0F] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B7F34A]">
              Additional Builds
            </span>
            <h3
              id="other-projects-heading"
              className="mt-2 font-display text-2xl font-bold text-[#F5F7F5]"
            >
              Other JavaScript Projects
            </h3>
          </div>
          <p className="text-sm text-[#A0AAA5]">
            Focused frontend utilities built with core web technologies.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#232A2E] bg-[#171C1F] p-6 transition-all duration-300 hover:border-[#B7F34A]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#B7F34A]">
                    {project.category}
                  </span>
                  <FolderGit2 className="h-4 w-4 text-[#A0AAA5]" aria-hidden="true" />
                </div>
                <h4 className="mt-2 font-display text-lg font-bold text-[#F5F7F5]">
                  {project.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A0AAA5]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#232A2E] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#232A2E] bg-[#121619] px-2.5 py-0.5 text-[11px] font-medium text-[#A0AAA5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5F7F5] transition-colors hover:text-[#B7F34A]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
