import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Sparkles,
  X,
} from 'lucide-react';
import { FeaturedProject, featuredProjects } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';
import { SectionHeader } from './SectionHeader';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-[#232A2E]/70 bg-[#121619] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Selected Projects & Case Studies"
          description="Real projects built across education, hospitality web applications, and 2D game development. Select any project to inspect its full case study."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => {
            const isLive = project.status === 'Live';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#232A2E] bg-[#171C1F] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B7F34A]/40 hover:shadow-glow-sm sm:p-6"
              >
                <div>
                  {/* Top Meta */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#A0AAA5]">
                      PROJECT {project.number}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isLive
                          ? 'border border-[#B7F34A]/30 bg-[#B7F34A]/10 text-[#B7F34A]'
                          : 'border border-amber-400/30 bg-amber-400/10 text-amber-300'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isLive ? 'bg-[#B7F34A]' : 'bg-amber-300'
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>

                  {/* Abstract Architectural Preview */}
                  <ProjectPreview kind={project.previewKind} title={project.title} />

                  {/* Category & Title */}
                  <div className="mt-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#B7F34A]">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F7F5]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A0AAA5]">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#232A2E] bg-[#121619] px-2.5 py-1 text-[11px] font-medium text-[#A0AAA5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#232A2E] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B7F34A] transition-colors hover:text-[#C8F86E]"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#232A2E] bg-[#121619] text-[#A0AAA5] transition-colors hover:border-[#30393E] hover:text-[#F5F7F5]"
                      >
                        <FolderGit2 className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live website`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#232A2E] bg-[#121619] px-3 py-1.5 text-xs font-semibold text-[#F5F7F5] transition-colors hover:border-[#B7F34A]/50 hover:text-[#B7F34A]"
                      >
                        Live
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D0F]/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#30393E] bg-[#171C1F] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#232A2E] pb-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B7F34A]">
                    Project {selectedProject.number} · {selectedProject.category}
                  </span>
                  <h3
                    id="case-study-title"
                    className="mt-1 font-display text-2xl font-bold text-[#F5F7F5]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#232A2E] bg-[#121619] text-[#A0AAA5] transition-colors hover:text-[#F5F7F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <p className="text-base leading-relaxed text-[#A0AAA5]">
                  {selectedProject.description}
                </p>

                {/* Highlight Box */}
                <div className="rounded-xl border border-[#B7F34A]/25 bg-[#B7F34A]/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B7F34A]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Key Highlight
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7F5]">
                    {selectedProject.highlight}
                  </p>
                </div>

                {/* Contributions */}
                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5F7F5]">
                    My Contribution
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A0AAA5]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F34A]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Verified Technical Notes */}
                {selectedProject.verifiedNotes && (
                  <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5F7F5]">
                      Implementation Details
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#A0AAA5]">
                      {selectedProject.verifiedNotes.map((note) => (
                        <li key={note} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B7F34A]" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Development Approach */}
                <div className="rounded-xl border border-[#232A2E] bg-[#121619] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A0AAA5]">
                    Development Approach
                  </p>
                  <p className="mt-1 text-sm text-[#F5F7F5]">
                    {selectedProject.approach}
                  </p>
                </div>

                {/* Technologies */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#A0AAA5]">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#232A2E] bg-[#121619] px-3 py-1 text-xs font-medium text-[#F5F7F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Links */}
                {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                  <div className="flex flex-wrap gap-3 border-t border-[#232A2E] pt-5">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#B7F34A] px-5 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#C8F86E]"
                      >
                        Visit Live Site
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#30393E] bg-[#121619] px-5 py-2.5 text-sm font-semibold text-[#F5F7F5] transition-colors hover:border-[#B7F34A]/50"
                      >
                        View GitHub Repo
                        <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
