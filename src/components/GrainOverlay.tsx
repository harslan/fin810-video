// src/components/GrainOverlay.tsx
// Film grain overlay component for premium fintech aesthetic

import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const GrainOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  // Shift the grain pattern slightly each frame for organic feel
  const offset = (frame * 7) % 256;

  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' seed='${offset}' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'overlay',
      }}
    />
  );
};
