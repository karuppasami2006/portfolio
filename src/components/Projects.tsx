import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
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
import { TiltCard } from './TiltCard';

interface ProjectsProps {
  selectedProjectId: string | null;
  onSelectProjectId: (id: string | null) => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  selectedProjectId,
  onSelectProjectId,
}) => {
  const selectedProject: FeaturedProject | null =
    featuredProjects.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProjectId(null);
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
  }, [selectedProject, onSelectProjectId]);

  const modalContent = (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="pointer-events-auto fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-md sm:p-5"
          onClick={() => onSelectProjectId(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-indigo-200 bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-indigo-100 pb-3.5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500">
                  Portal {selectedProject.number} · {selectedProject.category}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-0.5 font-display text-xl font-bold text-slate-900 sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProjectId(null)}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-slate-700 transition-colors hover:bg-indigo-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-5 md:grid-cols-12">
              <div className="flex flex-col justify-between space-y-4 md:col-span-5">
                <div className="space-y-3.5">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {selectedProject.description}
                  </p>

                  <div className="rounded-xl border border-sky-200 bg-sky-50 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                      <Sparkles className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                      Key Highlight
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {selectedProject.highlight}
                    </p>
                  </div>

                  <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                      Approach
                    </p>
                    <p className="mt-0.5 text-xs text-slate-700">{selectedProject.approach}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-indigo-100 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-md"
                      >
                        Visit Live Site
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        GitHub Repo
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-4 border-t border-indigo-100 pt-4 md:col-span-7 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    My Contribution
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {selectedProject.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.verifiedNotes && (
                  <div className="border-t border-indigo-100 pt-3">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-rose-500">
                      Implementation Details
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-slate-600 sm:text-[13px]">
                      {selectedProject.verifiedNotes.map((note) => (
                        <li key={note} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-indigo-200/80 bg-white/82 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur-xl sm:p-10">
          <SectionHeader
            eyebrow="Scene 04 · The Project Dimension"
            title="Three Dimensional Portals"
            accentWord="Portals"
            description="Click any portal in the 3D scene or inspect the project cards below to explore real builds and case studies."
          />

          <div className="grid gap-7 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => {
              const isLive = project.status === 'Live';
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex"
                >
                  <TiltCard className="group flex w-full flex-col justify-between rounded-2xl border border-indigo-100 bg-slate-50/90 p-5 transition-all duration-300 hover:border-sky-300 hover:bg-white hover:shadow-lg">
                    <div>
                      <div className="mb-3.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-indigo-600">
                          PORTAL {project.number}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isLive
                              ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border border-amber-200 bg-amber-50 text-amber-700'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <ProjectPreview kind={project.previewKind} title={project.title} />

                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                          {project.category}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-indigo-100 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-indigo-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProjectId(project.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-rose-500"
                      >
                        Enter Portal
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200 bg-white text-slate-700 hover:border-indigo-400 hover:text-indigo-600"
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
                            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-600 hover:text-white"
                          >
                            Live
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {typeof document !== 'undefined' && createPortal(modalContent, document.body)}
    </section>
  );
};
