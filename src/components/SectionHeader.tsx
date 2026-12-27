import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const [before, after] = title.split(accentWord);
    return (
      <>
        {before}
        <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-rose-500 bg-clip-text text-transparent">
          {accentWord}
        </span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl ${alignment} mb-10 md:mb-12`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-700">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {renderTitle()}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
};
