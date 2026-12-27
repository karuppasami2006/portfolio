import React from 'react';
import { navItems } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-indigo-200/80 bg-white/85 py-12 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-indigo-100 pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-slate-900"
            >
              Karuppasami<span className="text-indigo-600">_S</span>
            </a>
            <p className="mt-2 text-sm text-slate-600">
              Designed with creativity. Built with purpose.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-600 transition-colors hover:text-indigo-600"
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
              className="text-slate-600 hover:text-indigo-600"
            >
              GitHub
            </a>
            <a
              href={siteConfig.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-rose-500"
            >
              Fiverr
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-indigo-600"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Shinobi Dimension · React, TypeScript &amp; Three.js</p>
        </div>
      </div>
    </footer>
  );
};
