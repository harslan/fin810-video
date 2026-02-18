// src/components/GoldGlow.tsx
// Subtle gold glow background effect

import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

interface GoldGlowProps {
  intensity?: number;
  position?: { x: string; y: string };
}

export const GoldGlow: React.FC<GoldGlowProps> = ({
  intensity = 1,
  position = { x: '70%', y: '30%' }
}) => {
  const frame = useCurrentFrame();
  // Subtle breathing effect
  const breathe = interpolate(
    Math.sin(frame * 0.02),
    [-1, 1],
    [0.03, 0.06]
  ) * intensity;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${position.x} ${position.y}, rgba(212, 168, 83, ${breathe}) 0%, transparent 60%)`,
        pointerEvents: 'none',
      }}
    />
  );
};
