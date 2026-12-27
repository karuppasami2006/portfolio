import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { LumiExpression, LumiMascot } from './LumiMascot';

interface LumiGuideProps {
  activeSection: string;
}

const sectionDialogues: Record<
  string,
  { text: string; expression: LumiExpression }
> = {
  home: {
    text: 'Hey! Welcome to my little corner of the internet.',
    expression: 'happy',
  },
  about: {
    text: 'Let me introduce the developer!',
    expression: 'curious',
  },
  skills: {
    text: 'Tools I use to bring ideas to life.',
    expression: 'excited',
  },
  projects: {
    text: "Take a look at what we've been building!",
    expression: 'excited',
  },
  services: {
    text: "Have an idea? Let's make it real!",
    expression: 'happy',
  },
  contact: {
    text: "Got a cool idea? Let's build it!",
    expression: 'wink',
  },
};

/**
 * Unobtrusive desktop-only floating companion that reacts to the active scroll section.
 * Hidden on smaller screens so it never obscures buttons, forms, or navigation.
 */
export const LumiGuide: React.FC<LumiGuideProps> = ({ activeSection }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || activeSection === 'home') {
    return null;
  }

  const dialogue = sectionDialogues[activeSection] ?? sectionDialogues.home;

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        aria-label="Lumi section companion"
        className="fixed bottom-5 right-5 z-40 hidden items-end gap-2 xl:flex"
      >
        <div className="relative rounded-2xl border border-[#C9B6FF]/25 bg-[#252131]/90 px-3.5 py-2.5 pr-7 text-xs font-medium text-white shadow-lavender-sm backdrop-blur-md">
          <p className="max-w-[195px] leading-relaxed">{dialogue.text}</p>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide Lumi guide"
            className="absolute right-2 top-2 rounded-full p-0.5 text-[#C5BDCF] transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <LumiMascot
          size={64}
          expression={dialogue.expression}
          className="shrink-0"
        />
      </motion.aside>
    </AnimatePresence>
  );
};
