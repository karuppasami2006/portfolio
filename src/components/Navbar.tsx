import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Box, Menu, X } from 'lucide-react';
import { navItems } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  activeSection: string;
  is3DActive: boolean;
  onToggle3D: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  is3DActive,
  onToggle3D,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-indigo-200/80 bg-white/80 px-4 shadow-lg shadow-indigo-500/10 backdrop-blur-xl sm:px-6"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 text-xs font-bold text-white shadow-sm">
            K
          </span>
          <span>
            Karuppasami<span className="text-indigo-600">_S</span>
          </span>
        </a>

        <div className="hidden items-center gap-4 lg:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-indigo-700' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="shinobiActivePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full border border-indigo-200 bg-indigo-50"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={onToggle3D}
            title={is3DActive ? 'Switch to Standard 2D View' : 'Enable 3D Shinobi Dimension'}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
          >
            <Box className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
            {is3DActive ? 'Skip 3D' : '3D Mode'}
          </button>

          <a
            href={siteConfig.links.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-transform hover:scale-[1.03]"
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggle3D}
            className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700"
          >
            {is3DActive ? '2D' : '3D'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-white text-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-indigo-200 bg-white/95 px-4 pb-5 pt-3 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-indigo-100 pt-4">
              <a
                href={siteConfig.links.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Hire Me on Fiverr
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
