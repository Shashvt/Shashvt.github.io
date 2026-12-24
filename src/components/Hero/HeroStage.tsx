import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ExternalLink,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { ProjectPreviewScreen } from '../ProjectShowcase/ProjectPreviewScreen';
const HERO_CHARACTER_SRC = '/assets/shashvt-hero.png';

interface HeroStageProps {
  mode: 'hero' | 'case';
  onModeChange: (nextMode: 'hero' | 'case') => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({ mode, onModeChange }) => {
  const stageRef = useRef<HTMLElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const heroUiRef = useRef<HTMLDivElement>(null);
  const caseUiRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [imgError, setImgError] = useState(false);

  const project = PROJECTS[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    setFlashKey((k) => k + 1);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    setFlashKey((k) => k + 1);
  }, []);

  // Initial hero entrance timeline
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-wordmark', {
        y: 60,
        opacity: 0,
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.0,
      })
        .from(
          '.hero-character',
          {
            y: 40,
            opacity: 0,
            scale: 0.96,
            duration: 0.9,
          },
          '-=0.65'
        )
        .from(
          '.hero-script',
          {
            opacity: 0,
            clipPath: 'inset(0% 100% 0% 0%)',
            duration: 0.8,
          },
          '-=0.55'
        )
        .from(
          '.hero-copy',
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
          },
          '-=0.5'
        )
        .from(
          '.hero-badge-wrap',
          {
            y: -150,
            rotation: 8,
            opacity: 0,
            duration: 1.1,
            ease: 'back.out(1.2)',
          },
          '-=1.0'
        );

      gsap.to('.hero-badge-sway', {
        rotation: 1.4,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.3,
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  // Cinematic camera transition between hero & laptop case mode
  useEffect(() => {
    if (!cameraRef.current || !heroUiRef.current || !caseUiRef.current) return;
    if (isTransitioningRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    isTransitioningRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioningRef.current = false;
      },
    });

    if (mode === 'case') {
      if (prefersReduced) {
        gsap.set(heroUiRef.current, { opacity: 0, pointerEvents: 'none' });
        gsap.set(cameraRef.current, { opacity: 0, scale: 1 });
        gsap.set(caseUiRef.current, { opacity: 1, scale: 1, pointerEvents: 'auto' });
        isTransitioningRef.current = false;
        return;
      }

      // 1. Lift hero overlays away
      tl.to(heroUiRef.current, {
        opacity: 0,
        y: -28,
        duration: 0.35,
        ease: 'power2.in',
        pointerEvents: 'none',
      })
        // 2. Push camera forward toward the character's laptop
        .to(
          cameraRef.current,
          {
            scale: isMobile ? 2.15 : 2.45,
            yPercent: isMobile ? -6 : -10,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.inOut',
          },
          '-=0.1'
        )
        // 3. Reveal laptop showcase screen aligned dead-center
        .fromTo(
          caseUiRef.current,
          { opacity: 0, scale: 0.78, pointerEvents: 'none' },
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'power3.out',
            pointerEvents: 'auto',
          },
          '-=0.45'
        );
      setFlashKey((k) => k + 1);
    } else {
      if (prefersReduced) {
        gsap.set(caseUiRef.current, { opacity: 0, pointerEvents: 'none' });
        gsap.set(cameraRef.current, { opacity: 1, scale: 1, yPercent: 0 });
        gsap.set(heroUiRef.current, { opacity: 1, y: 0, pointerEvents: 'auto' });
        isTransitioningRef.current = false;
        return;
      }

      // Reverse camera zoom back to studio
      tl.to(caseUiRef.current, {
        opacity: 0,
        scale: 0.84,
        duration: 0.4,
        ease: 'power2.in',
        pointerEvents: 'none',
      })
        .to(
          cameraRef.current,
          {
            scale: 1,
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          '-=0.15'
        )
        .to(
          heroUiRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            pointerEvents: 'auto',
          },
          '-=0.45'
        );
    }
  }, [mode]);

  // Keyboard navigation inside case mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'case') return;
      if (selectedProject && e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (e.key === 'Escape') {
        onModeChange('hero');
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, goNext, goPrev, selectedProject, onModeChange]);

  const handleBadgeHover = () => {
    if (!badgeRef.current || mode !== 'hero') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      badgeRef.current,
      { rotation: -5 },
      { rotation: 0, duration: 1.05, ease: 'elastic.out(1, 0.35)' }
    );
  };

  return (
    <section
      id="hero"
      ref={stageRef}
      className="stage-gradient relative min-h-screen w-full overflow-hidden pt-16"
    >
      {/* Anchor alias for navbar portfolio scroll */}
      <div id="projects" className="absolute top-0 left-0 h-px w-px" aria-hidden="true" />

      {/* ================================================================
          STATE 1: HERO STUDIO + CHARACTER CAMERA LAYER
         ================================================================ */}
      <div
        ref={cameraRef}
        className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-end origin-[68%_65%]"
      >
        {/* Ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.1)_0%,rgba(74,13,24,0)_62%)]"
        />

        {/* Layer 1: Oversized SHASHVT wordmark behind the character */}
        <div className="pointer-events-none absolute inset-x-0 top-6 sm:top-8 md:top-10 z-0 px-3 sm:px-6 text-center select-none">
          <h1
            className="hero-wordmark font-black uppercase leading-[0.82] tracking-[-0.04em] text-transparent bg-clip-text"
            style={{
              fontSize: 'clamp(4.4rem, 19.5vw, 18.5rem)',
              backgroundImage:
                'linear-gradient(180deg, #ffffff 0%, #f8ece4 52%, rgba(234,211,193,0.28) 100%)',
            }}
          >
            {PROFILE.name}
          </h1>
        </div>

        {/* Layer 2: Central Real Developer Photograph holding Silver Laptop */}
        <div className="hero-character relative z-10 mx-auto flex w-full max-w-[1050px] items-end justify-center px-2">
          {!imgError ? (
            <img
              src={HERO_CHARACTER_SRC}
              alt="SHASHVT in a burgundy blazer holding an open silver laptop"
              onError={() => setImgError(true)}
              className="h-[72vh] sm:h-[82vh] md:h-[92vh] w-auto object-contain object-bottom drop-shadow-[0_28px_60px_rgba(0,0,0,0.42)] select-none"
            />
          ) : (
            <div className="flex h-[62vh] w-full max-w-md flex-col items-center justify-end pb-12 text-center">
              <div className="h-44 w-44 rounded-full bg-[#3a0a14]/70 border border-white/15 mb-4 flex items-center justify-center font-display text-6xl text-[#f1decb]">
                S
              </div>
              <div className="h-28 w-52 rounded-lg border-4 border-zinc-300 bg-zinc-900 shadow-2xl flex items-center justify-center text-xs font-mono text-[#f0d6c6]">
                &lt;laptop-stage /&gt;
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ================================================================
          HERO UI OVERLAYS (Handwritten script, CTA, Hanging ID Badge)
         ================================================================ */}
      <div
        ref={heroUiRef}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-5 pt-20 pb-7 md:px-10"
      >
        {/* Handwritten annotation over wordmark */}
        <div className="mx-auto w-full max-w-[1400px] pt-10 sm:pt-16 md:pt-24">
          <span
            aria-hidden="true"
            className="hero-script font-script inline-block text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.3)] -rotate-6 origin-left"
            style={{ fontSize: 'clamp(1.8rem, 4.4vw, 4rem)' }}
          >
            {PROFILE.annotation}
          </span>
        </div>

        {/* Bottom hero row: Left copy/CTA + Right floating ID badge */}
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="pointer-events-auto max-w-md space-y-3 rounded-2xl bg-[#3a0a14]/70 p-4 sm:p-5 backdrop-blur-md border border-white/10 shadow-xl">
            <div className="hero-copy inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f1decb]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.availability}
            </div>
            <h2 className="hero-copy text-xl sm:text-2xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
              {PROFILE.tagline}
            </h2>
            <p className="hero-copy text-xs sm:text-sm font-medium text-[#f1decb]/90">
              {PROFILE.role}
            </p>
            <div className="hero-copy flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onModeChange('case')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#f1decb] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#3a0a14] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Hanging Developer ID Badge (desktop/tablet right side) */}
          <div className="hero-badge-wrap pointer-events-auto hidden sm:block" onMouseEnter={handleBadgeHover}>
            <div ref={badgeRef} className="hero-badge-sway origin-top">
              <div className="mx-auto flex flex-col items-center">
                <div className="h-14 w-3.5 bg-white/95 rounded-t-sm shadow-sm" />
                <div className="h-3.5 w-5 rounded-sm border-2 border-zinc-400 bg-zinc-200 -mt-1" />
              </div>
              <div className="relative -mt-1 w-[210px] rounded-lg border border-black/10 bg-white p-4 text-[#141615] shadow-[0_20px_44px_rgba(0,0,0,0.3)]">
                <div className="flex items-start justify-between">
                  <h3 className="text-[20px] font-extrabold leading-[0.95] tracking-[-0.03em]">
                    DEVELOPER
                    <br />
                    CARD
                  </h3>
                  <span className="text-[10px] font-bold text-[#821f2d]">{PROFILE.year}</span>
                </div>
                <div className="mt-2 border-t border-black/80 pt-1 text-[9px] font-bold uppercase tracking-[0.08em]">
                  {PROFILE.shortRole}
                </div>
                <div className="mt-3 space-y-1.5 text-[9px]">
                  {[
                    ['NAME', PROFILE.name],
                    ['FOCUS', 'FULL-STACK & DB'],
                    ['BASE', 'PATIALA, IN'],
                    ['GITHUB', '@' + PROFILE.githubUsername],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-end justify-between border-b border-dotted border-black/50 pb-0.5"
                    >
                      <span className="font-bold text-black/65">{label}</span>
                      <span className="font-semibold text-black">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <button
          type="button"
          onClick={() => onModeChange('case')}
          className="pointer-events-auto mx-auto mt-2 hidden sm:flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3a0a14] hover:opacity-75 transition-opacity"
        >
          <span className="scroll-drip relative h-5 w-[2px] overflow-hidden bg-[#3a0a14]/35" />
          dive into the laptop
        </button>
      </div>

      {/* ================================================================
          STATE 2: INSIDE THE LAPTOP — PROJECT SHOWCASE
         ================================================================ */}
      <div
        ref={caseUiRef}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-center bg-gradient-to-b from-[#6b0d21] via-[#821f2d] to-[#4a0d18] px-5 pt-20 pb-10 opacity-0 md:px-10"
      >
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f0d6c6]">
                Inside the Laptop — Project Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onModeChange('hero')}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Back to studio
            </button>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Description & Controls */}
            <div className="order-2 lg:order-1 lg:col-span-3 space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-3"
                >
                  <p className="font-mono text-xs font-bold text-[#f0d6c6]">
                    // {project.title.toLowerCase()}
                  </p>
                  <p className="text-sm leading-relaxed text-white/90">{project.summary}</p>
                  <div className="text-xs font-bold tracking-[0.18em] text-white/65">
                    {project.index} / 0{PROJECTS.length}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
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

              <div className="flex items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="group flex flex-col items-center gap-1 text-white/90 hover:text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition-transform group-hover:scale-105">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-semibold">previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="group flex flex-col items-center gap-1 text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1decb] text-[#3a0a14] transition-transform group-hover:scale-105 group-hover:bg-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-semibold">next</span>
                </button>
              </div>
            </div>

            {/* Laptop Screen Frame */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative mx-auto w-full max-w-[680px]">
                <div className="rounded-t-2xl border-[10px] sm:border-[12px] border-zinc-800 bg-zinc-900 shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
                  <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-zinc-600" />
                  <div className="laptop-sheen relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-black">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.35 }}
                        className="h-full w-full"
                      >
                        <ProjectPreviewScreen project={project} />
                      </motion.div>
                    </AnimatePresence>
                    <motion.div
                      key={flashKey}
                      initial={{ opacity: 0.45 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.42, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 bg-white z-10"
                    />
                  </div>
                </div>
                <div className="relative mx-auto h-4 w-[108%] -ml-[4%] rounded-b-xl bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-2xl">
                  <div className="mx-auto h-1.5 w-24 rounded-b-md bg-zinc-500/80" />
                </div>
              </div>
            </div>

            {/* Punched Paper Ticket */}
            <div className="order-3 lg:col-span-3 flex justify-start lg:justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: -26, rotate: -4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -20, rotate: 3 }}
                  transition={{ duration: 0.4 }}
                  className="ticket-card w-full max-w-[290px] px-8 py-6"
                >
                  <span className="ticket-hole left-2.5 top-2.5" />
                  <span className="ticket-hole right-2.5 top-2.5" />
                  <span className="ticket-hole left-2.5 bottom-2.5" />
                  <span className="ticket-hole right-2.5 bottom-2.5" />
                  <h3 className="font-display text-3xl sm:text-4xl leading-none tracking-tight text-[#0d0f0e]">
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
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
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
