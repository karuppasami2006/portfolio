import React from 'react';
import { navItems } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0D0F] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#232A2E] pb-10 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-[#F5F7F5]"
            >
              Karuppasami<span className="text-[#B7F34A]">_S</span>
            </a>
            <p className="mt-2 text-sm text-[#A0AAA5]">
              Designed with creativity. Built with purpose.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#A0AAA5] transition-colors hover:text-[#F5F7F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-sm font-medium">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A0AAA5] transition-colors hover:text-[#B7F34A]"
            >
              GitHub
            </a>
            <a
              href={siteConfig.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A0AAA5] transition-colors hover:text-[#B7F34A]"
            >
              Fiverr
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A0AAA5] transition-colors hover:text-[#B7F34A]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#A0AAA5] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};
