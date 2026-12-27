import React from 'react';

const stars = [
  { top: '12%', left: '8%', size: 10, delay: '0s', color: '#C9B6FF' },
  { top: '24%', left: '88%', size: 12, delay: '1.1s', color: '#FF91C8' },
  { top: '48%', left: '6%', size: 8, delay: '2.2s', color: '#A98BFA' },
  { top: '66%', left: '92%', size: 10, delay: '0.7s', color: '#C9B6FF' },
  { top: '84%', left: '14%', size: 9, delay: '1.8s', color: '#FF91C8' },
];

/**
 * Lightweight CSS + SVG atmospheric layer for the Lavender Dreamscape aesthetic.
 * Uses GPU-friendly transforms and respects prefers-reduced-motion via CSS.
 */
export const AtmosphericBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle dot grid */}
      <div className="bg-dream-grid absolute inset-0 opacity-50" />

      {/* Top-left lavender glow blob */}
      <div
        className="animate-dream-1 absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full opacity-20 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, #C9B6FF 0%, #A98BFA 45%, transparent 75%)',
        }}
      />

      {/* Mid-right bubblegum pink glow blob */}
      <div
        className="animate-dream-2 absolute -right-32 top-[34%] h-[380px] w-[380px] rounded-full opacity-15 blur-[115px]"
        style={{
          background: 'radial-gradient(circle, #FF91C8 0%, #A98BFA 50%, transparent 75%)',
        }}
      />

      {/* Bottom-left deep lavender ambient wash */}
      <div
        className="animate-dream-1 absolute -bottom-36 left-[20%] h-[360px] w-[460px] rounded-full opacity-15 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #A98BFA 0%, #252131 60%, transparent 80%)',
        }}
      />

      {/* Occasional soft star-like sparkles */}
      {stars.map((star, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={star.size}
          height={star.size}
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
          }}
          className="animate-twinkle absolute"
          fill="none"
        >
          <path
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
            fill={star.color}
          />
        </svg>
      ))}
    </div>
  );
};
