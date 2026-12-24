import React from 'react';
import { PROFILE } from '../../data/profile';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const navItems = [
    { label: 'my studio', target: 'hero' },
    { label: 'portfolio', target: 'projects' },
    { label: 'about', target: 'about' },
    { label: 'skills', target: 'skills' },
    { label: 'contact', target: 'contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 pointer-events-none px-4 py-3 md:px-7 md:py-4">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-2"
      >
        {/* Left group */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {navItems.slice(0, 2).map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="nav-tag hero-nav-tag h-8 px-3.5 text-[13px] md:h-9 md:px-4 md:text-[15px] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Center wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          className="pointer-events-auto hidden md:block text-[17px] font-semibold tracking-[0.16em] text-white/90 hover:text-white transition-colors"
        >
          {PROFILE.name}
        </button>

        {/* Right group */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {navItems.slice(2).map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="nav-tag hero-nav-tag h-8 px-3 text-[12px] sm:px-3.5 sm:text-[13px] md:h-9 md:px-4 md:text-[15px] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};
