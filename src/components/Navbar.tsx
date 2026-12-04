import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { portfolioConfig } from '../config/portfolio';
import { PullCord } from './PullCord';
import { Orb } from './Orb';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const { personal, navigation } = portfolioConfig;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const navRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      // Detect active section
      const sections = ['about', 'experience', 'projects', 'skills', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary"
        className="sticky top-0 z-40 w-full transition-all duration-200 border-y border-[#242426] bg-[#090909]/95 backdrop-blur-md"
      >
        <div className="max-w-[900px] mx-auto px-6 md:px-8 h-14 flex items-center justify-between border-x border-[#242426] bg-[#090909]/95 backdrop-blur-md">
          {/* Left: Anti-Gravity Orb Logo */}
          <a
            href="#"
            className="group flex items-center focus:outline-none focus:ring-1 focus:ring-zinc-500 rounded-full transition-transform hover:scale-105"
            aria-label={`${personal.name} — Home`}
          >
            <div className="relative w-8 h-8 md:w-9 md:h-9 shrink-0 flex items-center justify-center rounded-full overflow-hidden">
              <Orb
                colors={['#00f0ff', '#8b5cf6', '#ff007f']}
                backgroundColor="transparent"
                size={1.15}
                glow={1.5}
                wobble={1.1}
                speed={1.2}
              />
            </div>
          </a>

          {/* Right: Desktop Navigation Links + Mobile Hamburger */}
          <div className="flex items-center gap-1">
            {/* Desktop Navigation Links aligned to the right */}
            <div className="hidden md:flex items-center gap-1 text-sm font-medium">
              {navigation.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`px-3 py-1.5 rounded-md text-[16px] transition-colors ${
                      isActive
                        ? 'text-white bg-zinc-800/60'
                        : 'text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-zinc-800/30'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Mobile Hamburger Button */}
            <motion.button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              className="md:hidden relative inline-flex items-center justify-center w-9 h-9 -mr-1.5 rounded-lg border-0 bg-transparent text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-zinc-800/30 transition-colors duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500/60 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              <span className="relative w-4 h-4 block" aria-hidden="true">
                <motion.span
                  initial={false}
                  animate={{
                    y: mobileMenuOpen ? 0 : -4.5,
                    rotate: mobileMenuOpen ? 45 : 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-0 top-1/2 -mt-[0.75px] w-full h-[1.5px] rounded-full bg-current origin-center"
                />
                <motion.span
                  initial={false}
                  animate={{
                    opacity: mobileMenuOpen ? 0 : 1,
                    scaleX: mobileMenuOpen ? 0.35 : 1,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.14,
                    ease: 'easeOut',
                  }}
                  className="absolute left-0 top-1/2 -mt-[0.75px] w-full h-[1.5px] rounded-full bg-current origin-center"
                />
                <motion.span
                  initial={false}
                  animate={{
                    y: mobileMenuOpen ? 0 : 4.5,
                    rotate: mobileMenuOpen ? -45 : 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-0 top-1/2 -mt-[0.75px] w-full h-[1.5px] rounded-full bg-current origin-center"
                />
              </span>
            </motion.button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Floating Overlay) */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="md:hidden absolute top-full left-0 right-0 z-50 bg-[#090909]/95 backdrop-blur-md"
            >
              <div className="max-w-[900px] mx-auto px-6 pt-2 pb-5">
                {/* Two-Column Body: Nav links on left, Theme Pull-Cord on right */}
                <div className="flex items-center justify-between gap-4">
                  {/* Left Column: Stacked Navigation Links */}
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    {navigation.map((item) => {
                      const isActive = activeSection === item.href.replace('#', '');
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-[16px] tracking-tight transition-colors duration-150 ${
                            isActive
                              ? 'text-white bg-zinc-800/60 font-medium'
                              : 'text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-zinc-800/30 active:bg-zinc-800/40'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0"
                            />
                          )}
                        </a>
                      );
                    })}
                  </div>

                  {/* Right Column: Theme Pull-Cord */}
                  <div className="shrink-0 flex items-center justify-center pl-3">
                    <PullCord className="scale-90 sm:scale-95 origin-center" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;