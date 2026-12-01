import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

export interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Sky', href: '#explore-sky' },
  { label: 'Our Stories', href: '#our-stories' },
  { label: 'My Moments', href: '#my-moments' },
  { label: 'Daily Replay', href: '#daily-replay' },
  { label: 'About', href: '#about' },
];

interface NavbarProps {
  onBeginJourney: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBeginJourney }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 pt-4 sm:px-6 sm:pt-6 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className="relative px-8 py-6 rounded-2xl bg-[#07152F]/55 backdrop-blur-xl border border-white/15 flex items-center justify-between shadow-[0_12px_40px_-16px_rgba(7,21,47,0.9)]"
        >
          {/* Subtle top cosmic prism hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-60"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #35E5FF 28%, #8247FF 54%, #FF65C7 78%, transparent 100%)',
            }}
          />

          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="inline-flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF] rounded-md"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <defs>
                <linearGradient id="starspace-logo-grad" x1="2" y1="2" x2="22" y2="22">
                  <stop offset="0%" stopColor="#35E5FF" />
                  <stop offset="55%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFD778" />
                </linearGradient>
              </defs>
              <path
                d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                fill="url(#starspace-logo-grad)"
              />
            </svg>
            <span className="text-sm sm:text-base font-medium tracking-[0.22em] uppercase">
              STARSPACE
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href} className="relative">
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF] rounded-sm py-1 ${
                      isActive ? 'text-white font-medium' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #35E5FF, #8247FF, #FF65C7)',
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center">
            <LiquidGlassButton size="sm" variant="primary" onClick={onBeginJourney}>
              Begin Journey
            </LiquidGlassButton>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35E5FF]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0.15 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mt-2.5 rounded-2xl bg-[#07152F]/95 backdrop-blur-xl border border-white/15 px-6 py-6"
            >
              <ul className="flex flex-col gap-3">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => handleLinkClick(item.href)}
                        className={`flex items-center justify-between py-2 text-base transition-colors ${
                          isActive ? 'text-white font-medium' : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-[#35E5FF] shadow-[0_0_8px_#35E5FF]"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 pt-5 border-t border-white/10">
                <LiquidGlassButton
                  size="md"
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBeginJourney();
                  }}
                >
                  Begin Journey
                </LiquidGlassButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
