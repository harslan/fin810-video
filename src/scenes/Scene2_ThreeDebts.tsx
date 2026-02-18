// src/scenes/Scene2_ThreeDebts.tsx
// The Core Tension (frames 450–900, 15 seconds)
// Single powerful statement with dramatic reveal

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair } from '../utils/fonts';
import { fadeOut } from '../utils/animations';

export const Scene2_ThreeDebts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // First line entrance
  const line1Entrance = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  // Second line entrance (delayed)
  const line2Entrance = spring({
    frame: frame - 120,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  // Gold glow pulse on "weaker"
  const glowPulse = frame > 180
    ? interpolate(
        Math.sin((frame - 180) * 0.06),
        [-1, 1],
        [0.3, 0.6]
      )
    : interpolate(frame - 120, [0, 60], [0, 0.4], { extrapolateRight: 'clamp' });

  // Subtle line drawing animation
  const lineWidth = interpolate(frame, [200, 280], [0, 400], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: sceneFadeOut,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 800,
          height: 400,
          background: `radial-gradient(ellipse at center, ${theme.accent.goldGlow} 0%, transparent 70%)`,
          opacity: glowPulse * 0.5,
          pointerEvents: 'none',
        }}
      />

      {/* First line */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 64,
          color: theme.text.primary,
          fontWeight: 700,
          textAlign: 'center',
          opacity: line1Entrance,
          transform: `translateY(${(1 - line1Entrance) * 40}px)`,
          marginBottom: 24,
        }}
      >
        AI can make you faster.
      </div>

      {/* Second line */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 64,
          fontWeight: 700,
          textAlign: 'center',
          opacity: line2Entrance,
          transform: `translateY(${(1 - line2Entrance) * 40}px)`,
        }}
      >
        <span style={{ color: theme.text.primary }}>It can also make you </span>
        <span
          style={{
            color: theme.accent.gold,
            textShadow: `0 0 60px rgba(212, 168, 83, ${glowPulse})`,
          }}
        >
          weaker.
        </span>
      </div>

      {/* Subtle underline */}
      <div
        style={{
          marginTop: 60,
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};
