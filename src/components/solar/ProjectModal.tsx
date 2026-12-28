import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Sparkles,
  X,
} from 'lucide-react';
import { FeaturedProject, featuredProjects } from '../../data/portfolioData';

interface ProjectModalProps {
  projectId: string | null;
  onClose: () => void;
}

/**
 * Portal-mounted Case Study modal.
 * Always sits above the floating navbar & 3D canvas and fits cleanly on-screen.
 */
export const ProjectModal: React.FC<ProjectModalProps> = ({ projectId, onClose }) => {
  const project: FeaturedProject | null =
    featuredProjects.find((p) => p.id === projectId) ?? null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const modal = (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="solar-project-modal-title"
          className="pointer-events-auto fixed inset-0 z-[100] flex items-center justify-center bg-[#080D25]/80 p-3 backdrop-blur-md sm:p-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="solar-glass panel-scroll max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#35B8FF]/40 p-5 shadow-cosmic-glow sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                  Mars Sector {project.number} · {project.category}
                </span>
                <h3
                  id="solar-project-modal-title"
                  className="mt-0.5 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:border-[#FFD43B] hover:text-[#FFD43B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-5 md:grid-cols-12">
              <div className="flex flex-col justify-between space-y-4 md:col-span-5">
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-white/85">
                    {project.description}
                  </p>

                  <div className="rounded-xl border border-[#FFD43B]/30 bg-[#FFD43B]/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FFD43B]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Key Highlight
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white">
                      {project.highlight}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#36E0D0]">
                      Approach
                    </p>
                    <p className="mt-0.5 text-xs text-white/85">{project.approach}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FFD43B] to-[#FF8C42] px-4 py-2 text-xs font-bold text-[#080D25] shadow-solar-glow"
                      >
                        Visit Live Site
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:border-[#35B8FF]"
                      >
                        GitHub Repo
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-4 md:col-span-7 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#35B8FF]">
                    My Contribution
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {project.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-white/85 sm:text-[13px]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#36E0D0]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.verifiedNotes && (
                  <div className="border-t border-white/10 pt-3">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#FF654F]">
                      Implementation Details
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-white/85 sm:text-[13px]">
                      {project.verifiedNotes.map((note) => (
                        <li key={note} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF654F]" />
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

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : null;
};
