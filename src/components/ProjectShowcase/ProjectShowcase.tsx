import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, X, ArrowUp } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { ProjectPreviewScreen } from './ProjectPreviewScreen';

interface ProjectShowcaseProps {
  onBackToHero: () => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onBackToHero }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const project = PROJECTS[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    setFlashKey((k) => k + 1);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    setFlashKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject && e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, selectedProject]);

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#6b0d21] via-[#821f2d] to-[#4a0d18] py-24 px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Section header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0d6c6]">
              Selected Work — Laptop Showcase
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white">
              Featured Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackToHero}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to studio
          </button>
        </div>

        {/* Main Showcase Layout */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left column: Description & Counter */}
          <div className="order-2 lg:order-1 lg:col-span-3 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <p className="font-mono text-sm font-bold text-[#f0d6c6]">
                  // {project.title.toLowerCase()}
                </p>
                <p className="text-sm sm:text-base font-medium leading-relaxed text-white/90">
                  {project.summary}
                </p>
                <div className="text-xs font-bold tracking-[0.18em] text-white/65">
                  {project.index} / 0{PROJECTS.length}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="rounded-full bg-[#f1decb] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#3a0a14] transition hover:bg-white"
                  >
                    Case Details
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    Repo <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Controls */}
            <div className="flex items-center gap-5 pt-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="group flex flex-col items-center gap-1.5 text-white/90 hover:text-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 transition-transform group-hover:scale-105">
                  <ArrowLeft className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold">previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="group flex flex-col items-center gap-1.5 text-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f1decb] text-[#3a0a14] transition-transform group-hover:scale-105 group-hover:bg-white">
                  <ArrowRight className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold">next</span>
              </button>
            </div>
          </div>

          {/* Center column: Silver Laptop Frame */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[680px]">
              {/* Laptop Lid */}
              <div className="rounded-t-2xl border-[10px] sm:border-[12px] border-zinc-800 bg-zinc-900 shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
                {/* Camera dot */}
                <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-zinc-600" />
                {/* Screen */}
                <div className="laptop-sheen relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-black">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.38 }}
                      className="h-full w-full"
                    >
                      <ProjectPreviewScreen project={project} />
                    </motion.div>
                  </AnimatePresence>

                  {/* Camera flash overlay on switch */}
                  <motion.div
                    key={flashKey}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 bg-white z-10"
                  />
                </div>
              </div>
              {/* Laptop Base */}
              <div className="relative mx-auto h-4 w-[108%] -ml-[4%] rounded-b-xl bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-2xl">
                <div className="mx-auto h-1.5 w-24 rounded-b-md bg-zinc-500/80" />
              </div>
            </div>
          </div>

          {/* Right column: Punched Paper Ticket */}
          <div className="order-3 lg:col-span-3 flex justify-start lg:justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: -30, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -24, rotate: 3 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                className="ticket-card w-full max-w-[300px] px-9 py-7"
              >
                <span className="ticket-hole left-2.5 top-2.5" />
                <span className="ticket-hole right-2.5 top-2.5" />
                <span className="ticket-hole left-2.5 bottom-2.5" />
                <span className="ticket-hole right-2.5 bottom-2.5" />

                <h3 className="font-display text-4xl leading-none tracking-tight text-[#0d0f0e]">
                  {project.ticketTitle}
                </h3>

                <div className="mt-4 space-y-1.5">
                  {project.ticketRows.map((row) => (
                    <div
                      key={row}
                      className="border-b border-dotted border-black/60 pb-1 text-right text-[11px] font-bold tracking-[0.04em] text-[#0d0f0e]"
                    >
                      {row}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#f1decb] p-6 sm:p-8 text-[#0d0f0e] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#821f2d]">
                {selectedProject.category} · {selectedProject.year}
              </p>
              <h3 className="mt-1 font-display text-4xl uppercase tracking-tight">
                {selectedProject.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-black/85">
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-xs text-[#4a0d18]">
                    Problem
                  </h4>
                  <p className="mt-1">{selectedProject.problem}</p>
                </div>

                <div>
                  <h4 className="font-bold uppercase tracking-wider text-xs text-[#4a0d18]">
                    Key Implementation Highlights
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {selectedProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold uppercase tracking-wider text-xs text-[#4a0d18]">
                    Tech Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#4a0d18] px-3 py-1 text-xs font-semibold text-[#f1decb]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4a0d18] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#f1decb] hover:bg-[#6b0d21]"
                >
                  View on GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
