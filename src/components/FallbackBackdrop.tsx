import React from 'react';

/**
 * Bright, fresh daylight backdrop for 2D / reduced-motion / Skip 3D mode.
 */
export const FallbackBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#EEF6FF] via-[#F8FAFC] to-[#FFF1F5]"
    >
      <div className="bg-shinobi-grid absolute inset-0 opacity-70" />
      <div
        className="absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full opacity-45 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, #BAE6FD 0%, #E0E7FF 60%, transparent 80%)',
        }}
      />
      <div
        className="absolute -right-24 top-[36%] h-[400px] w-[400px] rounded-full opacity-40 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, #FBCFE8 0%, #DDD6FE 60%, transparent 80%)',
        }}
      />
      <div
        className="absolute bottom-0 left-[22%] h-[340px] w-[440px] rounded-full opacity-35 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, #A7F3D0 0%, #BAE6FD 60%, transparent 80%)',
        }}
      />
    </div>
  );
};
