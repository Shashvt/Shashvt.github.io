import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'my studio', target: 'hero' },
  { label: 'portfolio', target: 'projects' },
  { label: 'about', target: 'about' },
  { label: 'skills', target: 'skills' },
  { label: 'contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-7 md:py-4">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-2"
      >
        {/* Mobile brand + hamburger */}
        <div className="flex w-full items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => handleSelect('hero')}
            className="nav-tag h-10 whitespace-nowrap rounded-sm px-3.5 text-[13px] font-bold tracking-[0.12em] uppercase"
          >
            {PROFILE.name}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="nav-tag flex h-11 w-11 items-center justify-center rounded-sm"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.slice(0, 2).map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleSelect(item.target)}
              className="nav-tag h-9 whitespace-nowrap px-4 text-[15px] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleSelect('hero')}
          className="hidden md:block whitespace-nowrap text-[17px] font-semibold tracking-[0.16em] text-white/95 hover:text-white transition-colors"
        >
          {PROFILE.name}
        </button>

        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.slice(2).map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleSelect(item.target)}
              className="nav-tag h-9 whitespace-nowrap px-4 text-[15px] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mt-2 flex flex-col gap-1.5 rounded-xl border border-white/15 bg-[#3a0a14]/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleSelect(item.target)}
                className="flex h-11 w-full items-center rounded-lg px-4 text-left text-sm font-semibold capitalize tracking-wide text-[#f1decb] transition hover:bg-white/10 active:bg-white/15"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
