import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-wordmark', {
        y: 64,
        opacity: 0,
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.05,
      })
        .from(
          '.hero-script',
          {
            opacity: 0,
            clipPath: 'inset(0% 100% 0% 0%)',
            duration: 0.85,
            ease: 'power2.inOut',
          },
          '-=0.45'
        )
        .from(
          '.hero-subtitle',
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.45'
        )
        .from(
          '.hero-cta',
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.4'
        )
        .from(
          '.hero-badge-wrap',
          {
            y: -180,
            rotation: 8,
            opacity: 0,
            duration: 1.2,
            ease: 'back.out(1.2)',
          },
          '-=1.0'
        )
        .from(
          '.hero-hint',
          {
            opacity: 0,
            duration: 0.6,
          },
          '-=0.3'
        );

      // Idle lanyard sway
      gsap.to('.hero-badge-sway', {
        rotation: 1.4,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.3,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleBadgeHover = () => {
    if (!badgeRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      badgeRef.current,
      { rotation: -5 },
      { rotation: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)' }
    );
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="stage-gradient relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8 px-5 md:px-10"
    >
      {/* Ambient studio vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(255,255,255,0.08)_0%,rgba(74,13,24,0)_60%)]"
      />

      {/* Oversized Wordmark + Handwritten Annotation */}
      <div className="relative z-10 mx-auto mt-6 md:mt-10 w-full max-w-[1400px]">
        <div className="relative select-none">
          <h1
            className="hero-wordmark font-black uppercase leading-[0.84] tracking-[-0.04em] text-transparent bg-clip-text"
            style={{
              fontSize: 'clamp(4.2rem, 18vw, 17.5rem)',
              backgroundImage:
                'linear-gradient(180deg, #ffffff 0%, #f8ece4 55%, rgba(234,211,193,0.32) 100%)',
            }}
          >
            {PROFILE.name}
          </h1>

          <span
            aria-hidden="true"
            className="hero-script font-script absolute -bottom-3 left-2 sm:left-8 md:left-16 text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.22)] -rotate-6 origin-left"
            style={{ fontSize: 'clamp(2rem, 5.2vw, 4.75rem)' }}
          >
            {PROFILE.annotation}
          </span>
        </div>
      </div>

      {/* Main Hero Grid: Statement on left, Hanging ID Card on right */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1400px] grid-cols-1 items-end gap-10 py-10 md:grid-cols-12">
        <div className="md:col-span-7 space-y-5">
          <div className="hero-subtitle inline-flex items-center gap-2 rounded-full bg-[#3a0a14]/75 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f1decb] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.availability}
          </div>

          <h2 className="hero-subtitle max-w-xl text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[0.98] tracking-[-0.03em] text-[#2a070f]">
            {PROFILE.tagline}
          </h2>

          <p className="hero-subtitle max-w-lg text-base sm:text-lg font-medium text-[#3a0a14]/90">
            {PROFILE.role}
          </p>

          <div className="hero-cta flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#3a0a14] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-[#f1decb] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#4f0f1a]"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-[#3a0a14]/30 bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#2a070f] backdrop-blur-sm transition hover:bg-white"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Floating Lanyard ID Badge */}
        <div className="md:col-span-5 flex justify-start md:justify-end">
          <div className="hero-badge-wrap relative" onMouseEnter={handleBadgeHover}>
            <div ref={badgeRef} className="hero-badge-sway origin-top">
              {/* Lanyard strap */}
              <div className="mx-auto flex flex-col items-center">
                <div className="h-16 md:h-24 w-4 bg-white/95 shadow-sm rounded-t-sm" />
                <div className="h-4 w-6 rounded-sm border-2 border-zinc-400 bg-zinc-200 shadow-inner -mt-1" />
              </div>

              {/* Card sleeve */}
              <div className="relative -mt-1 w-[240px] sm:w-[260px] rounded-lg border border-black/10 bg-white p-5 text-[#141615] shadow-[0_24px_50px_rgba(0,0,0,0.28)]">
                <div className="flex items-start justify-between">
                  <h3 className="text-[26px] font-extrabold leading-[0.94] tracking-[-0.03em]">
                    DEVELOPER
                    <br />
                    CARD
                  </h3>
                  <span className="text-[11px] font-bold tracking-wide text-[#821f2d]">
                    {PROFILE.year}
                  </span>
                </div>

                <div className="mt-3 border-t border-black/80 pt-1.5 text-[10px] font-bold uppercase tracking-[0.08em]">
                  {PROFILE.shortRole}
                </div>

                <div className="my-4 flex h-24 w-full items-center justify-center rounded-md bg-gradient-to-br from-[#4a0d18] to-[#821f2d] text-[#f1decb] shadow-inner">
                  <span className="font-display text-5xl tracking-wider">S.</span>
                </div>

                <div className="space-y-2 text-[10px]">
                  {[
                    ['NAME', PROFILE.name],
                    ['FOCUS', 'FULL-STACK & DB'],
                    ['BASE', 'PATIALA, IN'],
                    ['GITHUB', '@' + PROFILE.githubUsername],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-end justify-between border-b border-dotted border-black/50 pb-1"
                    >
                      <span className="font-bold text-black/70">{label}</span>
                      <span className="font-semibold text-black">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <button
        type="button"
        onClick={onExploreWork}
        className="hero-hint relative z-10 mx-auto mt-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3a0a14] hover:opacity-75 transition-opacity"
      >
        <span className="scroll-drip relative h-6 w-[2px] overflow-hidden bg-[#3a0a14]/30" />
        scroll into the work
      </button>
    </section>
  );
};
