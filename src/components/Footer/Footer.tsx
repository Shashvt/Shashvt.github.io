import React from 'react';
import { PROFILE } from '../../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#3a0a14] px-5 py-10 text-white/75 md:px-10">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-display text-xl tracking-[0.12em] text-[#f1decb]">
          {PROFILE.name}
        </p>
        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.location}
        </p>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[#f1decb]">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#f1decb]">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#f1decb]">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
