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
        y: 48,
        opacity: 0,
        duration: 0.9,
      })
        .from(
          '.hero-character',
          {
            y: 30,
            opacity: 0,
            scale: 0.97,
            duration: 0.85,
          },
          '-=0.55'
        )
        .from(
          '.hero-script',
          {
            opacity: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .from(
          '.hero-copy',
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.06,
          },
          '-=0.4'
        )
        .from(
          '.hero-badge-wrap',
          {
            y: -120,
            rotation: 6,
            opacity: 0,
            duration: 1.0,
            ease: 'back.out(1.2)',
          },
          '-=0.9'
        );

      gsap.to('.hero-badge-sway', {
        rotation: 1.4,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.2,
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

      tl.to(heroUiRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in',
        pointerEvents: 'none',
      })
        .to(
          cameraRef.current,
          {
            scale: isMobile ? 1.85 : 2.35,
            yPercent: isMobile ? -4 : -10,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.inOut',
          },
          '-=0.1'
        )
        .fromTo(
          caseUiRef.current,
          { opacity: 0, scale: 0.88, pointerEvents: 'none' },
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            ease: 'power3.out',
            pointerEvents: 'auto',
          },
          '-=0.4'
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

      tl.to(caseUiRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.35,
        ease: 'power2.in',
        pointerEvents: 'none',
      })
        .to(
          cameraRef.current,
          {
            scale: 1,
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.15'
        )
        .to(
          heroUiRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
            pointerEvents: 'auto',
          },
          '-=0.4'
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
      className="stage-gradient relative w-full overflow-hidden min-h-[100dvh]"
    >
      {/* Anchor alias for navbar portfolio scroll */}
      <div id="projects" className="absolute top-0 left-0 h-px w-px" aria-hidden="true" />

      {/* ================================================================
          STATE 1: HERO STUDIO + CHARACTER CAMERA LAYER
         ================================================================ */}
      <div
        ref={cameraRef}
        className={`flex w-full flex-col items-center pt-20 pb-4 md:min-h-[100dvh] md:justify-end md:pt-16 md:pb-0 origin-[68%_65%] ${
          mode === 'case'
            ? 'absolute inset-0 pointer-events-none opacity-0'
            : 'relative'
        }`}
      >
        {/* Ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.1)_0%,rgba(74,13,24,0)_62%)]"
        />

        {/* Layer 1: Oversized SHASHVT wordmark behind the character */}
        <div className="pointer-events-none relative md:absolute md:inset-x-0 md:top-10 z-0 w-full px-3 sm:px-6 text-center select-none">
          <h1
            className="hero-wordmark font-black uppercase leading-[0.84] tracking-[-0.04em] text-transparent bg-clip-text"
            style={{
              fontSize: 'clamp(3.6rem, 19vw, 18.5rem)',
              backgroundImage:
                'linear-gradient(180deg, #ffffff 0%, #f8ece4 52%, rgba(234,211,193,0.28) 100%)',
            }}
          >
            {PROFILE.name}
          </h1>
          <span
            aria-hidden="true"
            className="hero-script font-script inline-block md:hidden -mt-2 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] -rotate-3"
            style={{ fontSize: 'clamp(1.5rem, 6.5vw, 2.4rem)' }}
          >
            {PROFILE.annotation}
          </span>
        </div>

        {/* Layer 2: Central Real Developer Photograph holding Silver Laptop */}
        <div className="hero-character relative z-10 mx-auto -mt-2 md:mt-0 flex w-full max-w-[1050px] items-end justify-center px-2">
          {!imgError ? (
            <img
              src={HERO_CHARACTER_SRC}
              alt="SHASHVT in a burgundy blazer holding an open silver laptop"
              onError={() => setImgError(true)}
              className="max-h-[46dvh] sm:max-h-[54dvh] md:max-h-[90dvh] md:h-[90dvh] w-auto object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.4)] select-none"
            />
          ) : (
            <div className="flex h-[44dvh] md:h-[62vh] w-full max-w-md flex-col items-center justify-end pb-8 text-center">
              <div className="h-36 w-36 rounded-full bg-[#3a0a14]/70 border border-white/15 mb-4 flex items-center justify-center font-display text-5xl text-[#f1decb]">
                S
              </div>
              <div className="h-24 w-48 rounded-lg border-4 border-zinc-300 bg-zinc-900 shadow-2xl flex items-center justify-center text-xs font-mono text-[#f0d6c6]">
                &lt;laptop-stage /&gt;
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ================================================================
          HERO UI OVERLAYS
         ================================================================ */}
      <div
        ref={heroUiRef}
        className={`relative md:absolute md:inset-0 z-20 flex flex-col justify-between px-5 pb-8 pt-2 md:px-10 md:pt-20 md:pb-7 md:pointer-events-none ${
          mode === 'case' ? 'hidden md:flex' : ''
        }`}
      >
        {/* Desktop-only handwritten annotation over wordmark */}
        <div className="hidden md:block mx-auto w-full max-w-[1400px] pt-24">
          <span
            aria-hidden="true"
            className="hero-script font-script inline-block text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.3)] -rotate-6 origin-left"
            style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4rem)' }}
          >
            {PROFILE.annotation}
          </span>
        </div>

        {/* Bottom hero row: Intro Card + Desktop Floating ID Badge */}
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-stretch justify-between gap-6 md:flex-row md:items-end">
          <div className="pointer-events-auto w-full md:max-w-md space-y-3 rounded-2xl bg-[#3a0a14]/82 p-5 backdrop-blur-md border border-white/12 shadow-xl">
            <div className="hero-copy inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f1decb]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.availability}
            </div>
            <h2 className="hero-copy text-xl sm:text-2xl font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
              {PROFILE.tagline}
            </h2>
            <p className="hero-copy text-xs sm:text-sm font-medium text-[#f1decb]/90">
              {PROFILE.role}
            </p>
            <div className="hero-copy flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onModeChange('case')}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f1decb] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#3a0a14] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Hanging Developer ID Badge (tablet & desktop) */}
          <div className="hero-badge-wrap pointer-events-auto hidden md:block" onMouseEnter={handleBadgeHover}>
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

        {/* Desktop scroll hint */}
        <button
          type="button"
          onClick={() => onModeChange('case')}
          className="pointer-events-auto mx-auto mt-2 hidden md:flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3a0a14] hover:opacity-75 transition-opacity"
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
        className={`${
          mode === 'case' ? 'relative md:absolute' : 'pointer-events-none absolute opacity-0'
        } inset-0 z-30 flex min-h-[100dvh] flex-col justify-center bg-gradient-to-b from-[#6b0d21] via-[#821f2d] to-[#4a0d18] px-5 pt-24 pb-12 md:px-10 md:pt-20 md:pb-10`}
      >
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f0d6c6]">
                Inside the Laptop — Project Showcase
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white">
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onModeChange('hero')}
              className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Back to studio
            </button>
          </div>

          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
            {/* Laptop Screen Frame (first on mobile) */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative mx-auto w-full max-w-[680px]">
                <div className="rounded-t-2xl border-[8px] sm:border-[12px] border-zinc-800 bg-zinc-900 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
                  <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-zinc-600" />
                  <div className="laptop-sheen relative min-h-[250px] sm:min-h-[290px] md:aspect-[16/10] w-full overflow-hidden rounded-sm bg-black">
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
                <div className="relative mx-auto h-3.5 w-[104%] -ml-[2%] sm:w-[108%] sm:-ml-[4%] rounded-b-xl bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-2xl">
                  <div className="mx-auto h-1.5 w-20 sm:w-24 rounded-b-md bg-zinc-500/80" />
                </div>
              </div>
            </div>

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
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="min-h-[44px] rounded-full bg-[#f1decb] px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#3a0a14] transition hover:bg-white"
                    >
                      Case Details
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/30 px-5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      Repo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-5 pt-2">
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

            {/* Punched Paper Ticket */}
            <div className="order-3 lg:col-span-3 flex justify-center lg:justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: -20, rotate: -3 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -16, rotate: 2 }}
                  transition={{ duration: 0.35 }}
                  className="ticket-card w-full max-w-[300px] px-8 py-6"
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
              className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#f1decb] p-6 sm:p-8 text-[#0d0f0e] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/10 hover:bg-black/20"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#821f2d]">
                {selectedProject.category} · {selectedProject.year}
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl uppercase tracking-tight">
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4a0d18] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#f1decb] hover:bg-[#6b0d21]"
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
