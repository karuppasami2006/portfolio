import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#232A2E] bg-[#0B0D0F]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-[#0B0D0F]/60 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Wordmark */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#F5F7F5]"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#232A2E] bg-[#121619] text-xs font-bold text-[#B7F34A] transition-colors group-hover:border-[#B7F34A]/50"
            aria-hidden="true"
          >
            K
          </span>
          <span>
            Karuppasami<span className="text-[#B7F34A]">_S</span>
          </span>
        </a>

        {/* Right: Desktop Links + Hire Me */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-[#A0AAA5] transition-colors hover:text-[#F5F7F5]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={siteConfig.links.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B7F34A] px-4 py-2 text-sm font-semibold text-[#0B0D0F] shadow-glow-sm transition-all hover:bg-[#C8F86E] hover:shadow-glow"
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#232A2E] bg-[#121619] text-[#F5F7F5] transition-colors hover:border-[#30393E] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#232A2E] bg-[#121619]/95 px-4 pb-6 pt-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#A0AAA5] transition-colors hover:bg-[#171C1F] hover:text-[#F5F7F5]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-[#232A2E] pt-4">
            <a
              href={siteConfig.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B7F34A] px-5 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#C8F86E]"
            >
              Hire Me on Fiverr
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
