import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type LumiExpression = 'happy' | 'curious' | 'excited' | 'wink';

interface LumiMascotProps {
  size?: number;
  expression?: LumiExpression;
  speechBubble?: string;
  bubblePosition?: 'top' | 'left';
  className?: string;
  interactive?: boolean;
}

/**
 * Lumi — Original floating lavender star-inspired digital companion.
 * Soft 3D-inspired SVG gradients, expressive eyes, pink accents, and reduced-motion support.
 */
export const LumiMascot: React.FC<LumiMascotProps> = ({
  size = 160,
  expression = 'happy',
  speechBubble,
  bubblePosition = 'top',
  className = '',
  interactive = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const activeExpression: LumiExpression = hovered ? 'wink' : expression;

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
    >
      {/* Optional Speech Bubble */}
      {speechBubble && (
        <motion.div
          key={speechBubble}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28 }}
          className={`pointer-events-none z-20 rounded-2xl border border-[#C9B6FF]/30 bg-[#252131]/95 px-3.5 py-2 text-xs font-medium text-white shadow-lavender-sm backdrop-blur-md ${
            bubblePosition === 'left'
              ? 'mb-2 sm:mb-0 sm:mr-3 sm:max-w-[210px]'
              : 'mb-3 max-w-[230px] text-center'
          }`}
        >
          <span>{speechBubble}</span>
        </motion.div>
      )}

      {/* Floating Lumi Body */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -9, 0],
                rotate: [-1.5, 1.5, -1.5],
              }
        }
        whileHover={
          prefersReducedMotion || !interactive
            ? undefined
            : { scale: 1.07, rotate: 3 }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="relative cursor-pointer"
        style={{ width: size, height: size }}
      >
        {/* Ambient Lavender/Pink Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full opacity-45 blur-xl"
          style={{
            background:
              'radial-gradient(circle, rgba(201,182,255,0.55) 0%, rgba(255,145,200,0.28) 60%, transparent 80%)',
          }}
        />

        <svg
          viewBox="0 0 180 180"
          width={size}
          height={size}
          fill="none"
          role="img"
          aria-label="Lumi, the floating lavender star companion"
          className="relative z-10 overflow-visible drop-shadow-[0_12px_22px_rgba(169,139,250,0.35)]"
        >
          <defs>
            {/* 3D-inspired lavender star body gradient */}
            <radialGradient id="lumiBodyGrad" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#F4EEFF" />
              <stop offset="42%" stopColor="#C9B6FF" />
              <stop offset="100%" stopColor="#9474F4" />
            </radialGradient>

            {/* Specular inner highlight */}
            <radialGradient id="lumiHighlight" cx="35%" cy="28%" r="45%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Pink cheek glow */}
            <radialGradient id="lumiCheek" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF91C8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FF91C8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Tiny orbiting pink sparkle */}
          <motion.path
            d="M148 34L150.5 41.5L158 44L150.5 46.5L148 54L145.5 46.5L138 44L145.5 41.5L148 34Z"
            fill="#FF91C8"
            animate={
              prefersReducedMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.7, 1, 0.7] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '148px 44px' }}
          />

          {/* Tiny orbiting lavender sparkle */}
          <motion.circle
            cx="32"
            cy="132"
            r="4"
            fill="#C9B6FF"
            animate={prefersReducedMotion ? undefined : { y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Main Soft 4-Point Rounded Star Silhouette */}
          <path
            d="M90 18C104 18 111 46 123 57C134 69 162 76 162 90C162 104 134 111 123 123C111 134 104 162 90 162C76 162 69 134 57 123C46 111 18 104 18 90C18 76 46 69 57 57C69 46 76 18 90 18Z"
            fill="url(#lumiBodyGrad)"
            stroke="#EDE4FF"
            strokeOpacity="0.65"
            strokeWidth="2.5"
          />

          {/* Soft 3D Specular Gloss */}
          <path
            d="M90 22C101 22 107 46 118 57C128 67 152 73 152 86C138 66 110 56 90 56C65 56 44 68 32 82C36 72 50 66 59 57C70 46 78 22 90 22Z"
            fill="url(#lumiHighlight)"
          />

          {/* Small pink star-tip accent at top */}
          <circle cx="90" cy="30" r="3.5" fill="#FF91C8" fillOpacity="0.85" />

          {/* Pink blush cheeks */}
          <ellipse cx="62" cy="100" rx="9" ry="5.5" fill="url(#lumiCheek)" />
          <ellipse cx="118" cy="100" rx="9" ry="5.5" fill="url(#lumiCheek)" />

          {/* Expressive Black Eyes */}
          {activeExpression === 'wink' ? (
            <>
              {/* Left open eye */}
              <ellipse cx="73" cy="88" rx="6.5" ry="8" fill="#111018" />
              <circle cx="71" cy="85" r="2.3" fill="#FFFFFF" />
              <circle cx="75.5" cy="91" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />
              {/* Right happy wink */}
              <path
                d="M101 89C104 84.5 110 84.5 113 89"
                stroke="#111018"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <ellipse
                cx="73"
                cy="88"
                rx="6.5"
                ry={activeExpression === 'excited' ? 9 : 8}
                fill="#111018"
              />
              <circle cx="71" cy="85" r="2.3" fill="#FFFFFF" />
              <circle cx="75.5" cy="91" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />

              <ellipse
                cx="107"
                cy="88"
                rx="6.5"
                ry={activeExpression === 'excited' ? 9 : 8}
                fill="#111018"
              />
              <circle cx="105" cy="85" r="2.3" fill="#FFFFFF" />
              <circle cx="109.5" cy="91" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />
            </>
          )}

          {/* Friendly Mouth */}
          {activeExpression === 'curious' ? (
            <circle cx="90" cy="102" r="2.8" fill="#111018" />
          ) : activeExpression === 'excited' ? (
            <path
              d="M84 99C86.5 105 93.5 105 96 99Z"
              fill="#FF91C8"
              stroke="#111018"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M84.5 99.5C87 103 93 103 95.5 99.5"
              stroke="#111018"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}
        </svg>
      </motion.div>
    </div>
  );
};
